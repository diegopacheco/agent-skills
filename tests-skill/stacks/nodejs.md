# nodejs tests

## Stack
* node:test and node:assert/strict (Node.js 26)
* Node built in coverage (`--experimental-test-coverage`)
* Testcontainers for Node 11.x (@testcontainers/postgresql)
* fast-check 4.x
* node:test snapshots (`t.assert.snapshot`)
* Jazzer.js (@jazzer.js/core)
* StrykerJS 9.x with the command runner
* oxlint (complexity rule, oxlint 1.37 or newer)
* Playwright 1.x when the service serves pages
* Schemathesis 4.x, k6 1.x, Toxiproxy 2.x (shared)

## Layout
* Unit, property-based and snapshot tests: `test/unit/<feature>.test.ts`. Snapshot files are written next to the test as `<feature>.test.ts.snapshot`.
* Integration tests: `test/integration/<feature>.it.test.ts`, with Postgres in a container and the real Express app on port 0.
* Fakes for ports: `test/fakes/` (`in-memory-order-repo.ts`, `fixed-clock.ts`). Builders: `test/builders.ts`.
* e2e journeys: `e2e/`, against the stack started by `podman compose`.
* Contract: `contract/openapi.yml`. Fuzz: `fuzz/<name>.fuzz.ts`. Stress: `stress/`. Chaos: `chaos/`.
* Node 26 runs `.ts` files by stripping types. Tests import with the `.ts` extension and use only erasable syntax.

## Test types
| Type | Tool | Lives in | Command |
|---|---|---|---|
| unit | node:test and node:assert/strict | `test/unit/` | `node --test "test/unit/**/*.test.ts"` |
| integration | node:test, Testcontainers for Node 11.x, the real Express app on port 0 | `test/integration/` | `node --test "test/integration/**/*.test.ts"` |
| e2e | node:test with `fetch` against `podman compose`. Playwright 1.x when the service serves pages | `e2e/` | `node --test "e2e/**/*.test.ts"` |
| contract | Schemathesis 4.x in podman against `openapi.yml`. Pact JS only when another team consumes the API | `contract/` | `./test-contract.sh` |
| property-based | fast-check 4.x inside node:test | `test/unit/` | `node --test "test/unit/**/*.test.ts"` |
| snapshot | `t.assert.snapshot` | next to the test | `node --test --test-update-snapshots` to write, plain `node --test` to check |
| css | Playwright 1.x `toHaveScreenshot`, only when the service renders HTML | `e2e/visual/` | `npx playwright test e2e/visual` |
| fuzz | Jazzer.js on a target compiled to CommonJS | `fuzz/` | `./test-fuzz.sh` |
| stress | k6 1.x | `stress/` | `k6 run stress/orders.js` |
| chaos | Toxiproxy 2.x between the app and Postgres, through @testcontainers/toxiproxy | `chaos/` | `node --test "chaos/**/*.test.ts"` |
| mutation | StrykerJS 9.x with `testRunner: "command"` | `stryker.config.json` | `npx stryker run` |

`test-contract.sh` runs Schemathesis against the app on localhost:
```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
podman run --rm --network host -v "$PWD/contract:/spec:ro" \
  docker.io/schemathesis/schemathesis:stable run /spec/openapi.yml --url http://localhost:8080
```

StrykerJS has no node:test runner, so it runs the unit command and turns off per test coverage:
```json
{
  "$schema": "./node_modules/@stryker-mutator/core/schema/stryker-schema.json",
  "testRunner": "command",
  "commandRunner": { "command": "node --test \"test/unit/**/*.test.ts\"" },
  "coverageAnalysis": "off",
  "mutate": ["src/**/*.ts", "!src/server.ts"],
  "thresholds": { "high": 80, "low": 60, "break": 60 }
}
```

## Coverage
* Tool: the coverage built into Node. `--test-coverage-lines=80` and `--test-coverage-branches=70` fail the run on their own.
* Exclude only the bootstrap: `src/server.ts` calls `listen` and nothing else. Test files are excluded by default.
* The lcov reporter writes `coverage/lcov.info`. The script sums `LH`, `LF`, `BRH` and `BRF` from it and prints both numbers with their counts.

