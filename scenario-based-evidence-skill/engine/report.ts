import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import type { BugEvidence, Config, ScenarioRow, Side, Status } from "./types.ts";

export type Report = {
  readonly root: string;
  readonly config: Config;
  readonly date: string;
  readonly evidence: readonly BugEvidence[];
  readonly rows: readonly ScenarioRow[];
  readonly firstSha?: string;
  readonly lastSha: string;
  readonly browser: string;
};

const LOGO_TYPES: Readonly<Record<string, string>> = { ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp" };

const VERDICTS: Readonly<Record<Status, string>> = {
  passed: '<span class="verdict pass"><svg viewBox="0 0 16 16"><path d="M2 8.5l4 4 8-9"/></svg>Passed</span>',
  failed: '<span class="verdict fail"><svg viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13"/></svg>Failed</span>',
  broken: '<span class="verdict broken"><svg viewBox="0 0 16 16"><path d="M3 8h10"/></svg>Could not run</span>',
};

const short = (sha: string) => sha.slice(0, 10);

export function escapeHtml(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

export function inline(text: string): string {
  return escapeHtml(text)
    .split(/(`[^`]+`)/)
    .map((part) => (/^`[^`]+`$/.test(part) ? `<code>${part.slice(1, -1)}</code>` : part.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")))
    .join("");
}

function list(items: readonly string[]): string {
  return items.length > 0 ? `<ul>${items.map((item) => `<li>${inline(item)}</li>`).join("")}</ul>` : "";
}

function opener(label: string, target: string): string {
  return `<button class="link" data-open="${target}">${label}</button>`;
}

function dialog(id: string, title: string, content: string): string {
  return `<dialog id="${id}" aria-label="${escapeHtml(title)}"><header><strong>${escapeHtml(title)}</strong><button data-close>Close</button></header>${content}</dialog>`;
}

function patchLine(line: string): string {
  const tone = line.startsWith("@@") ? "hunk" : line.startsWith("+") ? "added" : line.startsWith("-") ? "removed" : "";
  return `<span class="${tone}">${escapeHtml(line)}</span>`;
}

function sideView(label: string, side: Side, id: string, hasPatch: boolean): string {
  const name = label.toLowerCase();
  const commit = hasPatch ? opener(short(side.sha), `${id}-patch`) : `<code>${short(side.sha)}</code>`;
  return `<figure>
<figcaption><span>${label} ${commit}</span>${VERDICTS[side.status]}</figcaption>
<button class="shot" data-open="${id}-${name}-shot"><img src="${side.screenshot}" alt="${label}: screen at the end of the scenario"></button>
<pre class="observed">${escapeHtml(side.observed || "Every check of the scenario passed")}</pre>
</figure>`;
}

function sideDialogs(label: string, side: Side, id: string): string {
  const name = label.toLowerCase();
  return dialog(`${id}-${name}-video`, `${label} recording, ${short(side.sha)}`, `<video controls muted playsinline preload="none" src="${side.video}"></video>`)
    + dialog(`${id}-${name}-shot`, `${label} ${short(side.sha)}`, `<img src="${side.screenshot}" alt="">`);
}

function verificationOf({ base, fixed }: BugEvidence, config: Config, browser: string): string[] {
  if (!fixed) return [`The scenario fails on the last version, \`${short(base.sha)}\`, in ${browser}`, "There is no fix yet"];
  return [
    ...(config.build ? [`\`${config.build}\` passed on the fix`] : []),
    config.test ? `\`${config.test}\` passed on the fix` : "No unit tests are configured, so none ran",
    `The scenario failed on the base and passed on the fix in ${browser}`,
  ];
}

function bugView(item: BugEvidence, number: number, config: Config, browser: string): string {
  const { bug, scenario, base, fixed, source } = item;
  const id = scenario.id.toLowerCase();
  const tests = fixed?.head.tests;
  return `<section class="bug" id="${id}" data-kind="${escapeHtml(bug.kind)}">
<article class="card">
<header><span><strong>Bug ${number}</strong> found by scenario ${scenario.id}</span><span class="chip">${escapeHtml(bug.kind)}</span></header>
<div class="card-body">
<h2>Summary</h2>
<p class="lead">${inline(scenario.title)}</p>
<p>${inline(bug.summary)}</p>
${list(bug.changes ?? [])}
<h2>Verification</h2>
${list(verificationOf(item, config, browser))}
</div>
</article>
<article class="card">
<header><span><strong>Scenario ${scenario.id}</strong> ${fixed ? "on both commits" : "on the last version"}</span>${fixed ? '<span class="chip fixed">Fixed</span>' : '<span class="chip open">Open</span>'}</header>
<div class="card-body">
<h2>Evidence</h2>
<p>${inline(scenario.steps)}</p>
<div class="compare${fixed ? "" : " single"}">${sideView("Base", base, id, Boolean(fixed))}${fixed ? sideView("Head", fixed.head, id, true) : ""}</div>
<p class="links">${opener("Scenario source", `${id}-source`)}${opener("Base recording", `${id}-base-video`)}${fixed ? opener("Head recording", `${id}-head-video`) + opener("Fix diff", `${id}-patch`) : ""}${tests ? opener("Test output", `${id}-tests`) : ""}</p>
</div>
</article>
${dialog(`${id}-source`, scenario.file, `<pre>${escapeHtml(source)}</pre>`)}
${sideDialogs("Base", base, id)}
${fixed ? sideDialogs("Head", fixed.head, id) + dialog(`${id}-patch`, `Fix ${short(fixed.head.sha)}, on top of ${short(base.sha)}`, `<pre class="patch">${fixed.patch.trimEnd().split("\n").map(patchLine).join("\n")}</pre>`) : ""}
${tests ? dialog(`${id}-tests`, `${config.test} on ${short(fixed?.head.sha ?? "")}`, `<pre>${escapeHtml(tests)}</pre>`) : ""}
</section>`;
}

function rowView({ id, title, first, last }: ScenarioRow, hasBug: boolean): string {
  const name = hasBug ? `<a href="#${id.toLowerCase()}">${inline(title)}</a>` : inline(title);
  return `<tr><td>${id}</td><td>${name}</td>${first ? `<td>${VERDICTS[first]}</td>` : ""}<td>${VERDICTS[last]}</td></tr>`;
}

async function logoOf(root: string, logo: string | undefined): Promise<string> {
  if (!logo) return "";
  const type = LOGO_TYPES[extname(logo).toLowerCase()];
  if (!type) throw new Error(`logo ${logo} must be one of ${Object.keys(LOGO_TYPES).join(", ")}`);
  return `<img src="data:${type};base64,${(await readFile(join(root, logo))).toString("base64")}" alt="">`;
}

export async function renderReport({ root, config, date, evidence, rows, firstSha, lastSha, browser }: Report): Promise<string> {
  const [style, script] = await Promise.all(["page.css", "page.js"].map((name) => readFile(join(import.meta.dirname, name), "utf8")));
  const name = escapeHtml(config.name);
  const withBug = new Set(evidence.map(({ scenario }) => scenario.id));
  const kinds = [...new Set(evidence.map(({ bug }) => bug.kind))];
  const filters = ["All", ...kinds].map((kind) => {
    const count = kind === "All" ? evidence.length : evidence.filter(({ bug }) => bug.kind === kind).length;
    return `<button data-filter="${escapeHtml(kind)}" aria-pressed="${kind === "All"}">${escapeHtml(kind)} <b>${count}</b></button>`;
  });
  const fixed = evidence.filter((item) => item.fixed).length;
  const passing = rows.filter(({ last }) => last === "passed").length;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${name} evidence, ${date}</title>
<style>${style}</style>
</head>
<body>
<header class="top">
${await logoOf(root, config.logo)}
<div>
<h1>${name}: scenario evidence</h1>
<p>${date}. Scenarios: ${rows.length}. Bugs: ${evidence.length}, with ${fixed} fixed and ${evidence.length - fixed} open. ${passing} of ${rows.length} scenarios pass on the last version.</p>
</div>
</header>
<nav class="filters" aria-label="Filter bugs by kind">${filters.join("")}<a href="#scenarios">All scenarios</a></nav>
<main>
${evidence.map((item, index) => bugView(item, index + 1, config, browser)).join("\n")}
<section id="scenarios" class="card">
<header><span><strong>All scenarios</strong> ${firstSha ? "on the first and the last version" : "on the last version"}</span></header>
<div class="card-body table"><table>
<thead><tr><th>Id</th><th>Scenario</th>${firstSha ? `<th>First version ${short(firstSha)}</th>` : ""}<th>Last version ${short(lastSha)}</th></tr></thead>
<tbody>${rows.map((row) => rowView(row, withBug.has(row.id))).join("")}</tbody>
</table></div>
</section>
</main>
<script>${script}</script>
</body>
</html>
`;
}
