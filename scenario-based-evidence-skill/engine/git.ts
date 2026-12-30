import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { cp, rm } from "node:fs/promises";
import { join } from "node:path";
import { promisify } from "node:util";

const execute = promisify(execFile);

async function git(root: string, ...args: string[]): Promise<string> {
  const { stdout } = await execute("git", args, { cwd: root, maxBuffer: 256 * 1024 * 1024 });
  return stdout;
}

export async function resolveCommit(root: string, revision: string): Promise<string> {
  const sha = await git(root, "rev-parse", "--verify", "--quiet", `${revision}^{commit}`).catch(() => "");
  if (!sha) throw new Error(`${revision} is not a commit of this repository`);
  return sha.trim();
}

export async function patchOf(root: string, sha: string, source: readonly string[]): Promise<string> {
  const patch = await git(root, "show", "--format=", "--no-color", "--no-ext-diff", "--first-parent", "--relative", sha, "--", ...source);
  if (!patch.trim()) throw new Error(`${sha.slice(0, 10)} changes nothing in ${source.join(", ")}`);
  return patch;
}

export async function hasUncommittedWork(root: string, source: readonly string[]): Promise<boolean> {
  return (await git(root, "status", "--porcelain", "--", ...source)).trim() !== "";
}

export async function copyCommit(root: string, sha: string, target: string): Promise<void> {
  const archive = `${target}.tar`;
  await git(root, "archive", `--output=${archive}`, sha, ".");
  await execute("tar", ["-xf", archive, "-C", target]);
  await rm(archive);
}

export async function copyWorkingTree(root: string, target: string): Promise<void> {
  const files = (await git(root, "ls-files", "-coz", "--exclude-standard")).split("\0");
  for (const file of files) {
    if (file && existsSync(join(root, file))) await cp(join(root, file), join(target, file), { recursive: true, verbatimSymlinks: true });
  }
}
