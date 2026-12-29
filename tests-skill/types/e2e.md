# e2e tests

## What it is
An end to end test drives the whole running system the way a user does: the browser or the app, the backend, the database, all started together on the developer machine or in CI. It follows one journey from the first screen to the result the user came for.

It answers one question: can a user finish this journey through the whole running system?

## When to write it
| Layer | Use | What to test |
|---|---|---|
| `frontend` | core | the top journeys only: sign up, log in, search, add to cart, pay, see the order. Pages that only compose components get their coverage here |
| `backend` | yes | a business flow across several endpoints through the public API: create, pay, ship, refund, with the real database and the real queue |
| `devops` | yes | after a deploy to a local or ephemeral environment: the service answers `/health/ready`, one smoke journey passes, the rollback script brings back the old version |
| `data` | yes | a file or an event goes in at the source and the expected row comes out in the final table or report |

## When not to write it
* A rule, a calculation or a formatter. A unit test runs in milliseconds and points at the line.
* A single query or a single endpoint. An integration test covers it.
* Every edge case of a form. Test the validation rules in unit tests, keep one e2e test for the error path the user sees.
* Visual layout at every size. That is a css test.
* Against production or a shared environment you do not own.

## Rules
* Few e2e tests: the top journeys, one happy path each and one error path that matters for money or data.
* Find elements the way a user does: by role, label and visible text. No CSS classes, no XPath, no `nth-child`.
* Wait for what the user sees with web first assertions (`await expect(locator).toHaveText(...)`). Never `waitForTimeout` or `sleep`.
* Each test creates its own user and data through the public API before it starts, with a unique id. No shared accounts, no order between tests.
* The system runs locally with `podman compose up -d`. The script waits for `/health/ready` with a timeout before the first test.
* Third party services are local stubs in the compose file.
* Fix the clock with `page.clock` or a server flag when the journey shows dates.
* No retries in the config. A flaky e2e test is a bug in the test or in the app.
* Keep a trace on failure (`trace: "retain-on-failure"`) so a red build can be read without running it again.
* e2e tests live in `e2e/` at the root of the app and run with `test-e2e.sh`, which fails at 0 tests.

## Tools per stack
Every web and HTTP stack writes its e2e tests in TypeScript with Playwright 1.x in `e2e/`. Playwright drives the browser for a UI and uses its `request` fixture for an API only service. Swift uses XCUITest for the app.

| Stack | Tool | Command |
|---|---|---|
| `java` | Playwright 1.x `request` fixture against the running service | `npx playwright test` in `e2e/` |
| `kotlin` | Playwright 1.x `request` fixture against the running service | `npx playwright test` in `e2e/` |
| `scala` | Playwright 1.x `request` fixture against the running service | `npx playwright test` in `e2e/` |
| `ts` | Playwright 1.x, browser and `request` | `bunx playwright test` |
| `nodejs` | Playwright 1.x `request` fixture | `npx playwright test` |
| `rust` | Playwright 1.x `request` fixture against the running service | `npx playwright test` in `e2e/` |
| `go` | Playwright 1.x `request` fixture against the running service | `npx playwright test` in `e2e/` |
| `python` | Playwright 1.x `request` fixture against the running service | `npx playwright test` in `e2e/` |
| `c` | Playwright 1.x `request` fixture for an HTTP service, bats-core 1.x for a CLI | `npx playwright test` in `e2e/` |
| `cpp` | Playwright 1.x `request` fixture for an HTTP service, bats-core 1.x for a CLI | `npx playwright test` in `e2e/` |
| `swift` | XCUITest | `xcodebuild test -scheme AppUITests -destination "platform=iOS Simulator,name=iPhone 17"` |
| `blood` | Playwright 1.x `request` fixture against the running service | `npx playwright test` in `e2e/` |

Use a simulator name that `xcrun simctl list devices` shows on the machine.

## Bad vs Good

