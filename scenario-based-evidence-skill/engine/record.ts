import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { type Browser, chromium, expect, type Page } from "@playwright/test";
import type { App } from "./app.ts";
import { ownDirectory, scrub } from "./processes.ts";
import type { Config, Recording, Result, Scenario } from "./types.ts";

const VIEWPORT = { width: 960, height: 600 };
const SLOW_MS = 220;
const PAUSE_MS = 900;
const ACTION_LIMIT_MS = 10_000;
const SCENARIO_LIMIT_MS = 90_000;

const patient = expect.configure({ timeout: 3000 });

export type Browsers = { readonly slow: Browser; readonly fast: Browser; readonly close: () => Promise<void> };

export async function openBrowsers(): Promise<Browsers> {
  const slow = await chromium.launch({ headless: true, slowMo: SLOW_MS });
  const fast = await chromium.launch({ headless: true });
  return { slow, fast, close: async () => void (await Promise.all([slow.close(), fast.close()])) };
}

export function observedOf(message: string): string {
  const lines = (message.split("Call log:")[0] ?? "").split("\n").map((line) => line.trim()).filter(Boolean);
  const values = lines.filter((line) => /^(Expected|Received)/.test(line));
  return (values.length > 0 ? values : lines.slice(0, 12)).join("\n");
}

const messageOf = (error: unknown) => (error instanceof Error ? error.message : String(error));
const isFailedCheck = (error: unknown) => error instanceof Error && "matcherResult" in error;

async function perform(config: Config, scenario: Scenario, page: Page, app: App): Promise<Result> {
  const tools = { page, expect: patient };
  const result = (status: Result["status"], error: unknown) => ({ status, observed: observedOf(scrub(messageOf(error), app.directory)) });
  let outcome: unknown;
  try {
    await page.goto(config.path ?? "/");
    await patient(page.locator(config.ready).first()).toBeVisible({ timeout: ACTION_LIMIT_MS });
    outcome = await scenario.run(tools);
  } catch (error) {
    return result("broken", error);
  }
  try {
    await scenario.check(tools, outcome);
    return { status: "passed", observed: "" };
  } catch (error) {
    return result(isFailedCheck(error) ? "failed" : "broken", error);
  }
}

async function attempt(config: Config, scenario: Scenario, page: Page, app: App): Promise<Result> {
  let timer: NodeJS.Timeout | undefined;
  const limit = new Promise<Result>((resolve) => {
    timer = setTimeout(() => resolve({ status: "broken", observed: `No result after ${SCENARIO_LIMIT_MS / 1000} seconds` }), SCENARIO_LIMIT_MS);
  });
  try {
    return await Promise.race([perform(config, scenario, page, app), limit]);
  } finally {
    clearTimeout(timer);
  }
}

async function openPage(browser: Browser, scenario: Scenario, app: App, videos?: string): Promise<Page> {
  await app.fresh();
  const viewport = scenario.viewport ?? VIEWPORT;
  const context = await browser.newContext({
    baseURL: app.url,
    viewport,
    ...(scenario.timezoneId && { timezoneId: scenario.timezoneId }),
    ...(scenario.permissions && { permissions: [...scenario.permissions] }),
    ...(videos && { recordVideo: { dir: videos, size: viewport } }),
  });
  context.setDefaultTimeout(ACTION_LIMIT_MS);
  return context.newPage();
}

export async function runOnce(browsers: Browsers, config: Config, scenario: Scenario, app: App): Promise<Result> {
  const page = await openPage(browsers.fast, scenario, app);
  try {
    return await attempt(config, scenario, page, app);
  } finally {
    await page.context().close();
  }
}

async function screenshotOf(page: Page, selector: string | undefined): Promise<string> {
  const box = selector ? await page.locator(selector).first().boundingBox({ timeout: 1000 }).catch(() => null) : null;
  const view = page.viewportSize() ?? VIEWPORT;
  const left = Math.max(box?.x ?? 0, 0);
  const top = Math.max(box?.y ?? 0, 0);
  const width = Math.min((box?.x ?? 0) + (box?.width ?? 0), view.width) - left;
  const height = Math.min((box?.y ?? 0) + (box?.height ?? 0), view.height) - top;
  const visible = width >= 1 && height >= 1;
  const image = await page.screenshot(visible ? { clip: { x: left, y: top, width, height } } : {});
  return `data:image/png;base64,${image.toString("base64")}`;
}

export async function record(browsers: Browsers, config: Config, scenario: Scenario, app: App): Promise<Recording> {
  const videos = await mkdtemp(join(tmpdir(), "evidence-video-"));
  const removeVideos = ownDirectory(videos);
  try {
    const page = await openPage(scenario.fullSpeed ? browsers.fast : browsers.slow, scenario, app, videos);
    const result = await attempt(config, scenario, page, app);
    const screenshot = await screenshotOf(page, scenario.focus);
    await page.waitForTimeout(PAUSE_MS);
    const video = page.video();
    await page.context().close();
    if (!video) throw new Error(`no video for ${scenario.id}`);
    return { ...result, screenshot, video: `data:video/webm;base64,${(await readFile(await video.path())).toString("base64")}` };
  } finally {
    removeVideos();
  }
}
