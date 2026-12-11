# ts tests

## Stack
* Vitest 4.x with @vitest/coverage-v8 (Bun 1.4.x stays the package manager)
* Testing Library React 16.x with happy-dom
* @testing-library/user-event 14.x and @testing-library/jest-dom 6.x
* fast-check 4.x
* Vitest snapshots (toMatchInlineSnapshot, toMatchSnapshot)
* Playwright 1.x (e2e and toHaveScreenshot)
* Jazzer.js (@jazzer.js/core)
* StrykerJS 9.x with @stryker-mutator/vitest-runner
* oxlint (complexity rule, oxlint 1.37 or newer)
* Schemathesis 4.x, k6 1.x, Toxiproxy 2.x (shared)

## Layout
* Unit, property-based and snapshot tests sit next to the code: `src/features/cart/cart.ts` and `src/features/cart/cart.test.ts`. Component tests end in `.test.tsx`.
* Snapshot files go to `__snapshots__/` next to the test. Prefer inline snapshots for small outputs.
* Integration tests end in `.it.test.ts` or `.it.test.tsx` and run the real `http.ts` against a local stub server started with `node:http`.
* Test data builders live in `src/test/builders.ts`. Shared setup lives in `src/test/setup.ts`.
* e2e journeys live in `e2e/`, visual tests in `e2e/visual/`, screenshots in `e2e/visual/__screenshots__/`.
* Fuzz targets live in `fuzz/` as `<name>.fuzz.ts`, corpus in `fuzz/corpus/<name>/`.
* k6 scripts live in `stress/`, Toxiproxy scripts in `chaos/`.
* Test names are sentences: the rule, then why it matters.

## Test types
| Type | Tool | Lives in | Command |
|---|---|---|---|
| unit | Vitest 4.x, Testing Library React 16.x, happy-dom | `src/**/*.test.ts`, `src/**/*.test.tsx` | `bunx vitest run --project unit` |
| integration | Vitest 4.x with the real `http.ts` and a `node:http` stub server | `src/**/*.it.test.ts` | `bunx vitest run --project integration` |
| e2e | Playwright 1.x | `e2e/` | `bunx playwright test e2e --grep-invert @visual` |
| contract | Schemathesis 4.x in podman against the backend `openapi.yml`, run by the backend. Pact JS only when another team consumes the API | `contract/` | `./test-contract.sh` |
| property-based | fast-check 4.x inside Vitest | next to the unit tests | `bunx vitest run --project unit` |
| snapshot | Vitest `toMatchInlineSnapshot` and `toMatchSnapshot` | `__snapshots__/` next to the test | `bunx vitest run --project unit` |
| css | Playwright 1.x `toHaveScreenshot` | `e2e/visual/` | `bunx playwright test e2e/visual` |
| fuzz | Jazzer.js on a target built to CommonJS by Bun | `fuzz/` | `./test-fuzz.sh` |
| stress | k6 1.x, mostly run by the backend. The frontend only stresses its own SSR or edge routes | `stress/` | `k6 run stress/checkout.js` |
| chaos | Toxiproxy 2.x between the app and the API while Playwright runs a journey | `chaos/` | `./test-chaos.sh` |
| mutation | StrykerJS 9.x with the vitest runner | `stryker.config.json` | `bunx stryker run` |

Bun runs every command, but the tests run on Vitest. `bun test` has no branch coverage, so do not mix `bun:test` imports into the suite.

`vitest.config.ts` splits the projects:
```ts
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "happy-dom",
    setupFiles: ["./src/test/setup.ts"],
    projects: [
      { extends: true, test: { name: "unit", include: ["src/**/*.test.{ts,tsx}"], exclude: ["src/**/*.it.test.{ts,tsx}"] } },
      { extends: true, test: { name: "integration", include: ["src/**/*.it.test.{ts,tsx}"] } },
    ],
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/*.test.{ts,tsx}", "src/test/**", "src/main.tsx", "src/routeTree.gen.ts"],
      reporter: ["text", "json-summary"],
      thresholds: { lines: 80, branches: 70 },
    },
  },
});
```

`src/test/setup.ts` is one line: `import "@testing-library/jest-dom/vitest";`

## Coverage
* Tool: `@vitest/coverage-v8` with the config above. `thresholds.lines: 80` and `thresholds.branches: 70` fail the run on their own.
* `coverage.include` is required. Without it Vitest counts only the files a test imported, and untested files never show up.
* Exclude only generated code (`routeTree.gen.ts`), the `main.tsx` bootstrap and test helpers.
* The script reads `coverage/coverage-summary.json` and prints both numbers with their counts.

