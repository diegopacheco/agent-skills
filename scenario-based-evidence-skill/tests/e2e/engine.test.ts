import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, beforeEach, test } from "node:test";

const SKILL = join(import.meta.dirname, "..", "..");
const temporary = mkdtempSync(join(tmpdir(), "engine-test-"));
const app = join(temporary, "app");
const work = join(temporary, "work");
const report = join(app, "evidences", "2026-01-02-S02", "index.html");

const git = (...args: string[]) => execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@localhost", "-c", "commit.gpgsign=false", ...args], { cwd: app });

function evidence(...args: string[]) {
  const { status, stdout, stderr } = spawnSync(join(SKILL, "evidence.sh"), args, { cwd: app, encoding: "utf8", env: { ...process.env, TMPDIR: work } });
  return { status, output: stdout + stderr };
}

function change(file: string, from: string, to: string): void {
  const text = readFileSync(join(app, file), "utf8");
  assert.ok(text.includes(from), `${file} has no ${from}`);
  writeFileSync(join(app, file), text.replace(from, () => to));
}

const reportS02 = () => evidence("report", "--only", "S02", "--date", "2026-01-02");

before(() => execFileSync("mkdir", ["-p", work]));
beforeEach(() => execFileSync(join(SKILL, "scripts", "sample-repo.sh"), [app]));
after(() => rmSync(temporary, { recursive: true, force: true }));

test("a real bug and its fix give a report, and nothing is left behind", () => {
  const { status, output } = reportS02();
  assert.equal(status, 0, output);
  const html = readFileSync(report, "utf8");
  assert.match(html, /1 fixed and 0 open/);
  assert.match(html, /Received: 0/);
  assert.match(html, /data:video\/webm;base64,.{1000}/);
  assert.match(html, /-  const kept = expenses\.filter\(\(expense\) =&gt; expense\.name/);
  assert.ok(!html.includes(temporary));
  assert.deepEqual(readdirSync(work).filter((name) => name.startsWith("evidence-")), []);
});

test("a scenario that passes before the fix proves nothing", () => {
  change("evidence/bugs.mjs", 'fix: "fix-s02"', 'fix: "fix-s03"');
  const { status, output } = reportS02();
  assert.equal(status, 1);
  assert.match(output, /before the fix, passed, so it proves nothing/);
  assert.ok(!existsSync(report));
});

test("a failure with another cause is not proof", () => {
  change("evidence/bugs.mjs", 'failure: "Received: 0"', 'failure: "Received: 7"');
  const { status, output } = reportS02();
  assert.equal(status, 1);
  assert.match(output, /failed for another reason/);
  assert.ok(!existsSync(report));
});

test("a scenario that cannot do its steps is not proof", () => {
  change("scenarios/s02-remove-one-of-two.mjs", '"Remove"', '"Erase"');
  const { status, output } = reportS02();
  assert.equal(status, 1);
  assert.match(output, /stopped before its check gave an answer/);
  assert.ok(!existsSync(report));
});

test("a check with a mistake in its own code is not proof", () => {
  change("scenarios/s02-remove-one-of-two.mjs", "await expect(expenses(page)).toHaveCount(1)", "nothing.here()");
  const { status, output } = reportS02();
  assert.equal(status, 1);
  assert.match(output, /stopped before its check gave an answer/);
});

test("a fix that does not fix is refused", () => {
  git("reset", "-q", "--hard", "v1");
  change("src/store.mjs", "const kept", "const others");
  change("src/store.mjs", "...kept", "...others");
  git("commit", "-qam", "not a fix");
  git("tag", "-f", "fix-s02");
  const { status, output } = reportS02();
  assert.equal(status, 1);
  assert.match(output, /did not pass on its fix/);
  assert.ok(!existsSync(report));
});

test("a bug that came back after its fix makes the command fail", () => {
  change("src/store.mjs", "expense.id !== id", "false");
  git("commit", "-qam", "bug is back");
  const { status, output } = reportS02();
  assert.equal(status, 1);
  assert.match(output, /S02 did not pass on the last version/);
});

test("an open bug that no longer fails must get its fix commit", () => {
  change("evidence/bugs.mjs", '    fix: "fix-s02",\n', "");
  const { status, output } = reportS02();
  assert.equal(status, 1);
  assert.match(output, /the bug is not open/);
});

test("a build that fails stops the report", () => {
  change("evidence/config.mjs", 'test: "npm test"', 'build: "echo no-compiler && exit 3"');
  const { status, output } = reportS02();
  assert.equal(status, 1);
  assert.match(output, /failed with 3\nno-compiler/);
});

test("check reads the files as they are now, before any commit", () => {
  assert.equal(evidence("check", "--only", "S05").status, 1);
  change("src/money.mjs", "parseFloat(text)", 'parseFloat(text.replace(",", "."))');
  const { status, output } = evidence("check", "--only", "S05");
  assert.equal(status, 0, output);
  assert.match(output, /1 of 1 scenarios pass/);
});

test("init never overwrites what the project has", () => {
  const config = readFileSync(join(app, "evidence", "config.mjs"), "utf8");
  rmSync(join(app, "evidence", "bugs.mjs"));
  const { output } = evidence("init");
  assert.match(output, /kept evidence\/config\.mjs\ncreated evidence\/bugs\.mjs/);
  assert.equal(readFileSync(join(app, "evidence", "config.mjs"), "utf8"), config);
});