```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
mkdir -p coverage

status=0
node --test --experimental-test-coverage \
  --test-coverage-lines=80 --test-coverage-branches=70 \
  --test-coverage-exclude="src/server.ts" \
  --test-reporter=spec --test-reporter-destination=stdout \
  --test-reporter=lcov --test-reporter-destination=coverage/lcov.info \
  "test/unit/**/*.test.ts" "test/integration/**/*.test.ts" || status=$?

[ -s coverage/lcov.info ] || { echo "ERROR: coverage/lcov.info missing, the test run failed" >&2; exit 1; }
read -r lh lf bh bf < <(awk -F: '/^LH:/{lh+=$2} /^LF:/{lf+=$2} /^BRH:/{bh+=$2} /^BRF:/{bf+=$2} END {print lh+0, lf+0, bh+0, bf+0}' coverage/lcov.info)
[ "$lf" -gt 0 ] || { echo "ERROR: 0 lines measured" >&2; exit 1; }

line_pct=$(awk -v h="$lh" -v t="$lf" 'BEGIN { printf "%.2f", 100 * h / t }')
branch_pct=$(awk -v h="$bh" -v t="$bf" 'BEGIN { printf "%.2f", (t == 0) ? 100 : 100 * h / t }')
echo "line coverage: $line_pct% ($lh of $lf lines)"
echo "branch coverage: $branch_pct% ($bh of $bf branches)"

awk -v p="$line_pct" 'BEGIN { exit !(p >= 80) }' || { echo "ERROR: line coverage under 80%" >&2; exit 1; }
awk -v p="$branch_pct" 'BEGIN { exit !(p >= 70) }' || { echo "ERROR: branch coverage under 70%" >&2; exit 1; }
[ "$status" -eq 0 ] || { echo "ERROR: node --test exited with $status" >&2; exit "$status"; }
```

## Cyclomatic complexity
* Tool: oxlint with the `complexity` rule (added in oxlint 1.37). Its default max is 20, so set 15.
* `.oxlintrc.json` is the gate:
```json
{ "rules": { "complexity": ["error", { "max": 15 }] } }
```
* `oxlint.report.json` sets `max` to 1 so every function with a branch is reported, and the script sorts them:
```json
{ "rules": { "complexity": ["error", { "max": 1 }] } }
```

```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

report="$(npx oxlint -c oxlint.report.json --format unix src test || true)"
echo "top 10 functions by cyclomatic complexity:"
grep -E 'complexity of [0-9]+' <<<"$report" \
  | sed -E 's/^([^:]+:[0-9]+):[0-9]+:.*complexity of ([0-9]+).*/\2 \1/' \
  | sort -rn | head -10 || true

npx oxlint -c .oxlintrc.json src test || { echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }
```

## Idiomatic tests in nodejs
* `import { test, before, after } from "node:test"` and `import assert from "node:assert/strict"`. The strict module makes `assert.equal` use `Object.is` and `assert.deepEqual` check types.
* `assert.deepEqual` for objects and arrays, `assert.equal` for one value, `assert.rejects` and `assert.throws` with an object that names the exact error fields.
* Always `await assert.rejects(...)` and `await t.test(...)`. A promise nobody awaits can fail after the test already passed.
* Build the service with a factory that takes its ports (`orderService(repo, clock, ids)`). Tests pass hand written fakes from `test/fakes/`.
* Test HTTP through the real Express app: `app.listen(0)` in `before`, `fetch` the real port, `server.close()` in `after`. No supertest needed.
* One Postgres container per test file in `before`. Each test starts from `truncate` or its own rows, never from the rows of another test.
* Run Testcontainers on podman: point `DOCKER_HOST` at the podman socket. If the reaper cannot start, set `TESTCONTAINERS_RYUK_DISABLED=true` and stop the container in `after`.
* `t.mock.timers.enable({ apis: ["setTimeout"] })` only for code that schedules timers. For dates, inject a clock.
* Wait for events with `once(emitter, "name", { signal: AbortSignal.timeout(5000) })` from `node:events`.
* Only erasable TypeScript: no `enum`, no `namespace`, no constructor parameter properties. Set `erasableSyntaxOnly: true` in `tsconfig.json` so the compiler catches them.
* `node --test` prints `# tests` and `# pass` at the end. The test scripts read them and fail when `tests` is 0.

## Do not test in nodejs
| Do not test | Test instead |
|---|---|
| Express matching a route, `express.json()` parsing a body, `res.status` setting a status | your parse step at the edge and your error middleware mapping `AppError` to a status |
| Express 5 forwarding a rejected promise to the error middleware | that your service error comes out as the right status and body |
| `fetch`, `AbortSignal.timeout`, `URL`, `URLSearchParams` | your `http.ts` timeout and error mapping against a local stub server |
| `JSON.parse`, `JSON.stringify`, `structuredClone` | your `parseNewOrder` rules on bad and edge input |
| `crypto.randomUUID` format, `node:fs/promises` reading a file | the code that uses the id or the file content |
| the `pg` driver connecting, Postgres enforcing a constraint you did not write | your SQL and your migrations against a real Postgres |
| `AsyncLocalStorage` keeping a value | that the correlation id from the request header reaches the log line and the outbound call |
| `process.env` reading a variable | your `config.ts` failing fast on a missing or invalid value |

