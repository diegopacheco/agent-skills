import { constants } from "node:fs";
import { copyFile, mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { parseArgs } from "node:util";
import { openApp } from "./app.ts";
import { collectBugs, runCommit, runScenarios } from "./evidence.ts";
import { copyWorkingTree, hasUncommittedWork, resolveCommit } from "./git.ts";
import { startProgress } from "./progress.ts";
import { loadProject, select } from "./project.ts";
import { openBrowsers } from "./record.ts";
import { renderReport } from "./report.ts";

const USAGE = `usage: evidence.sh <command>, from the root of the app
  init                                  creates evidence/ and scenarios/
  check  [--only S01,S02]               runs the scenarios on the files as they are now
  report [--only S01,S02] [--date DAY]  proves every bug and writes evidences/<date>/index.html`;

const TEMPLATES = ["evidence/config.mjs", "evidence/bugs.mjs", "scenarios/actions.mjs"];

const say = (text: string) => void process.stdout.write(`${text}\n`);

function today(): string {
  const now = new Date();
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((part) => String(part).padStart(2, "0")).join("-");
}

async function init(root: string): Promise<void> {
  for (const file of TEMPLATES) {
    await mkdir(dirname(join(root, file)), { recursive: true });
    const created = await copyFile(join(import.meta.dirname, "..", "templates", file), join(root, file), constants.COPYFILE_EXCL).then(
      () => true,
      (error: NodeJS.ErrnoException) => {
        if (error.code === "EEXIST") return false;
        throw error;
      },
    );
    say(`${created ? "created" : "kept"} ${file}`);
  }
}

async function check(root: string, only: string | undefined): Promise<void> {
  const project = select(await loadProject(root), only);
  const progress = startProgress(project.scenarios.length);
  const browsers = await openBrowsers();
  try {
    progress.now("building the files as they are now");
    const app = await openApp(project, { copy: (target) => copyWorkingTree(root, target) });
    try {
      const statuses = [...(await runScenarios(project, browsers, app, progress)).values()];
      const passed = statuses.filter((status) => status === "passed").length;
      say(`${passed} of ${statuses.length} scenarios pass`);
      if (passed < statuses.length) process.exitCode = 1;
    } finally {
      await app.close();
    }
  } finally {
    progress.stop();
    await browsers.close();
  }
}

async function report(root: string, only: string | undefined, date: string): Promise<void> {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`${date} is not a date like 2026-12-30`);
  const project = select(await loadProject(root), only);
  const { config, scenarios, bugs } = project;
  if (await hasUncommittedWork(root, config.source)) say("note: uncommitted changes are not in this report, it only reads commits");
  const lastSha = await resolveCommit(root, "HEAD");
  const firstSha = config.firstVersion && (await resolveCommit(root, config.firstVersion));
  const progress = startProgress(bugs.length + scenarios.length * (firstSha ? 2 : 1));
  const browsers = await openBrowsers();
  try {
    const evidence = await collectBugs(project, browsers, progress);
    const first = firstSha ? await runCommit(project, browsers, firstSha, progress) : undefined;
    const last = await runCommit(project, browsers, lastSha, progress);
    const rows = scenarios.map(({ id, title }) => {
      const before = first?.get(id);
      return { id, title, ...(before && { first: before }), last: last.get(id) ?? ("broken" as const) };
    });
    const folder = only ? `${date}-${scenarios.map(({ id }) => id).join("-")}` : date;
    const html = await renderReport({ root, config, date, evidence, rows, ...(firstSha && { firstSha }), lastSha, browser: `Chromium ${browsers.fast.version()}` });
    await mkdir(join(root, "evidences", folder), { recursive: true });
    await writeFile(join(root, "evidences", folder, "index.html"), html);
    say(`report: evidences/${folder}/index.html, ${(html.length / 1024 / 1024).toFixed(1)} MB`);
    const open = new Set(bugs.filter(({ fix }) => !fix).map(({ scenario }) => scenario));
    const unexplained = rows.filter((row) => row.last !== "passed" && !open.has(row.id)).map(({ id }) => id);
    if (unexplained.length > 0) throw new Error(`${unexplained.join(", ")} did not pass on the last version and no open bug explains it`);
  } finally {
    progress.stop();
    await browsers.close();
  }
}

async function main(): Promise<void> {
  const { values, positionals } = parseArgs({ allowPositionals: true, options: { only: { type: "string" }, date: { type: "string" }, help: { type: "boolean", short: "h" } } });
  const root = process.cwd();
  const [command] = positionals;
  if (values.help) return say(USAGE);
  if (command === "init") return init(root);
  if (command === "check") return check(root, values.only);
  if (command === "report") return report(root, values.only, values.date ?? today());
  throw new Error(USAGE);
}

await main().catch((error: unknown) => {
  process.stderr.write(`ERROR: ${error instanceof Error ? error.message : String(error)}\n`);
  process.exit(1);
});
