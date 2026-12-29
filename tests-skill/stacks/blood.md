# blood tests

## Stack
* `blood test` from Blood 0.0.26 as the test runner
* `verify` for property-based tests, with shrinking and replay
* `std.Tape` seeded tests, which `--fuzz` also runs
* `std.sys.MemFs`, `std.sys.Clock.Fixed`, `std.sys.Env.Test` and `std.Log.Null` as test layers
* `http.Call.Loopback` and `http.Client.Stub` for HTTP without a socket
* `sql.sqlite.Memory` for the same SQLite engine as production
* `std.sim` for disk faults
* `blood map --hotspots` for cyclomatic complexity
* Schemathesis 4.x, k6 1.x, Toxiproxy 2.x and Playwright 1.x from the shared tools

## Layout
* Unit tests: `<file>_tests.blood` next to the file, in the same `namespace`. Builds leave these files out.
* Integration tests: `*_tests.blood` with `@tag("integration")`. Chaos tests: `@tag("chaos")`.
* Tests on fibers, which use `std.tasks.Tasks.Deterministic`, also get `@tag("vm")`, because they do not run in release.
* `verify` goes in `test_deps`, never in `deps`.
* `e2e/`, `contract/` and `stress/` at the root of the app.
* A test name is a sentence with the rule: `test "an order of zero cents is refused"`.

## Test types
| Type | Tool | Lives in | Command |
|---|---|---|---|
| unit | `blood test` | `*_tests.blood` | `blood test --skip-tag integration --skip-tag chaos` |
| integration | `blood test` with `sql.sqlite.Memory` and `http.Call.Loopback` | `*_tests.blood` with `@tag("integration")` | `blood test --tag integration` |
| e2e | Playwright 1.x (shared) against `bin/app` | `e2e/` | `bunx playwright test e2e` |
| contract | Schemathesis 4.x in podman against `openapi.yml` | `contract/` | `./test-contract.sh` |
| property-based | `verify.property` | `*_tests.blood` | `blood test` |
| snapshot | `assert` against a literal string | `*_tests.blood` | `blood test` |
| css | not run by Blood. Playwright `toHaveScreenshot` from the frontend stack | `e2e/visual/` | `bunx playwright test e2e/visual` |
| fuzz | `blood test --fuzz` on seeded tests | `*_tests.blood` | `blood test --fuzz 60s line_tests.blood` |
| stress | k6 1.x (shared) against `bin/app` | `stress/` | `k6 run stress/orders.ts` |
| chaos | `std.sim` and `http.Client.Stub`, Toxiproxy 2.x (shared) for the running service | `*_tests.blood` with `@tag("chaos")`, `chaos/` | `blood test --tag chaos` |
| mutation | no tool yet, see Mutation below | none | by hand |

Before a release, run the suite on the optimized code too: `blood test --release --skip-tag vm`.

## Coverage
Blood 0.0.26 has no line or branch coverage. The 80% and 70% gates cannot run on this stack.

* Say so to the user in the final report. Never write a `test-coverage.sh` that prints a made up number or always passes.
* Until a tool exists, three checks take its place:
  1. Every `match` arm and every `fail` in `service.blood` and the domain files has a test that reaches it. List them in the report.
  2. `blood lint` has 0 findings. `conditional_assert` finds a test that can pass without checking anything, and `unwired_export` finds code that only tests call.
  3. The mutation check below on every rule you changed.
* Look for a coverage flag in `blood test --help` after every Blood update.

## Mutation
* No mutation tool reads Blood. For each rule you changed, break the line (`<=` to `<`, a flipped sign, a removed `fail`), run `blood test`, see a test fail, then restore the line.
* For a property, keep a planted bug in the suite and assert that `verify.check` finds it, as in sample 7.

## Cyclomatic complexity
* Tool: `blood map --hotspots`, part of Blood. arborist does not read Blood.
* A `layer` is counted as one item with all its functions added up. When a layer goes over 15, move its rules into free functions.
* The output includes `std` and packages, so the script keeps only files of the app.