## Bad vs Good

### 1. Name the rule and why
Bad
```ts
test("fee", () => {
  assert.equal(lateFee(cents(10000), 3), 300);
});
```
Good
```ts
test("a late invoice pays 1 percent per day so the fee matches the signed contract", () => {
  assert.deepEqual(lateFee(cents(10000), 3), cents(300));
});
```

### 2. Fake the port, do not mock the module
Bad
```ts
test("creates order", async (t) => {
  t.mock.module("../../src/repos/orders.ts", { namedExports: { insert: async () => ({ id: "o-1" }) } });
  const { createOrder } = await import("../../src/services/orders.ts");
  assert.ok(await createOrder({ sku: "pen", qty: 1 }));
});
```
Good
```ts
export class InMemoryOrderRepo implements OrderRepo {
  readonly rows: Order[] = [];
  async insert(order: Order): Promise<Order> {
    this.rows.push(order);
    return order;
  }
}

test("a new order starts as pending so the warehouse waits for payment", async () => {
  const repo = new InMemoryOrderRepo();
  await orderService(repo, fixedClock("2026-12-01T10:00:00Z"), sequentialIds("o")).create({ sku: "pen", qty: 1 });
  assert.deepEqual(repo.rows.map((o) => o.status), ["pending"]);
});
```

### 3. Real Postgres with Testcontainers
Bad
```ts
import { newDb } from "pg-mem";

const db = newDb();
const repo = pgOrderRepo(db.adapters.createPg().Pool);
```
Good
```ts
import { PostgreSqlContainer, type StartedPostgreSqlContainer } from "@testcontainers/postgresql";
import pg from "pg";

let container: StartedPostgreSqlContainer;
let pool: pg.Pool;

before(async () => {
  container = await new PostgreSqlContainer("postgres:18").start();
  pool = new pg.Pool({ connectionString: container.getConnectionUri() });
  await migrate(pool);
});

after(async () => {
  await pool.end();
  await container.stop();
});

test("overdue lists only unpaid invoices so paid customers get no reminder", async () => {
  await insertInvoice(pool, anInvoice().id("paid").due("2026-01-01").paid().build());
  await insertInvoice(pool, anInvoice().id("late").due("2026-01-01").build());
  const overdue = await pgInvoiceRepo(pool).overdue(new Date("2026-02-01T00:00:00Z"));
  assert.deepEqual(overdue.map((i) => i.id), ["late"]);
});
```

### 4. Inject the clock
Bad
```ts
test("session expires", async () => {
  const session = sessions.open("u-1");
  await new Promise((r) => setTimeout(r, 1100));
  assert.equal(sessions.isActive(session.id), false);
});
```
Good
```ts
test("a session idle for 30 minutes is closed so a lost laptop cannot keep acting", () => {
  const clock = movableClock("2026-12-01T10:00:00Z");
  const sessions = sessionStore(clock);
  const session = sessions.open("u-1");
  clock.advanceMinutes(30);
  assert.equal(sessions.isActive(session.id), false);
});
```

### 5. Assert the exact error
Bad
```ts
test("missing order", async () => {
  try {
    await service.get("nope");
  } catch (err) {
    assert.ok(err);
  }
});
```
Good
```ts
test("a missing order is a 404 NotFound so the API never answers 500 for a bad id", async () => {
  await assert.rejects(service.get("nope"), { name: "NotFound", status: 404, message: "order nope not found" });
});
```

### 6. Property-based with fast-check
Bad
```ts
test("money round trip", () => {
  assert.deepEqual(parseMoney(formatMoney(cents(1999))), cents(1999));
});
```
Good
```ts
import fc from "fast-check";

test("format then parse gives back any amount so prices survive the CSV export", () => {
  fc.assert(
    fc.property(fc.integer({ min: -100_000_000, max: 100_000_000 }), (value) => {
      assert.deepEqual(parseMoney(formatMoney(cents(value))), cents(value));
    }),
  );
});
```

### 7. Snapshot a small output you can read
Bad
```ts
test("invoice", async (t) => {
  const res = await fetch(`${baseUrl}/v1/invoices/i-1`);
  t.assert.snapshot(await res.json());
});
```
Good
```ts
test("the invoice CSV keeps the column order the accounting import expects", (t) => {
  const csv = invoiceCsv([anInvoice().id("i-1").total(cents(4500)).build()]);
  t.assert.snapshot(csv);
});
```
Run `node --test --test-update-snapshots` once, read the `.snapshot` file in the diff, then commit it.

