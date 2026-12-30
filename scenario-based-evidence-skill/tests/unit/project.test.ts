import assert from "node:assert/strict";
import { test } from "node:test";
import { checkProject, select } from "../../engine/project.ts";
import type { Bug, Project, Scenario } from "../../engine/types.ts";

const scenario = (id: string): Scenario => ({ id, file: `scenarios/${id}.mjs`, title: "t", steps: "s", run: async () => {}, check: async () => {} });
const bug = (values: Partial<Bug>): Bug => ({ scenario: "S01", kind: "Data loss", summary: "s", failure: "Received: 0", ...values });
const project = (values: Partial<Project>): Project => ({
  root: "/app",
  config: { name: "App", start: "npm start", ready: "main", source: ["src"] },
  scenarios: [scenario("S01"), scenario("S02")],
  bugs: [],
  ...values,
});

test("an empty config from init is refused, so nobody gets a report of nothing", () => {
  const config = { name: "", start: "", ready: "", source: [] };
  assert.throws(() => checkProject(project({ config })), /needs: name, start, ready/);
});

test("a bug must say which failure proves it", () => {
  assert.throws(() => checkProject(project({ bugs: [bug({ failure: "" })] })), /needs: failure/);
});

test("a bug that points to no scenario has no evidence", () => {
  assert.throws(() => checkProject(project({ bugs: [bug({ scenario: "S09" })] })), /S09 has no scenario/);
});

test("a fix must say what changed", () => {
  assert.throws(() => checkProject(project({ bugs: [bug({ fix: "abc" })] })), /needs: changes/);
});

test("two files with one id would hide one result", () => {
  assert.throws(() => checkProject(project({ scenarios: [scenario("S01"), scenario("S01")] })), /S01 is used by two/);
});

test("only keeps the bugs of the chosen scenarios", () => {
  const chosen = select(project({ bugs: [bug({}), bug({ scenario: "S02" })] }), "s02");
  assert.deepEqual(chosen.scenarios.map(({ id }) => id), ["S02"]);
  assert.deepEqual(chosen.bugs.map((item) => item.scenario), ["S02"]);
});

test("only with an unknown id stops instead of running nothing", () => {
  assert.throws(() => select(project({}), "S01,S77"), /unknown scenario S77/);
});