```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

status=0
bunx vitest run --coverage || status=$?

summary=coverage/coverage-summary.json
[ -f "$summary" ] || { echo "ERROR: $summary missing, the test run failed" >&2; exit 1; }

read -r line_pct line_hit line_all < <(jq -r '.total.lines | "\(.pct) \(.covered) \(.total)"' "$summary")
read -r branch_pct branch_hit branch_all < <(jq -r '.total.branches | "\(.pct) \(.covered) \(.total)"' "$summary")
echo "line coverage: $line_pct% ($line_hit of $line_all lines)"
echo "branch coverage: $branch_pct% ($branch_hit of $branch_all branches)"

[ "$line_all" -gt 0 ] || { echo "ERROR: 0 lines measured" >&2; exit 1; }
awk -v p="$line_pct" 'BEGIN { exit !(p >= 80) }' || { echo "ERROR: line coverage under 80%" >&2; exit 1; }
awk -v p="$branch_pct" 'BEGIN { exit !(p >= 70) }' || { echo "ERROR: branch coverage under 70%" >&2; exit 1; }
[ "$status" -eq 0 ] || { echo "ERROR: vitest exited with $status" >&2; exit "$status"; }
```

## Cyclomatic complexity
* Tool: oxlint with the `complexity` rule (added in oxlint 1.37). Its default max is 20, so set 15.
* `.oxlintrc.json` is the gate:
```json
{ "rules": { "complexity": ["error", { "max": 15 }] } }
```
* `oxlint.report.json` sets `max` to 1 so every function with a branch is reported, and the script sorts them for the top 10:
```json
{ "rules": { "complexity": ["error", { "max": 1 }] } }
```
* Test files are linted too. A test over 15 is a test that needs its own test.

```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

report="$(bunx oxlint -c oxlint.report.json --format unix src e2e || true)"
echo "top 10 functions by cyclomatic complexity:"
grep -E 'complexity of [0-9]+' <<<"$report" \
  | sed -E 's/^([^:]+:[0-9]+):[0-9]+:.*complexity of ([0-9]+).*/\2 \1/' \
  | sort -rn | head -10 || true

bunx oxlint -c .oxlintrc.json src e2e || { echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }
```

## Idiomatic tests in ts
* Import from `vitest` (`describe`, `test`, `expect`, `vi`). Keep `globals: false` so every test file shows where its names come from.
* Query the DOM the way a user sees it: `getByRole`, `getByLabelText`, `getByText`. Use `getByTestId` only when no role or label exists.
* Drive input with `userEvent.setup()` and `await` every call. `fireEvent` skips focus, keyboard and pointer events.
* Wait with `findBy*` or `await expect.poll`. Never `setTimeout` in a test.
* Pass ports (`OrdersApi`, `now`, `newId`) into components and hooks through props or a provider. Tests pass a hand written fake.
* Give each test a fresh `QueryClient` with `retry: false`, so one test never reads another test's cache.
* `vi.useFakeTimers()` only for code that schedules timers (debounce, polling). For dates, inject `now`.
* `expect(...).rejects.toMatchObject({ status: 404 })` for async errors. Always `await` or `return` the `expect`.
* Property tests with `fc.assert(fc.property(...))`. When one fails, keep the printed seed and path and add the case as a unit test.
* Inline snapshots for outputs under 20 lines, so the reviewer reads the value in the diff.
* `strict: true` in test code too. No `any`, no `as` casts to build test data: write a builder.

## Do not test in ts
| Do not test | Test instead |
|---|---|
| React renders a prop, `useState` updates, `useEffect` runs | the rule the component applies, through what the user sees |
| TanStack Query caching, retries, dedupe, `invalidateQueries` | that your mutation invalidates the right key factory entry |
| TanStack Router matching a path, `Route.useParams` parsing | your loader and the redirect rules you wrote |
| TanStack Form keeping a field value | your validators and the submit mapping |
| TanStack Table sorting a column | your custom sort function and cell formatting |
| `Array.prototype.map`, `filter`, `sort`, `JSON.parse`, `structuredClone` | the function that uses them on your data |
| `Intl.NumberFormat` and `Date` output | your `formatMoney` rules: rounding, currency, negative values |
| happy-dom or Testing Library itself | nothing, they are tools |
| TypeScript types by calling code with wrong types | `strict` and `tsc --noEmit` in the build |
| a class name on an element | how the page looks, with `toHaveScreenshot` |

## Bad vs Good

### 1. Name the rule and why
Bad
```ts
test("shipping", () => {
  expect(shippingFee(cents(9999))).toEqual(cents(990));
});
```
Good
```ts
test("carts under 100 dollars pay 9.90 shipping so the free shipping banner is exact", () => {
  expect(shippingFee(cents(9999))).toEqual(cents(990));
  expect(shippingFee(cents(10000))).toEqual(cents(0));
});
```

