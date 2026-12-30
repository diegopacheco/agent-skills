import assert from "node:assert/strict";
import { test } from "node:test";
import { observedOf } from "../../engine/record.ts";
import { inline, renderReport } from "../../engine/report.ts";
import type { BugEvidence, Side } from "../../engine/types.ts";

const side: Side = { sha: "a".repeat(40), status: "failed", observed: "Received: 0", screenshot: "data:image/png;base64,", video: "data:video/webm;base64," };
const evidence: BugEvidence = {
  bug: { scenario: "S01", kind: "Data loss", summary: "<script>alert(1)</script>", failure: "Received: 0" },
  scenario: { id: "S01", file: "scenarios/s01-a.mjs", title: "Title", steps: "Steps", run: async () => {}, check: async () => {} },
  source: "</pre><script>alert(2)</script>",
  base: side,
};
const render = (item: BugEvidence) => renderReport({
  root: "/app",
  config: { name: "App", start: "npm start", ready: "main", source: ["src"] },
  date: "2026-12-30",
  evidence: [item],
  rows: [{ id: "S01", title: "Title", last: "failed" }],
  lastSha: "b".repeat(40),
  browser: "Chromium 1",
});

test("text from the app cannot run in the report", async () => {
  const html = await render(evidence);
  assert.ok(!html.includes("<script>alert"));
  assert.ok(html.includes("&lt;script&gt;alert(2)"));
});

test("code keeps its symbols and is not read as bold", () => {
  assert.equal(inline("use `a ** b ** c` **now**"), "use <code>a ** b ** c</code> <strong>now</strong>");
});

test("an open bug is never shown as fixed", async () => {
  const html = await render(evidence);
  assert.match(html, /0 fixed and 1 open/);
  assert.ok(!html.includes(">Fixed<"));
});

test("missing unit tests are said out loud", async () => {
  const html = await render({ ...evidence, fixed: { head: { ...side, status: "passed", observed: "" }, patch: "+a" } });
  assert.match(html, /No unit tests are configured, so none ran/);
});

test("the observed text keeps the values and drops the noise", () => {
  assert.equal(observedOf('expect(locator).toHaveText(expected) failed\n\nExpected: "a"\nReceived: "b"\n\nCall log:\n  - Received: old'), 'Expected: "a"\nReceived: "b"');
});