test-complexity.sh:
```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
mkdir -p bin
blood map --hotspots --limit 1000000 --json . > bin/complexity.json
jq -r '.hotspots[] | select(.metric == "cc") | .defs[]
  | select(.file | test("^(std/|/|\\.blood/)") | not) | "\(.cc) \(.name) \(.file)"' bin/complexity.json > bin/own.txt
[ -s bin/own.txt ] || { echo "ERROR: no functions measured" >&2; exit 1; }
echo "top 10 functions by cyclomatic complexity:"
sed -n '1,10p' bin/own.txt
awk '$1 > 15' bin/own.txt > bin/over.txt
[ ! -s bin/over.txt ] || { cat bin/over.txt; echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }
echo "complexity gate passed: no function over 15"
```

## Idiomatic tests in Blood
* Swap a dependency with `provide`. A fake is another `layer` of your own `service`. No mock library exists or is needed.
* Assert the exact failure: `assert (try checked(draft)) is .Err(.BlankItem)`.
* Use `?` for setup steps. A failure there fails the test and prints the error.
* `@derive(Eq, Show)` on domain types, so `assert a == b` compares the whole value and prints both sides.
* `provide { std.sys.Clock.Fixed }` for time. `std.tasks.Tasks.Deterministic` for `sleep`, `race` and timeouts, in virtual time.
* A failed property prints a `--replay` token. Add the shrunk input as a normal test before fixing the bug.
* `blood test` caches results and shows `cached=N`. Set `BLOOD_NO_VERDICT_CACHE=1` for a full run in CI.
* `blood test` exits with 2 when no test matches, so an empty run fails the build. Read `picked`, `skipped` and `refused` in the last line: a refused test did not run.
* Do not gate on `--asan`. On macOS 27 with Blood 0.0.26 every test timed out under it.

## Do not test in Blood
* `Vec`, `Map`, `Option`, `str` and `std.num`. Test your function that uses them.
* `@derive(Eq, Show, std.Json, sql.Row)` output. Test a rule you wrote on top of it.
* That `@derive(http.Api)` routes a path. Test the status and the body your error enum and service produce.
* That `race` cancels the slower task. Test which answer your code returns.
* What the compiler proves: an exhaustive `match`, ownership, a missing `needs`.
* That `sql.migrate` records a version. Test that your query works on the migrated schema.

## Bad vs Good

### 1. Assert the exact failure
Bad
```blood
test "bad order" {
    assert (try checked(draft("   ", 100))).is_err()
}
```
Good
```blood
test "a blank item is refused" {
    assert (try checked(draft("   ", 100))) is .Err(.BlankItem)
}
```

### 2. Test the edges of a rule
Bad
```blood
test "discount" {
    assert discounted(10000, 25) > 0
}
```
Good
```blood
test "a discount takes the percent off and keeps the edges" {
    assert discounted(10000, 25) == 7500
    assert discounted(10000, 0) == 10000
    assert discounted(10000, 100) == 0
}
```

### 3. A fake is a layer
Bad
```blood
test "missing order" {
    provide { std.sys.Host, std.Log.Null, sql.sqlite.Open("data/shop.db", .{}), OrderRepository.Sqlite, OrderService.Live } {
        assert (try OrderService.get(999999)) is .Err(.Missing)
    }
}
```
Good
```blood
pub layer OrderRepository.Empty: OrderRepository {
    fn find(id: i64) -> Option<Order> fails { sql.Error } { .None }
    fn insert(draft: Order.Draft) -> Order fails { sql.Error } { fail sql.Error.Busy }
}

test "an order that does not exist is Missing" {
    provide { std.Log.Null, OrderRepository.Empty, OrderService.Live } {
        assert (try OrderService.get(7)) is .Err(.Missing)
    }
}

test "a busy database is reported as Storage" {
    provide { std.Log.Null, OrderRepository.Empty, OrderService.Live } {
        assert (try OrderService.place(Order.Draft { item: "milk", cents: 100 })) is .Err(.Storage)
    }
}
```
The bad test opens the real database file and depends on what is in it.

### 4. The whole API without a socket
Bad
```blood
test "find" {
    provide { sql.Recorder(.Sqlite), OrderRepository.Sqlite } {
        let _ = OrderRepository.find(1) ?? .None
    }
}
```
Good
```blood
@tag("integration")
test "a placed order can be read back" {
    provide { std.sys.Host, std.Log.Null, sql.sqlite.Memory, OrderRepository.Sqlite, OrderApi.Live, OrderApi.Http.App, http.Call.Loopback } {
        migrate()?
        let api = OrderApi.Http.Client { base: "http://local" }
        let placed = api.place(Order.Draft { item: " milk ", cents: 250 }, "c-1")?
        assert placed == Order { id: 1, item: "milk", cents: 250 }
        assert api.get(1)? == placed
        assert http.call(.Get, "/orders/7").status == 404
    }
}
```
The good test runs the real SQL, the rules, the JSON and the status codes.

