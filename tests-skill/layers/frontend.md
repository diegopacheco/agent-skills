# frontend layer

Load this file with the stack file when the code under test is a UI: a web app on the ts stack (React 19, TanStack Router, Query, Table and Form), or a mobile or desktop app on the swift stack (SwiftUI with Observation). It covers components, hooks, view models, client state, styles, accessibility and the user journeys through the running app.

## What to test
* The logic in the UI: formatters, validators, reducers, view models, custom hooks and the rules that decide what the user sees (empty, loading, error, partial data).
* Components through what the user sees and does: find by role, label and text, click and type, then check the visible result. Never by class name, test id first or internal state.
* Every state of a screen: loading with a skeleton, empty, one item, many items, error with a retry, and slow network.
* Forms: required fields, limits, server errors shown next to the field, and the submit button blocked while the request runs so a double click never sends twice.
* Accessibility: every control has a name and a role, the whole journey works with the keyboard only, focus moves to the dialog and back, and errors are announced.
* Looks: each page at mobile, tablet and desktop width, in light and dark theme, with hover, focus and error states. Playwright `toHaveScreenshot` catches what a DOM assert cannot.
* Journeys: sign in, search, add to cart, check out. Few, slow, and on the real backend in a container.
* Degradation: when a non essential API is down, the page still works and says what is missing.

## Test types for frontend
| Type | Level | What to test |
|---|---|---|
| `unit` | core | formatters, validators, reducers, hooks, view models, components with Testing Library |
| `integration` | yes | a feature with its real TanStack Query client and router, the HTTP port faked in memory |
| `e2e` | core | the main journeys in Playwright or XCUITest against the app and backend in containers |
| `contract` | yes | the client parsers accept responses from `openapi.yml`; Pact only when another team owns the API |
| `property-based` | yes | money formatting, sorting, filters and reducers for any input, with fast-check or seeded arguments |
| `snapshot` | yes | a small rendered output that is hard to assert by hand; read every diff |
| `css` | core | `toHaveScreenshot` per page, width, theme and state; swift-snapshot-testing images for SwiftUI |
| `fuzz` | rare | a client side parser of user files or deep links, with Jazzer.js or libFuzzer |
| `stress` | rare | a list or table with 10,000 rows stays responsive; not load on servers |
| `chaos` | yes | API down, slow or wrong with Playwright `page.route`; the page degrades and recovers |
| `mutation` | yes | StrykerJS or Muter over hooks, reducers and view models, not over markup |

