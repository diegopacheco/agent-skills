import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "@playwright/test";

const ROOT = join(import.meta.dirname, "..");
const evidences = join(ROOT, ".run", "sample", "evidences");
const latest = (await readdir(evidences)).sort().at(-1);
if (!latest) throw new Error("no report, run ./scripts/sample-report.sh first");

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1400, height: 820 } });
  const shot = async (name: string) => {
    await page.screenshot({ path: join(ROOT, "printscreens", `${name}.png`) });
    process.stdout.write(`printscreen ${name}\n`);
  };
  const open = (id: string) => page.locator(`[data-open="${id}"]`).last().click();

  await page.goto(`file://${join(evidences, latest, "index.html")}`);
  await shot("01-report");
  await open("s02-head-video");
  await page.locator("#s02-head-video video").evaluate(async (video: HTMLVideoElement) => {
    if (!video.ended) await new Promise((resolve) => video.addEventListener("ended", resolve, { once: true }));
  });
  await shot("02-recording");
  await page.keyboard.press("Escape");
  await open("s02-patch");
  await shot("03-fix-diff");
  await page.keyboard.press("Escape");
  await page.locator("#s05").evaluate((bug) => bug.scrollIntoView());
  await shot("04-open-bug-and-scenarios");
} finally {
  await browser.close();
}
