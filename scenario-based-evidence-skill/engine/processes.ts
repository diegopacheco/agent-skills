import { type ChildProcess, spawn } from "node:child_process";
import { once } from "node:events";
import { rmSync } from "node:fs";
import { homedir } from "node:os";
import { stripVTControlCharacters } from "node:util";

export type Place = { readonly cwd: string; readonly env: Readonly<Record<string, string>> };
export type Service = { readonly stop: () => Promise<void> };

const COMMAND_LIMIT_MS = 10 * 60_000;
const START_LIMIT_MS = 60_000;
const STOP_LIMIT_MS = 5_000;
const TAIL_LINES = 30;

const running = new Set<ChildProcess>();
const directories = new Set<string>();

function signal(child: ChildProcess, name: NodeJS.Signals): void {
  if (!child.pid) return;
  try {
    process.kill(-child.pid, name);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ESRCH") throw error;
  }
}

process.on("exit", () => {
  for (const child of running) signal(child, "SIGKILL");
  for (const directory of directories) rmSync(directory, { recursive: true, force: true });
});
process.on("SIGINT", () => process.exit(130));
process.on("SIGTERM", () => process.exit(143));

export function ownDirectory(directory: string): () => void {
  directories.add(directory);
  return () => {
    rmSync(directory, { recursive: true, force: true });
    directories.delete(directory);
  };
}

export function scrub(output: string, directory: string): string {
  return stripVTControlCharacters(output).replaceAll(directory, "<app>").replaceAll(homedir(), "~");
}

function launch(command: string, { cwd, env }: Place) {
  const child = spawn(command, { cwd, env: { ...process.env, ...env }, shell: true, detached: true, stdio: ["ignore", "pipe", "pipe"] });
  let output = "";
  const keep = (chunk: Buffer) => {
    output = (output + chunk).slice(-200_000);
  };
  child.stdout.on("data", keep);
  child.stderr.on("data", keep);
  running.add(child);
  const tail = () => scrub(output, cwd).trimEnd().split("\n").slice(-TAIL_LINES).join("\n");
  return { child, tail };
}

export async function runCommand(command: string, place: Place): Promise<string> {
  const { child, tail } = launch(command, place);
  const limit = setTimeout(() => signal(child, "SIGKILL"), COMMAND_LIMIT_MS);
  try {
    const [code] = await once(child, "close");
    if (code !== 0) throw new Error(`${command} failed with ${code ?? "a timeout"}\n${tail()}`);
    return tail();
  } finally {
    clearTimeout(limit);
    running.delete(child);
  }
}

async function answers(url: string): Promise<boolean> {
  return fetch(url, { signal: AbortSignal.timeout(2000) }).then(() => true, () => false);
}

export async function startService(command: string, url: string, place: Place): Promise<Service> {
  const { child, tail } = launch(command, place);
  const closed = once(child, "close");
  const stop = async () => {
    signal(child, "SIGTERM");
    const force = setTimeout(() => signal(child, "SIGKILL"), STOP_LIMIT_MS);
    await closed;
    clearTimeout(force);
    running.delete(child);
  };
  const deadline = Date.now() + START_LIMIT_MS;
  while (!(await answers(url))) {
    const ended = child.exitCode !== null || child.signalCode !== null;
    if (ended || Date.now() > deadline) {
      await stop();
      throw new Error(`${command} ${ended ? "stopped" : "did not answer"} before ${url} was up\n${tail()}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  return { stop };
}
