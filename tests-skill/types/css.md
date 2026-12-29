# css tests

## What it is
A css test opens the real page in a real browser, puts it in a known state and compares a screenshot with a reviewed baseline image. It catches what no other test sees: a button pushed off screen at 320px, text that overflows in German, a dark theme with black text on a black card, a focus ring that disappeared.

Playwright 1.x does it for every web stack with `expect(page).toHaveScreenshot()`. Swift does it with swift-snapshot-testing image snapshots of SwiftUI views.

It answers one question: does the page still look right at every size, theme and state?

## When to write it
| Layer | Use | What to test |
|---|---|---|
| `frontend` | core | each page and each shared component at mobile, tablet and desktop widths, light and dark, and the states that change the look: empty, loading, error, long text, focus, disabled |
| `backend` | no | a service has no look. If it renders HTML emails, a snapshot test of the HTML covers it |
| `devops` | no | nothing to render |
| `data` | no | dashboards are owned by the frontend that renders them |

## When not to write it
* To check text, numbers or behaviour. A screenshot diff says something moved, not what is wrong. Use Testing Library or an e2e assertion for that.
* On a page with live data you cannot fix: live prices, ads, maps from a third party. Mask the region or stub the data first.
* For every single page variant. Cover each shared component in its states once, and each page once per width and theme.
* When the baseline images are made on a different OS or browser version than CI. They will never match.

## Rules
* Render in one place: run Playwright inside the official Playwright container image with podman, with the image tag that matches the installed Playwright version. Fonts and anti aliasing differ between macOS and Linux.
* Freeze what moves: fix the clock with `page.clock.setFixedTime`, stub the API with fixed data, wait for fonts with `document.fonts.ready`. Animations are off by default in `toHaveScreenshot`, keep them off.
* Mask what you cannot freeze with the `mask` option, and say in the test name why it is masked.
* Sizes and themes are Playwright projects in `playwright.config.ts` (mobile 375, tablet 768, desktop 1440, light and dark), not loops in the test body.
* Screenshot a component with a locator (`expect(locator).toHaveScreenshot()`) when only the component matters. Smaller images, smaller diffs.
* Set a small tolerance once in the config (`maxDiffPixelRatio: 0.01`). Never raise it to get green.
* Name every screenshot after the state it shows: `cart-empty.png`, `cart-error-dark.png`.
* Baselines are reviewed like code. Update them only on purpose with `--update-snapshots` and look at every changed image in the pull request.
* Check the layout rules that must always hold with a plain assertion: no horizontal scroll at 320px, the primary button is inside the viewport, the focus ring is visible.
* css tests live in `e2e/visual/` and run with `test-css.sh`, which fails at 0 tests.

## Tools per stack
Web pages are tested with Playwright 1.x from `e2e/visual/` no matter what serves them. Stacks without a UI write css tests only when they render HTML pages.

| Stack | Tool | Command |
|---|---|---|
| `java` | Playwright 1.x, only when the service renders HTML pages | `npx playwright test e2e/visual` |
| `kotlin` | Playwright 1.x, only when the service renders HTML pages | `npx playwright test e2e/visual` |
| `scala` | Playwright 1.x, only when the service renders HTML pages | `npx playwright test e2e/visual` |
| `ts` | Playwright 1.x `toHaveScreenshot` | `bunx playwright test e2e/visual` |
| `nodejs` | Playwright 1.x, only when the service renders HTML pages | `npx playwright test e2e/visual` |
| `rust` | Playwright 1.x, only when the service renders HTML pages | `npx playwright test e2e/visual` |
| `go` | Playwright 1.x, only when the service renders HTML pages | `npx playwright test e2e/visual` |
| `python` | Playwright 1.x, only when the service renders HTML pages | `npx playwright test e2e/visual` |
| `c` | Playwright 1.x, only when the service renders HTML pages | `npx playwright test e2e/visual` |
| `cpp` | Playwright 1.x, only when the service renders HTML pages | `npx playwright test e2e/visual` |
| `swift` | swift-snapshot-testing 1.x `.image` strategy on SwiftUI views | `swift test --filter VisualTests` |
| `blood` | Playwright 1.x, only when the service renders HTML pages | `npx playwright test e2e/visual` |

Update baselines with `bunx playwright test e2e/visual --update-snapshots` inside the same container image that CI uses.

## Bad vs Good

### Freeze the clock and the data before the screenshot
Bad
```ts
test("dashboard", async ({ page }) => {
  await page.goto("/dashboard");
  await page.waitForTimeout(2000);
  await expect(page).toHaveScreenshot({ maxDiffPixelRatio: 0.2 });
});
```
Good
```ts
test("dashboard keeps the revenue card above the fold so owners see sales first", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-03-01T10:00:00Z"));
  await stubApi(page, "/v1/sales/summary", salesSummary({ revenueCents: 1250000 }));

  await page.goto("/dashboard");
  await page.evaluate(() => document.fonts.ready.then(() => true));

  await expect(page).toHaveScreenshot("dashboard.png", { mask: [page.getByTestId("live-visitors")] });
});
```

### Sizes and themes are projects, not loops
Bad
```ts
test("all sizes", async ({ page }) => {
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/cart");
    await expect(page).toHaveScreenshot();
  }
});
```
Good
```ts
export default defineConfig({
  testDir: "./e2e/visual",
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.01 } },
  use: { baseURL: "http://localhost:5173" },
  projects: [
    { name: "mobile-light", use: { viewport: { width: 375, height: 812 }, colorScheme: "light" } },
    { name: "tablet-light", use: { viewport: { width: 768, height: 1024 }, colorScheme: "light" } },
    { name: "desktop-light", use: { viewport: { width: 1440, height: 900 }, colorScheme: "light" } },
    { name: "desktop-dark", use: { viewport: { width: 1440, height: 900 }, colorScheme: "dark" } },
  ],
});
```

### Screenshot the component in the state that changes its look
Bad
```ts
test("form", async ({ page }) => {
  await page.goto("/signup");
  await expect(page).toHaveScreenshot({ fullPage: true });
});
```
Good
```ts
test("email field shows the error below the input so the user sees what to fix", async ({ page }) => {
  await page.goto("/signup");
  await page.getByLabel("Email").fill("ana@");
  await page.getByRole("button", { name: "Create account" }).click();

  await expect(page.getByRole("group", { name: "Email" })).toHaveScreenshot("signup-email-error.png");
});
```

### Assert the layout rule that must always hold
Bad
```ts
test("styles", async ({ page }) => {
  await page.goto("/product/pen");
  await expect(page.locator(".buy-btn")).toHaveCSS("background-color", "rgb(37, 99, 235)");
});
```
Good
```ts
test("product page never scrolls sideways at 320px so small phones can reach the buy button", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/product/pen");

  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);

  expect(scrollWidth).toBeLessThanOrEqual(320);
  await expect(page.getByRole("button", { name: "Add to cart" })).toBeInViewport();
});
```

### SwiftUI view in dark mode and with large text
Bad
```swift
@Test func cartView() {
    let view = CartView(cart: .random())
    assertSnapshot(of: view, as: .image)
}
```
Good
```swift
@MainActor
@Test func cartTotalStaysReadableInDarkModeWithLargeTextSoLowVisionBuyersCanPay() {
    let view = CartView(cart: .sample(lines: 3, totalCents: 4500))

    assertSnapshot(
        of: view,
        as: .image(
            layout: .device(config: .iPhone13),
            traits: UITraitCollection { traits in
                traits.userInterfaceStyle = .dark
                traits.preferredContentSizeCategory = .accessibilityLarge
            }
        )
    )
}
```
