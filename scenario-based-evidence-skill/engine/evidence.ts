import { type App, openApp } from "./app.ts";
import { copyCommit, patchOf, resolveCommit } from "./git.ts";
import type { Progress } from "./progress.ts";
import { sourceOf } from "./project.ts";
import { type Browsers, record, runOnce } from "./record.ts";
import type { Bug, BugEvidence, Project, Recording, Scenario, Side, Status } from "./types.ts";

const short = (sha: string) => sha.slice(0, 10);

function requireFailure(bug: Bug, sha: string, { status, observed }: Recording): void {
  const where = `${bug.scenario} on ${short(sha)}`;
  if (status === "passed") {
    throw new Error(bug.fix
      ? `${where}, before the fix, passed, so it proves nothing. If the bug depends on timing, set fullSpeed`
      : `${where} passed, so the bug is not open. Add its fix commit`);
  }
  if (status === "broken") throw new Error(`${where} stopped before its check gave an answer, so it proves nothing:\n${observed}`);
  if (!observed.includes(bug.failure)) throw new Error(`${where} failed for another reason. Wanted "${bug.failure}", got:\n${observed}`);
}

async function recordCommit(project: Project, browsers: Browsers, scenario: Scenario, sha: string, withTests: boolean): Promise<Side> {
  const app = await openApp(project, { copy: (target) => copyCommit(project.root, sha, target), withTests });
  try {
    return { sha, ...(app.tests !== undefined && { tests: app.tests }), ...(await record(browsers, project.config, scenario, app)) };
  } finally {
    await app.close();
  }
}

async function collect(project: Project, browsers: Browsers, bug: Bug, progress: Progress): Promise<BugEvidence> {
  const scenario = project.scenarios.find(({ id }) => id === bug.scenario);
  if (!scenario) throw new Error(`bug ${bug.scenario} has no scenario`);
  const { root, config } = project;
  const baseSha = await resolveCommit(root, bug.fix ? `${bug.fix}^` : "HEAD");
  progress.now(`${bug.scenario} on ${short(baseSha)}`);
  const base = await recordCommit(project, browsers, scenario, baseSha, false);
  requireFailure(bug, baseSha, base);
  const evidence = { bug, scenario, base, source: await sourceOf(project, scenario) };
  if (!bug.fix) {
    progress.done(`${bug.scenario} is open, it fails on ${short(baseSha)}`);
    return evidence;
  }
  const headSha = await resolveCommit(root, bug.fix);
  const patch = await patchOf(root, headSha, config.source);
  progress.now(`${bug.scenario} on its fix ${short(headSha)}`);
  const head = await recordCommit(project, browsers, scenario, headSha, true);
  if (head.status !== "passed") throw new Error(`${bug.scenario} did not pass on its fix ${short(headSha)}:\n${head.observed}`);
  progress.done(`${bug.scenario} failed on ${short(baseSha)} and passed on ${short(headSha)}`);
  return { ...evidence, fixed: { head, patch } };
}

export async function collectBugs(project: Project, browsers: Browsers, progress: Progress): Promise<BugEvidence[]> {
  const evidence = new Map<Bug, BugEvidence>();
  const queue = [...project.bugs];
  const work = async () => {
    for (let bug = queue.shift(); bug; bug = queue.shift()) evidence.set(bug, await collect(project, browsers, bug, progress));
  };
  await Promise.all(Array.from({ length: project.config.workers ?? 1 }, work));
  return project.bugs.flatMap((bug) => evidence.get(bug) ?? []);
}

export async function runScenarios(project: Project, browsers: Browsers, app: App, progress: Progress): Promise<Map<string, Status>> {
  const results = new Map<string, Status>();
  for (const scenario of project.scenarios) {
    progress.now(`${scenario.id} ${scenario.title}`);
    const { status, observed } = await runOnce(browsers, project.config, scenario, app);
    results.set(scenario.id, status);
    progress.done(`${scenario.id} ${status}: ${scenario.title}${observed && `\n${observed}`}`);
  }
  return results;
}

export async function runCommit(project: Project, browsers: Browsers, sha: string, progress: Progress): Promise<Map<string, Status>> {
  progress.now(`building ${short(sha)}`);
  const app = await openApp(project, { copy: (target) => copyCommit(project.root, sha, target) });
  try {
    return await runScenarios(project, browsers, app, progress);
  } finally {
    await app.close();
  }
}