### 5. A partner that is down
Bad
```blood
test "rates work" {
    provide { http.Client.Host, Rates.Http("https://api.partner.com") } {
        assert Rates.rate("EUR")?.per_mille > 0
    }
}
```
Good
```blood
@tag("chaos")
test "a partner that answers 503 is Unavailable" {
    provide { http.Client.Stub(.empty()), Rates.Http("https://rates.local") } {
        http.ClientStubCtrl.on_get("/rates/EUR", 503, "down")
        assert (try Rates.rate("EUR")) is .Err(.Unavailable)
    }
}
```

### 6. A property that holds for every input
Bad
```blood
test "discount is fine" {
    for off in 0..=100 { assert discounted(1000, Percent(off)) == 1000 - 1000 * off / 100 }
}
```
Good
```blood
test "a discount never raises the price" {
    verify.property(.{ name: "discount", seed: 1, trials: 500 }) { mut random =>
        let cents = random.pick(1_000_000_001)
        discounted(cents, Percent(random.pick(101))) <= cents
    }
}
```
The bad test copies the formula, so a wrong formula passes in both places.

### 7. Prove the property can fail
Bad
```blood
test "the property is good" {
    assert true
}
```
Good
```blood
fn rounds_up(cents: u64, off: u64) -> u64 { cents + cents * off / 100 }

test "the property catches a discount that adds" {
    let found = verify.check(.{ name: "planted", seed: 1, trials: 200 }) { mut random =>
        let cents = random.pick(1000)
        rounds_up(cents, random.pick(101)) <= cents
    }
    assert found is .Violated { .. }
}
```

### 8. A fuzz test that always checks something
Bad
```blood
test "random bytes" (seed: u64, mut random: std.Tape) {
    if (try Order.Draft.from_line(random.bytes(32))) is .Ok(draft) {
        assert draft.cents > 0
    }
}
```
Good
```blood
fn refused_or_valid(raw: [u8]) -> bool {
    match try Order.Draft.from_line(raw) {
        .Ok(draft) => !draft.item.is_empty() && draft.cents > 0
        .Err(_) => true
    }
}

test "any bytes are refused or give a valid order" (seed: u64, mut random: std.Tape) {
    assert refused_or_valid(random.bytes(32))
}
```
`blood lint` reports the bad one as `conditional_assert`. Run the good one with `blood test --fuzz 60s line_tests.blood`.

### 9. A disk that fails in the middle
Bad
```blood
test "save works" {
    provide { std.sys.MemFs } { save_receipt("/receipt.txt", "first")? }
}
```
Good
```blood
@tag("chaos")
test "a failed save keeps the previous receipt" {
    provide { std.sim.SimDisk, std.sys.SimFs } {
        save_receipt("/receipt.txt", "first")?
        std.sim.Disk.faults(.{ eio_at: 2, space: 0 })
        assert (try save_receipt("/receipt.txt", "second")) is .Err(_)
        assert std.sys.Fs.read_text("/receipt.txt")? == "first"
    }
}
```

### 10. Virtual time, never a real wait
Bad
```blood
test "timeout" {
    provide { std.sys.Host, std.tasks.PoolTasks } {
        std.tasks.sleep(std.time.millis(2000))?
    }
}
```
Good
```blood
@tag("vm")
test "the faster replica answers first" {
    provide { std.tasks.Tasks.Deterministic } {
        let source = race {
            { std.tasks.sleep(std.time.millis(40))?; "primary" },
            { std.tasks.sleep(std.time.millis(10))?; "replica" },
        }
        assert source == "replica"
    }
}
```
Use this shape for your own fallback or timeout code, in place of the two literal tasks.

### 11. Snapshot as a literal
Bad
```blood
test "receipt" {
    assert quote(order, 25).contains("7")
}
```
Good
```blood
test "a receipt shows the discounted total" {
    let order = Order { id: 7, item: "milk", cents: 1000 }
    assert quote(order, 25) == "order 7\nitem milk\ntotal 750\n"
}
```