### 8. Fuzz target for a parser
Bad
```ts
test("parser does not crash", () => {
  assert.doesNotThrow(() => parseNewOrder({ sku: "pen", qty: 1 }));
});
```
Good
```ts
import { parseNewOrder, ValidationError } from "../src/routes/orders/parse.ts";

export function fuzz(data: Buffer): void {
  let body: unknown;
  try {
    body = JSON.parse(data.toString("utf8"));
  } catch {
    return;
  }
  try {
    const order = parseNewOrder(body);
    if (!Number.isInteger(order.qty) || order.qty < 1) throw new Error(`invalid qty passed: ${order.qty}`);
  } catch (error) {
    if (!(error instanceof ValidationError)) throw error;
  }
}
```
Jazzer.js does not run TypeScript, so `test-fuzz.sh` compiles first with a `fuzz/tsconfig.json` set to `"module": "commonjs"`:
```bash
npx tsc -p fuzz/tsconfig.json
npx jazzer fuzz/dist/parse-new-order.fuzz.js fuzz/corpus/parse-new-order -- -max_total_time=60
```

### 9. Do not test Express
Bad
```ts
test("express parses json", async () => {
  const app = express().use(express.json()).post("/echo", (req, res) => res.json(req.body));
  const server = app.listen(0);
  const res = await fetch(`http://127.0.0.1:${(server.address() as AddressInfo).port}/echo`, { method: "POST", body: "{}" });
  assert.equal(res.status, 200);
});
```
Good
```ts
test("an order with zero quantity is a 400 with the field name so the client can show it", async () => {
  const res = await fetch(`${baseUrl}/v1/orders`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ sku: "pen", qty: 0 }),
  });
  assert.equal(res.status, 400);
  assert.deepEqual(await res.json(), { error: "qty must be at least 1", field: "qty" });
});
```

### 10. Do not test the standard library
Bad
```ts
test("url search params", () => {
  assert.equal(new URLSearchParams({ page: "2" }).toString(), "page=2");
});
```
Good
```ts
test("a page past the last one is clamped so the client never gets an empty page with a next link", () => {
  assert.deepEqual(pageOf({ page: 9, size: 20 }, 45), { page: 3, size: 20, last: true });
});
```

### 11. Wait for the event, not the clock
Bad
```ts
test("worker publishes", async () => {
  worker.start();
  queue.push(job);
  await new Promise((r) => setTimeout(r, 2000));
  assert.equal(bus.events.length, 1);
});
```
Good
```ts
import { once } from "node:events";

test("the worker publishes one event per job so downstream sees every order", async () => {
  worker.start();
  queue.push(aJob().id("j-1").build());
  const [event] = await once(bus, "order.processed", { signal: AbortSignal.timeout(5000) });
  assert.equal(event.jobId, "j-1");
});
```

### 12. Test data builder
Bad
```ts
const invoice = {
  id: "i-1", customerId: "c-1", lines: [{ sku: "pen", qty: 1, price: 250 }], currency: "USD",
  issuedAt: new Date("2026-01-01T00:00:00Z"), dueAt: new Date("2026-01-31T00:00:00Z"), paidAt: null, notes: "",
};
```
Good
```ts
export function anInvoice() {
  let invoice: Invoice = { id: "i-1", customerId: "c-1", lines: [], dueAt: new Date("2026-01-31T00:00:00Z"), paidAt: null };
  const builder = {
    id: (id: string) => ((invoice = { ...invoice, id }), builder),
    due: (day: string) => ((invoice = { ...invoice, dueAt: new Date(`${day}T00:00:00Z`) }), builder),
    paid: () => ((invoice = { ...invoice, paidAt: invoice.dueAt }), builder),
    total: (amount: Cents) => ((invoice = { ...invoice, lines: [{ sku: "item", qty: 1, price: amount }] }), builder),
    build: (): Invoice => invoice,
  };
  return builder;
}
```

### 13. Only erasable TypeScript in code the tests load
Bad
```ts
import { tierDiscount } from "../../src/pricing";

enum Tier {
  Gold = "gold",
}

test("gold discount", () => {
  assert.equal(tierDiscount(Tier.Gold), 10);
});
```
Good
```ts
import { tierDiscount, TIERS } from "../../src/pricing.ts";

test("gold buyers get 10 percent off so the loyalty page promise holds", () => {
  assert.equal(tierDiscount(TIERS.gold), 10);
});
```
Node strips types and runs the file. An `enum` or an import with no `.ts` extension fails before a single test runs.

### 14. Await every async assert
Bad
```ts
test("rejects duplicate email", () => {
  assert.rejects(signup.register("ana@shop.acme.io"), { name: "EmailTaken" });
});
```
Good
```ts
test("the same email cannot sign up twice so one person never owns two accounts", async () => {
  await signup.register("ana@shop.acme.io");
  await assert.rejects(signup.register(" Ana@Shop.Acme.io "), { name: "EmailTaken" });
});
```
Without `await`, the test ends before the promise settles and passes even when the rule is broken.