## Coverage in frontend
* The stack tool measures components, hooks, state and view models. Line 80%, branch 70%, two gates.
* Pages and route files that only compose components are covered by e2e tests, so leave them and generated files (`routeTree.gen.ts`) out of unit coverage and say why in the commit.
* ts runs on Vitest 4.x with `@vitest/coverage-v8`. Bun stays the package manager. `bun test --coverage` has no branch coverage.

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "happy-dom",
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/routeTree.gen.ts", "src/routes/**", "src/main.tsx"],
      thresholds: { lines: 80, branches: 70 },
    },
  },
});
```

* swift runs `swift test --enable-code-coverage`. Swift reports branch coverage as 0, so region coverage at 70% is the branch gate:

```bash
#!/usr/bin/env bash
set -euo pipefail
swift test --enable-code-coverage
report="$(swift test --show-codecov-path)"
lines="$(jq '.data[0].totals.lines.percent' "$report")"
regions="$(jq '.data[0].totals.regions.percent' "$report")"
echo "lines: $lines% regions: $regions%"
awk -v l="$lines" -v r="$regions" 'BEGIN { exit !(l >= 80 && r >= 70) }' || { echo "ERROR: coverage under gate" >&2; exit 1; }
```

## Cyclomatic complexity in frontend
* Target 10, the build fails above 15, for components, hooks and view models.
* ts: `bunx oxlint --deny complexity` with `"complexity": ["error", { "max": 15 }]` in `.oxlintrc.json`.
* swift: the arborist jq gate from SKILL.md over `Sources`. Never `--threshold`, it gates cognitive complexity.
* A component over the gate is split into smaller components. A long chain of conditional JSX becomes a lookup from state to view.

## Tools
| Need | ts | swift |
|---|---|---|
| Runner and asserts | Vitest 4.x | Swift Testing |
| Components | Testing Library React 16.x with happy-dom | view models tested directly |
| Property-based | fast-check 4.x | `@Test(arguments:)` with a seeded generator |
| Snapshot | Vitest snapshots | swift-snapshot-testing 1.x |
| E2e and accessibility | Playwright 1.x | XCUITest |
| Css visual | Playwright 1.x `toHaveScreenshot` | swift-snapshot-testing 1.x images |
| Fuzz | Jazzer.js | libFuzzer with `-sanitize=fuzzer` |
| Mutation | StrykerJS 9.x with the vitest runner | Muter |
| Coverage | `@vitest/coverage-v8` | llvm-cov region coverage |
| Complexity | oxlint | arborist-cli |
| Contract | Pact consumer test when another team owns the API | Pact consumer test when another team owns the API |

Accessibility uses Playwright alone: role locators, `toBeFocused`, keyboard presses and `toMatchAriaSnapshot`. These do not check color contrast. Add an axe scanner only when the user agrees to a new library.

## Do
* Query by role and accessible name (`getByRole("button", { name: "Pay" })`). If you cannot find an element by role, real users of screen readers cannot find it either.
* Render a feature with a real `QueryClient` (`retry: false`) and a fake of your own HTTP port. Fake `api.ts`, never `fetch`.
* Test every screen state: loading, empty, error, partial and full.
* Fix the clock (`page.clock.setFixedTime`, an injected `Clock` in Swift), the viewport, the fonts and the locale before any screenshot.
* Give each screenshot a name with page, width, theme and state: `cart-mobile-dark-error.png`.
* Turn off animations in screenshots (`animations: "disabled"`) and mask what changes on every run, such as ads or avatars from a CDN.
* Run css tests in the Playwright container image so fonts and rendering match on every machine and in CI.
* Drive e2e journeys through the UI, and create the data they need through the API first.
* Test view models and hooks without a renderer when the rule lives there.

## Don't
* Don't test that React renders a prop, that SwiftUI shows a `Text`, or that TanStack Router matches a path.
* Don't mock your own hooks or child components to test a parent. Render the real tree with a faked HTTP port.
* Don't select by CSS class, DOM path or index. Classes change with every restyle.
* Don't snapshot whole pages as HTML. Nobody reads a 400 line diff, it gets approved blindly.
* Don't use `waitForTimeout` or `Task.sleep`. Use web first assertions and `waitForExistence(timeout:)`.
* Don't take screenshots with live data, real time or random content.
* Don't run e2e tests against a shared staging environment or production.
* Don't run mutation testing over markup and styles. It makes noise and finds nothing.

## Bad vs Good

### 1. Find elements the way users do
Bad
```tsx
test("button", () => {
  const { container } = render(<CouponForm onApply={vi.fn()} />);
  fireEvent.click(container.querySelector(".btn-primary")!);
  expect(container.querySelector(".error")).not.toBeNull();
});
```
Good
```tsx
test("applying an empty coupon shows why so the buyer can fix the field", async () => {
  const user = userEvent.setup();
  render(<CouponForm onApply={() => Promise.resolve()} />);

  await user.click(screen.getByRole("button", { name: "Apply coupon" }));

  expect(screen.getByRole("alert").textContent).toBe("Enter a coupon code");
});
```

### 2. Fake your HTTP port, not your hooks
Bad
```tsx
vi.mock("./hooks", () => ({ useOrders: () => ({ data: [anOrder()], isError: false }) }));

test("orders page", () => {
  render(<OrdersPage />);
  expect(screen.getAllByRole("row")).toHaveLength(2);
});
```
Good
```tsx
function renderOrders(api: OrdersApi) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <OrdersApiContext value={api}>
        <OrdersPage />
      </OrdersApiContext>
    </QueryClientProvider>,
  );
}

test("a failed load offers a retry so the user is never stuck on a blank page", async () => {
  renderOrders({ list: () => Promise.reject(new ApiError(503, "unavailable")) });

  const retry = await screen.findByRole("button", { name: "Try again" });

  expect(retry.hasAttribute("disabled")).toBe(false);
});
```

### 3. Css visual test
Bad
```ts
test("cart looks ok", async ({ page }) => {
  await page.goto("/cart");
  await expect(page).toHaveScreenshot();
});
```
Good
```ts
test("cart on a phone in dark mode keeps the pay button above the fold so mobile buyers can check out", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.clock.setFixedTime(new Date("2026-03-01T10:00:00Z"));
  await seedCart(page, [{ sku: "book-1", qty: 2 }]);
  await page.goto("/cart");

  await expect(page).toHaveScreenshot("cart-mobile-dark.png", {
    animations: "disabled",
    mask: [page.getByTestId("recommendations")],
  });
});
```

### 4. Accessibility with the keyboard
Bad
```ts
test("dialog", async ({ page }) => {
  await page.goto("/account");
  await page.getByTestId("delete").click();
  await page.getByTestId("confirm").click();
});
```
Good
```ts
test("the delete dialog traps focus and returns it so keyboard users never lose their place", async ({ page }) => {
  await page.goto("/account");
  const trigger = page.getByRole("button", { name: "Delete account" });
  await trigger.focus();
  await page.keyboard.press("Enter");

  const dialog = page.getByRole("dialog", { name: "Delete account?" });
  await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused();
  await expect(dialog).toMatchAriaSnapshot(`
    - dialog "Delete account?":
      - button "Cancel"
      - button "Delete"
  `);

  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});
```

### 5. Property-based for UI logic
Bad
```ts
test("format", () => {
  expect(formatMoney(1999, "USD")).toBe("$19.99");
});
```
Good
```ts
test("formatted prices always parse back to the same cents so the label never shows a wrong amount", () => {
  fc.assert(
    fc.property(fc.integer({ min: 0, max: 10_000_000 }), (cents) => {
      expect(parseMoney(formatMoney(cents, "USD"))).toBe(cents);
    }),
  );
});
```

### 6. Chaos in the browser
Bad
```ts
test("home", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Shop" })).toBeVisible();
});
```
Good
```ts
test("recommendations down still lets the buyer check out so a side service never blocks a sale", async ({ page }) => {
  await page.route("**/v1/recommendations**", (route) => route.fulfill({ status: 503 }));
  await page.goto("/cart");

  await expect(page.getByRole("status")).toHaveText("Recommendations are unavailable right now");
  await expect(page.getByRole("button", { name: "Check out" })).toBeEnabled();
});
```

### 7. Swift view model, not the view
Bad
```swift
@Test func showsTitle() {
    let view = OrdersView(model: OrdersModel(repository: InMemoryOrders()))
    #expect(view.title == "Orders")
}
```
Good
```swift
@MainActor
@Test func failedLoadShowsARetrySoTheUserIsNeverStuckOnABlankList() async {
    let model = OrdersModel(repository: FailingOrders(error: .unavailable))

    await model.load()

    #expect(model.state == .failed(message: "Orders are unavailable", canRetry: true))
}
```

### 8. SwiftUI screenshot
Bad
```swift
@Test func cardLooksRight() {
    assertSnapshot(of: OrderCard(order: .live()), as: .image)
}
```
Good
```swift
@MainActor
@Test(arguments: [ColorScheme.light, .dark])
func overdueCardShowsTheRedBadgeInBothThemesSoLateOrdersStandOut(scheme: ColorScheme) {
    let card = OrderCard(order: .sample(status: .overdue, total: 1999)).environment(.colorScheme, scheme)

    assertSnapshot(of: card, as: .image(layout: .device(config: .iPhone13)), named: "overdue-(scheme)")
}
```
