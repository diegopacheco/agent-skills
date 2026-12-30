import { access, readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import type { Bug, Config, Project, Scenario } from "./types.ts";

const SCENARIO_FILE = /^(s\d+)-[a-z0-9-]+\.mjs$/;

async function load<T>(path: string): Promise<T> {
  const module: { default?: T } = await import(pathToFileURL(path).href);
  if (module.default === undefined) throw new Error(`${path} has no default export`);
  return module.default;
}

function requireFields(where: string, value: object, fields: readonly string[]): void {
  const missing = fields.filter((field) => !(value as Record<string, unknown>)[field]);
  if (missing.length > 0) throw new Error(`${where} needs: ${missing.join(", ")}`);
}

function requireUnique(what: string, ids: readonly string[]): void {
  const repeated = ids.find((id, index) => ids.indexOf(id) !== index);
  if (repeated) throw new Error(`${repeated} is used by two ${what}`);
}

export function checkProject({ config, scenarios, bugs }: Project): void {
  requireFields("evidence/config.mjs", config, ["name", "start", "ready", "source"]);
  if (config.source.length === 0) throw new Error("evidence/config.mjs needs: source");
  if (scenarios.length === 0) throw new Error("no scenarios, add files like scenarios/s01-reload-keeps-note.mjs");
  for (const scenario of scenarios) requireFields(scenario.file, scenario, ["title", "steps", "run", "check"]);
  requireUnique("scenarios", scenarios.map(({ id }) => id));
  requireUnique("bugs", bugs.map(({ scenario }) => scenario));
  for (const bug of bugs) {
    requireFields(`bug ${bug.scenario} in evidence/bugs.mjs`, bug, ["scenario", "kind", "summary", "failure"]);
    if (!scenarios.some(({ id }) => id === bug.scenario)) throw new Error(`bug ${bug.scenario} has no scenario`);
    if (bug.fix && !bug.changes?.length) throw new Error(`bug ${bug.scenario} has a fix, so it needs: changes`);
  }
}

async function loadScenarios(root: string): Promise<Scenario[]> {
  const names = (await readdir(join(root, "scenarios"))).filter((name) => /^s\d/.test(name)).sort();
  return Promise.all(names.map(async (name) => {
    const id = SCENARIO_FILE.exec(name)?.[1];
    if (!id) throw new Error(`scenarios/${name} must be named like s01-reload-keeps-note.mjs`);
    const content = await load<Omit<Scenario, "id" | "file">>(join(root, "scenarios", name));
    return { ...content, id: id.toUpperCase(), file: `scenarios/${name}` };
  }));
}

export async function loadProject(root: string): Promise<Project> {
  const configPath = join(root, "evidence", "config.mjs");
  await access(configPath).catch(() => {
    throw new Error("no evidence/config.mjs here, run evidence.sh init in the root of the app");
  });
  const project = {
    root,
    config: await load<Config>(configPath),
    bugs: await load<Bug[]>(join(root, "evidence", "bugs.mjs")),
    scenarios: await loadScenarios(root),
  };
  checkProject(project);
  return project;
}

export function select(project: Project, only: string | undefined): Project {
  if (!only) return project;
  const ids = only.toUpperCase().split(",").map((id) => id.trim());
  const unknown = ids.find((id) => !project.scenarios.some((scenario) => scenario.id === id));
  if (unknown !== undefined) throw new Error(`unknown scenario ${unknown}`);
  return {
    ...project,
    scenarios: project.scenarios.filter(({ id }) => ids.includes(id)),
    bugs: project.bugs.filter(({ scenario }) => ids.includes(scenario)),
  };
}

export function sourceOf(project: Project, scenario: Scenario): Promise<string> {
  return readFile(join(project.root, scenario.file), "utf8");
}