### Find elements like a user, wait for what the user sees
Bad
```ts
test("checkout", async ({ page }) => {
  await page.goto("/cart");
  await page.click("#root > div > div:nth-child(3) > button.btn-primary");
  await page.waitForTimeout(3000);
  expect(await page.locator(".order-id").count()).toBeGreaterThan(0);
});
```
Good
```ts
test("a buyer pays for the cart and sees the order number so they can track it", async ({ page }) => {
  await page.goto("/cart");

  await page.getByRole("button", { name: "Pay now" }).click();

  await expect(page.getByRole("heading", { name: "Order confirmed" })).toBeVisible();
  await expect(page.getByText(/Order number ORD-\d{6}/)).toBeVisible();
});
```

### Each test creates its own user through the API
Bad
```ts
test("change address", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill("qa@shop.acme.io");
  await page.getByLabel("Password").fill("Passw0rd!");
  await page.getByRole("button", { name: "Log in" }).click();
  await page.goto("/profile");
});
```
Good
```ts
test("a new address is used on the next order so goods ship where the buyer lives", async ({ page, request }) => {
  const buyer = await createBuyer(request, { email: `buyer-${crypto.randomUUID()}@shop.acme.io` });
  await logInAs(page, buyer);

  await page.goto("/profile/address");
  await page.getByLabel("Street").fill("Rua das Flores 10");
  await page.getByRole("button", { name: "Save address" }).click();
  await page.goto("/checkout");

  await expect(page.getByRole("region", { name: "Ship to" })).toContainText("Rua das Flores 10");
});
```

### Backend flow across endpoints through the public API
Bad
```ts
test("refund", async ({ request }) => {
  const res = await request.post("/v1/orders/o-1/refunds");
  expect(res.ok()).toBeTruthy();
});
```
Good
```ts
test("a refund of a paid order returns the money and frees the stock so it can be sold again", async ({ request }) => {
  const order = await (await request.post("/v1/orders", { data: { sku: "pen", qty: 2 } })).json();
  await request.post(`/v1/orders/${order.id}/payments`, { data: { card: "4242424242424242" } });

  const refund = await request.post(`/v1/orders/${order.id}/refunds`);

  expect(refund.status()).toBe(201);
  expect(await (await request.get(`/v1/orders/${order.id}`)).json()).toMatchObject({ status: "REFUNDED" });
  expect(await (await request.get("/v1/stock/pen")).json()).toMatchObject({ available: 100 });
});
```

### XCUITest: seed state with launch arguments, wait for the element
Bad
```swift
func testCheckout() {
    let app = XCUIApplication()
    app.launch()
    app.buttons.element(boundBy: 4).tap()
    sleep(5)
    XCTAssertTrue(app.staticTexts.count > 0)
}
```
Good
```swift
@MainActor
final class CheckoutUITests: XCTestCase {
    func testBuyerPaysACartSoTheOrderReachesTheWarehouse() {
        let app = XCUIApplication()
        app.launchArguments = ["-seedCart", "book", "-stubPayments", "approve"]
        app.launch()

        app.buttons["Checkout"].tap()
        app.buttons["Pay"].tap()

        XCTAssertTrue(app.staticTexts["Order confirmed"].waitForExistence(timeout: 5))
    }
}
```

### The e2e script waits for the system and counts the tests
Bad
```bash
#!/usr/bin/env bash
podman compose up -d
sleep 30
npx playwright test || true
```
Good
```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
trap 'podman compose down' EXIT
podman compose up -d
for _ in $(seq 1 60); do
  curl -fsS http://localhost:8080/health/ready >/dev/null && break
  sleep 1
done
curl -fsS http://localhost:8080/health/ready >/dev/null || { echo "ERROR: app not ready in 60s" >&2; exit 1; }
cd e2e
npx playwright test --reporter=json > results.json
ran="$(jq '.stats.expected' results.json)"
[ "$ran" -gt 0 ] || { echo "ERROR: 0 e2e tests ran" >&2; exit 1; }
echo "e2e tests passed: $ran"
```