### 2. Fake the port, do not vi.mock your own module
Bad
```tsx
vi.mock("../api", () => ({ ordersApi: { list: vi.fn().mockResolvedValue([]) } }));

test("orders", async () => {
  render(<Orders />);
  expect(await screen.findByText("No orders")).toBeInTheDocument();
});
```
Good
```tsx
const ordersApiWith = (orders: readonly Order[]): OrdersApi => ({
  list: async () => orders,
  get: async (id) => orders.find((o) => o.id === id) ?? Promise.reject(new ApiError(404, "not found")),
});

test("a buyer with no orders sees the empty state so they know where to start", async () => {
  renderWithProviders(<Orders />, { ordersApi: ordersApiWith([]) });
  expect(await screen.findByRole("heading", { name: "No orders yet" })).toBeInTheDocument();
});
```

### 3. Real HTTP boundary, not a mocked fetch
Bad
```ts
test("get order", async () => {
  globalThis.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ id: "o-1" }) });
  expect(await ordersApi.get("o-1")).toEqual({ id: "o-1" });
});
```
Good
```ts
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";

let server: Server;
let baseUrl: string;

beforeAll(async () => {
  server = createServer((req, res) => {
    res.writeHead(req.url === "/orders/o-1" ? 200 : 404, { "content-type": "application/json" });
    res.end(req.url === "/orders/o-1" ? JSON.stringify({ id: "o-1", totalCents: 4500 }) : "{}");
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});

afterAll(() => new Promise<void>((resolve) => server.close(() => resolve())));

test("an order from the API is parsed into cents so totals never drift by float math", async () => {
  expect(await createOrdersApi(createHttp(baseUrl)).get("o-1")).toEqual({ id: "o-1", total: cents(4500) });
});
```
Testcontainers belongs to the backend tests. The frontend owns its HTTP client and its parsers, so that is the boundary it tests for real.

### 4. Inject the clock
Bad
```ts
test("expired", () => {
  const coupon = { code: "TEN", expiresAt: new Date(Date.now() - 1000) };
  expect(isExpired(coupon)).toBe(true);
});
```
Good
```ts
const at = (iso: string) => () => new Date(iso);

test("a coupon stops working at its expiry second so late buyers do not get the old price", () => {
  const coupon = aCoupon().expiringAt("2026-12-31T23:59:59Z").build();
  expect(isExpired(coupon, at("2026-12-31T23:59:59Z"))).toBe(false);
  expect(isExpired(coupon, at("2027-01-01T00:00:00Z"))).toBe(true);
});
```

### 5. Assert the exact error
Bad
```ts
test("missing order", async () => {
  await expect(ordersApi.get("nope")).rejects.toBeTruthy();
});
```
Good
```ts
test("a missing order is a 404 ApiError so the page shows not found instead of a crash", async () => {
  await expect(ordersApi.get("nope")).rejects.toMatchObject({ name: "ApiError", status: 404 });
});
```

### 6. Property-based with fast-check
Bad
```ts
test("split", () => {
  expect(splitBill(cents(100), 3)).toEqual([cents(34), cents(33), cents(33)]);
});
```
Good
```ts
import fc from "fast-check";

test("splitting a bill keeps every cent for any total and group size so the bill always adds up", () => {
  fc.assert(
    fc.property(fc.integer({ min: 0, max: 10_000_000 }), fc.integer({ min: 1, max: 50 }), (total, people) => {
      const shares = splitBill(cents(total), people);
      expect(shares).toHaveLength(people);
      expect(shares.reduce((sum, s) => sum + s.value, 0)).toBe(total);
    }),
  );
});
```

### 7. Snapshot a small output you can read
Bad
```tsx
test("receipt", () => {
  expect(render(<Receipt order={order} />).container.innerHTML).toMatchSnapshot();
});
```
Good
```ts
test("the receipt text keeps one line per item and the total last so printers stay aligned", () => {
  expect(receiptText(anOrder().withItem("pen", 250, 2).withItem("ink", 900, 1).build())).toMatchInlineSnapshot(`
    "pen x2      5.00
    ink x1      9.00
    TOTAL      14.00"
  `);
});
```

### 8. Fuzz target for a parser
Bad
```ts
test("parse coupon never throws", () => {
  for (const raw of ["", "TEN", "%%%", "0".repeat(500)]) {
    expect(() => parseCouponCode(raw)).not.toThrow();
  }
});
```
Good
```ts
import { parseCouponCode, CouponError } from "../src/features/coupon/parse";

export function fuzz(data: Buffer): void {
  try {
    const coupon = parseCouponCode(data.toString("utf8"));
    if (coupon.percent < 0 || coupon.percent > 100) throw new Error(`percent out of range: ${coupon.percent}`);
  } catch (error) {
    if (!(error instanceof CouponError)) throw error;
  }
}
```
Jazzer.js does not run TypeScript, so `test-fuzz.sh` builds the target first:
```bash
bun build fuzz/parse-coupon.fuzz.ts --target node --format cjs --outdir fuzz/dist
bunx jazzer fuzz/dist/parse-coupon.fuzz.js fuzz/corpus/parse-coupon -- -max_total_time=60
```

### 9. Do not test React or TanStack
Bad
```tsx
test("badge renders text", () => {
  render(<Badge text="Paid" tone="info" />);
  expect(screen.getByText("Paid")).toBeInTheDocument();
});
```
Good
```tsx
test("an order unpaid for 3 days shows an overdue warning so support calls the buyer", () => {
  render(<OrderStatus order={anOrder().unpaidSince("2026-12-01").build()} now={at("2026-12-04T09:00:00Z")} />);
  expect(screen.getByRole("status")).toHaveTextContent("Payment overdue");
});
```

### 10. Do not test the standard library
Bad
```ts
test("intl formats dollars", () => {
  expect(new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(4.5)).toBe("$4.50");
});
```
Good
```ts
test("refunds show as negative money with a minus sign so they are never read as a charge", () => {
  expect(formatMoney(cents(-450), "USD")).toBe("-$4.50");
});
```

### 11. Wait for the condition, not the clock
Bad
```tsx
test("saves", async () => {
  render(<ProfileForm api={profileApi} />);
  fireEvent.click(screen.getByText("Save"));
  await new Promise((r) => setTimeout(r, 500));
  expect(screen.getByText("Profile saved")).toBeInTheDocument();
});
```
Good
```tsx
test("saving the profile confirms it so the user knows the change was kept", async () => {
  const user = userEvent.setup();
  render(<ProfileForm api={inMemoryProfileApi()} />);
  await user.click(screen.getByRole("button", { name: "Save" }));
  expect(await screen.findByRole("status")).toHaveTextContent("Profile saved");
});
```

### 12. Test data builder
Bad
```ts
const order = {
  id: "o-1", buyer: { id: "u-1", email: "ana@shop.acme.io", tier: "gold" }, items: [{ sku: "pen", price: 250, qty: 2 }],
  status: "paid", createdAt: "2026-12-01T00:00:00Z", coupon: null, address: { country: "BR", city: "Porto Alegre" },
} as unknown as Order;
```
Good
```ts
export const anOrder = (overrides: Partial<Order> = {}) => {
  let order: Order = { id: "o-1", buyer: aBuyer(), items: [], status: "new", createdAt: "2026-12-01T00:00:00Z", ...overrides };
  const builder = {
    withItem: (sku: string, price: number, qty: number) => {
      order = { ...order, items: [...order.items, { sku, price: cents(price), qty }] };
      return builder;
    },
    unpaidSince: (date: string) => {
      order = { ...order, status: "unpaid", createdAt: `${date}T00:00:00Z` };
      return builder;
    },
    build: (): Order => order,
  };
  return builder;
};
```

### 13. A fresh QueryClient per test
Bad
```tsx
const queryClient = new QueryClient();

test("orders list", async () => {
  render(<QueryClientProvider client={queryClient}><Orders /></QueryClientProvider>);
  expect(await screen.findAllByRole("row")).toHaveLength(3);
});
```
Good
```tsx
export function renderWithProviders(ui: ReactElement, ports: Partial<Ports> = {}) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <PortsProvider value={{ ...defaultFakePorts(), ...ports }}>{ui}</PortsProvider>
    </QueryClientProvider>,
  );
}

test("a failed orders call shows a retry button so the buyer is not stuck on a spinner", async () => {
  renderWithProviders(<Orders />, { ordersApi: failingOrdersApi(503) });
  expect(await screen.findByRole("button", { name: "Try again" })).toBeInTheDocument();
});
```

### 14. Stable visual tests
Bad
```ts
test("checkout looks right", async ({ page }) => {
  await page.goto("/checkout");
  await page.waitForTimeout(1000);
  expect(await page.screenshot()).toMatchSnapshot("checkout.png");
});
```
Good
```ts
for (const scheme of ["light", "dark"] as const) {
  test(`checkout keeps the pay button above the fold on a phone in ${scheme} mode so buyers can pay`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/checkout?cart=fixture-three-items");
    await expect(page).toHaveScreenshot(`checkout-${scheme}.png`, {
      animations: "disabled",
      mask: [page.getByTestId("order-date")],
    });
  });
}
```
