# rust tests

## Stack
* cargo-nextest 0.9.x as the test runner (Rust 1.100.1, edition 2024)
* proptest 1.x for property-based tests
* insta 1.x for snapshot tests
* testcontainers 0.28.x with testcontainers-modules 0.15.x for Postgres
* cargo-fuzz 0.13.x with libfuzzer-sys 0.4.x
* cargo-mutants 27.x for mutation tests
* cargo-llvm-cov 0.9.x for line and branch coverage
* arborist-cli 0.2.x for cyclomatic complexity
* Schemathesis 4.x, k6 1.x, Toxiproxy 2.x and Playwright 1.x from the shared tools

## Layout
* Unit tests: a `#[cfg(test)] mod tests` at the bottom of the file they test. They can see private items, but they call the public API.
* Integration tests: `tests/<feature>.rs`, one binary per file. Shared helpers and builders in `tests/common/mod.rs`.
* Builders for unit tests: `src/test_support.rs` declared as `#[cfg(test)] mod test_support;` in `lib.rs`.
* Property tests: inside the unit test module. Commit the `proptest-regressions/` folder so a found failure runs on every build.
* Snapshots: insta writes them to `snapshots/` next to the test file. Commit them.
* Fuzz targets: `fuzz/fuzz_targets/<target>.rs`, its own crate made by `cargo fuzz init`.
* `e2e/`, `contract/`, `stress/` and `chaos/` at the root of the app.
* Test names are snake case sentences: the rule and why, `refund_after_thirty_days_is_refused_so_the_policy_holds`.

## Test types
| Type | Tool | Lives in | Command |
|---|---|---|---|
| unit | cargo-nextest | `#[cfg(test)] mod tests` in `src/` | `cargo nextest run --release --lib --no-tests=fail` |
| integration | cargo-nextest with testcontainers | `tests/*.rs` | `cargo nextest run --release -E 'kind(test)' --no-tests=fail` |
| e2e | Playwright 1.x (shared) against the running release binary | `e2e/` | `bunx playwright test e2e` |
| contract | Schemathesis 4.x in podman against `openapi.yml`, Pact only when other teams consume the API | `contract/` | `./test-contract.sh` |
| property-based | proptest 1.x | unit test modules | `cargo nextest run --release --lib` |
| snapshot | insta 1.x | `snapshots/` next to the test | `INSTA_UPDATE=no cargo nextest run --release`, review with `cargo insta review` |
| css | not run by Rust. Playwright `toHaveScreenshot` from the frontend stack | `e2e/visual/` | `bunx playwright test e2e/visual` |
| fuzz | cargo-fuzz 0.13.x on nightly | `fuzz/fuzz_targets/` | `cargo +nightly fuzz run parse_order -- -max_total_time=60` |
| stress | k6 1.x (shared) | `stress/` | `k6 run stress/orders.ts` |
| chaos | Toxiproxy 2.x locally, Chaos Mesh 2.x on Kubernetes (shared) | `chaos/` | `./test-chaos.sh` |
| mutation | cargo-mutants 27.x | `.cargo/mutants.toml` | `cargo mutants --test-tool=nextest` |

The contract script:
```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
podman run --rm --network host -v "$PWD/contract:/app:Z" docker.io/schemathesis/schemathesis:stable \
  run /app/openapi.yml --url "${BASE_URL:-http://localhost:8080}"
```

The mutation config, so every mutant runs through nextest:
```toml
test_tool = "nextest"
exclude_globs = ["src/main.rs"]
```

## Coverage
* cargo-llvm-cov measures lines and branches. Branch coverage needs nightly, so only the coverage run uses `+nightly`. The build and the app stay on stable.
* Install once: `rustup toolchain install nightly --component llvm-tools-preview` and `cargo install cargo-llvm-cov --locked`.
* cargo-llvm-cov has `--fail-under-lines` but no flag for branches, so the script reads both numbers from the JSON summary.
* cargo-llvm-cov has no config file. Exclusions go in the script with `--ignore-filename-regex`: `main.rs` is bootstrap.

test-coverage.sh:
```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
report=target/coverage.json
cargo +nightly llvm-cov nextest --release --branch --no-tests=fail \
  --ignore-filename-regex 'src/main\.rs$' \
  --json --summary-only --output-path "$report"
read -r lc lt lp bc bt bp < <(jq -r '.data[0].totals
  | "\(.lines.covered) \(.lines.count) \(.lines.percent) \(.branches.covered) \(.branches.count) \(.branches.percent)"' "$report")
echo "lines: $lc of $lt covered, $lp%"
echo "branches: $bc of $bt covered, $bp%"
awk -v p="$lp" 'BEGIN { exit !(p >= 80) }' || { echo "ERROR: line coverage $lp% is under 80%" >&2; exit 1; }
awk -v p="$bp" 'BEGIN { exit !(p >= 70) }' || { echo "ERROR: branch coverage $bp% is under 70%" >&2; exit 1; }
```

## Cyclomatic complexity
* Tool: arborist-cli 0.2.x, binary `arborist`. Install with `cargo install arborist-cli --locked`.
* Never use `--threshold`: it gates cognitive complexity. Clippy `cognitive_complexity` is also cognitive, not cyclomatic. Read `cyclomatic` from the JSON.
* Scan the whole crate with `--gitignore` so `src/`, `tests/` and `fuzz/` are in and `target/` is out. Test code has the same gate.

test-complexity.sh:
```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
mkdir -p target
arborist . --gitignore --format json > target/complexity.json
echo "top 10 functions by cyclomatic complexity:"
jq -r '[.[] | .path as $p | .functions[] | {c: .cyclomatic, at: "\($p):\(.start_line) \(.name)"}]
  | sort_by(-.c) | .[:10][] | "\(.c) \(.at)"' target/complexity.json
jq -r '.[] | .path as $p | .functions[] | select(.cyclomatic > 15) | "\($p):\(.start_line) \(.name) \(.cyclomatic)"' \
  target/complexity.json > target/over.txt
[ ! -s target/over.txt ] || { cat target/over.txt; echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }
echo "complexity gate passed: no function over 15"
```

## Idiomatic tests in rust
* Run tests in release like every other script: `cargo nextest run --release`. Release turns off `debug_assert!` and integer overflow checks, so money math uses `checked_add` and `checked_mul`, and the test asserts the error the overflow returns.
* `--no-tests=fail` on every nextest call, so a filter that matches nothing fails the build.
* Assert with `assert_eq!(actual, expected)` on the whole value. Derive `PartialEq` and `Debug` on errors so `assert_eq!(result, Err(OrderError::ZeroQuantity))` works.
* Use `assert!(matches!(err, Variant { .. } if ...))` only when the variant holds a value that has no `PartialEq`, like `std::io::Error`.
* Tests that need setup can return `Result<(), Box<dyn std::error::Error>>` and use `?`. Do not use it to hide the result under test: assert that one.
* Traits at every boundary. Services are generic over the trait, so a test passes a hand written fake. No mockall.
* Async tests use `#[tokio::test]`. Tests with timers use `#[tokio::test(start_paused = true)]`, which needs the `test-util` feature of tokio in `[dev-dependencies]`.
* The clock is a `Clock` trait. Production uses `SystemClock`, tests use `FixedClock`. No `Utc::now()` below `main`.
* proptest: one `proptest!` block per invariant, `prop_assert_eq!` inside it, strategies as ranges or `prop_compose!` for domain types.
* insta needs `features = ["json", "redactions"]` for `assert_json_snapshot!` with redactions. Set `INSTA_UPDATE=no` in scripts so a changed snapshot fails instead of writing a `.snap.new` file.
* One Postgres container per test binary, shared through `tokio::sync::OnceCell`. Each test inserts its own rows with unique ids.
* nextest runs every test in its own process. A `static` set up in one test is not there in the next one, so each test builds what it needs.

## Do not test in rust
* `Vec`, `HashMap`, `Option`, `Result`, iterator adapters and `str` methods. Test your function that uses them with your input.
* `#[derive(PartialEq, Clone, Debug, Default)]` output. Test the logic that compares or copies domain values.
* serde derive round trips of plain structs. Test your serde config instead: `rename_all`, a custom `deserialize_with`, money as a string, with a golden JSON.
* `From` impls that only wrap an error, and `Display` strings nobody reads. Test the HTTP status or exit code the error maps to.
* Tokio: that `spawn` runs a task, that `select!` picks a branch, that a channel delivers. Test your worker through its inputs and outputs.
* sqlx: that `FromRow` maps a column or that the pool connects. Test your query against real Postgres.
* The HTTP framework (axum, actix): that a route matches or that an extractor rejects bad JSON. Test your handler through a real HTTP call and assert the status and body.
* What the compiler already proves: that a `match` is exhaustive, that a newtype keeps its type. Spend the test on the rule.

## Bad vs Good

### 1. Name the rule and the reason
Bad
```rust
#[test]
fn test_fee() {
    assert_eq!(shipping_fee(Cents(10_000)), Cents(0));
}
```
Good
```rust
#[test]
fn orders_of_one_hundred_dollars_ship_free_so_the_banner_promise_holds() {
    assert_eq!(shipping_fee(Cents(10_000)), Cents(0));
}
```

### 2. Hand written fake for a port you own
Bad
```rust
#[tokio::test]
async fn place() {
    let mut repo = MockOrderRepository::new();
    repo.expect_save().times(1).returning(|_| Ok(()));
    OrderService::new(repo).place(an_order().build()).await.unwrap();
}
```
Good
```rust
#[derive(Default)]
struct InMemoryOrders {
    saved: std::sync::Mutex<Vec<Order>>,
}

impl OrderRepository for InMemoryOrders {
    async fn save(&self, order: &Order) -> Result<(), RepoError> {
        self.saved.lock().unwrap().push(order.clone());
        Ok(())
    }
}

#[tokio::test]
async fn placed_order_is_stored_as_pending_so_the_warehouse_can_pick_it() {
    let service = OrderService::new(InMemoryOrders::default());

    service.place(an_order().build()).await.unwrap();

    let statuses: Vec<Status> = service.repo().saved.lock().unwrap().iter().map(|o| o.status).collect();
    assert_eq!(statuses, vec![Status::Pending]);
}
```

### 3. Real Postgres in a container
Bad
```rust
#[tokio::test]
async fn overdue() {
    let pool = PgPool::connect("postgres://app:app@localhost:5432/app").await.unwrap();
    let found = PgInvoices::new(pool).overdue(day(2026, 2, 1)).await.unwrap();
    assert!(!found.is_empty());
}
```
Good
```rust
use testcontainers_modules::postgres::Postgres;
use testcontainers_modules::testcontainers::{ImageExt, runners::AsyncRunner};

#[tokio::test]
async fn overdue_skips_paid_invoices_so_paid_customers_get_no_reminder() -> Result<(), Box<dyn std::error::Error>> {
    let node = Postgres::default().with_tag("18").start().await?;
    let port = node.get_host_port_ipv4(5432).await?;
    let pool = PgPool::connect(&format!("postgres://postgres:postgres@127.0.0.1:{port}/postgres")).await?;
    sqlx::migrate!().run(&pool).await?;
    let invoices = PgInvoices::new(pool);
    invoices.insert(&an_invoice("paid").due(day(2026, 1, 1)).paid().build()).await?;
    invoices.insert(&an_invoice("late").due(day(2026, 1, 1)).build()).await?;

    let overdue = invoices.overdue(day(2026, 2, 1)).await?;

    assert_eq!(overdue.iter().map(|i| i.id.as_str()).collect::<Vec<_>>(), vec!["late"]);
    Ok(())
}
```

### 4. Inject the clock
Bad
```rust
#[test]
fn trial() {
    let account = Account::start_trial();
    assert!(account.trial_active());
}
```
Good
```rust
struct FixedClock(DateTime<Utc>);

impl Clock for FixedClock {
    fn now(&self) -> DateTime<Utc> {
        self.0
    }
}

#[test]
fn trial_ends_after_fourteen_days_so_free_users_start_paying() {
    let started = Utc.with_ymd_and_hms(2026, 3, 1, 9, 0, 0).unwrap();
    let account = Account::start_trial(&FixedClock(started));

    assert!(!account.trial_active(&FixedClock(started + TimeDelta::days(14))));
}
```

### 5. Assert the exact error
Bad
```rust
#[test]
fn bad_quantity() {
    assert!(Order::new("sku-1", 0).is_err());
}
```
Good
```rust
#[test]
fn zero_quantity_is_rejected_with_its_own_error_so_the_api_answers_400_with_the_reason() {
    assert_eq!(Order::new("sku-1", 0), Err(OrderError::ZeroQuantity { sku: "sku-1".into() }));
}
```

### 6. Property-based invariant with proptest
Bad
```rust
#[test]
fn split() {
    assert_eq!(split_bill(Cents(100), 3), vec![Cents(34), Cents(33), Cents(33)]);
}
```
Good
```rust
proptest! {
    #[test]
    fn split_bill_never_loses_a_cent_so_the_shares_always_add_up(total in 0i64..10_000_000, people in 1usize..50) {
        let shares = split_bill(Cents(total), people);

        prop_assert_eq!(shares.len(), people);
        prop_assert_eq!(shares.iter().map(|c| c.0).sum::<i64>(), total);
    }
}
```

### 7. Snapshot with stable output
Bad
```rust
#[test]
fn report() {
    insta::assert_debug_snapshot!(monthly_report(&march_sales()));
}
```
Good
```rust
#[test]
fn monthly_report_keeps_its_json_shape_so_the_finance_export_does_not_break() {
    let report = monthly_report(&march_sales());

    insta::with_settings!({ sort_maps => true }, {
        insta::assert_json_snapshot!(report, { ".id" => "[id]" });
    });
}
```
The bad one snapshots `Debug` of a `HashMap`, whose order changes between runs, and a random report id.

### 8. Fuzz target that only fails on real bugs
Bad
```rust
#![no_main]
use libfuzzer_sys::fuzz_target;

fuzz_target!(|data: &[u8]| {
    let order = shop::parse_order(data).unwrap();
    assert!(order.qty > 0);
});
```
Good
```rust
#![no_main]
use libfuzzer_sys::fuzz_target;

fuzz_target!(|data: &[u8]| {
    if let Ok(order) = shop::parse_order(data) {
        assert_eq!(shop::parse_order(&shop::encode_order(&order)), Ok(order));
    }
});
```
The bad target panics on every invalid input, so libFuzzer reports noise. The good one accepts errors and fails only on a panic inside the parser or a round trip that changes the order.

### 9. Do not test serde, test your wire format
Bad
```rust
#[test]
fn serde_round_trip() {
    let item = Item { sku: "a".into(), qty: 1 };
    let json = serde_json::to_string(&item).unwrap();
    assert_eq!(serde_json::from_str::<Item>(&json).unwrap(), item);
}
```
Good
```rust
#[test]
fn order_json_uses_camel_case_and_string_money_so_the_mobile_app_can_read_it() {
    let order = an_order().with_total("19.90").build();

    let json = serde_json::to_value(OrderResponse::from(&order)).unwrap();

    assert_eq!(json["totalAmount"], serde_json::json!("19.90"));
}
```

### 10. Do not test the standard library
Bad
```rust
#[test]
fn vec_sorts() {
    let mut v = vec![3, 1, 2];
    v.sort();
    assert_eq!(v, vec![1, 2, 3]);
}
```
Good
```rust
#[test]
fn search_lists_cheapest_first_and_breaks_ties_by_name_so_results_never_jump_around() {
    let results = search(&[product("pen", 300), product("ink", 300), product("pad", 100)]);

    assert_eq!(results.iter().map(|p| p.name.as_str()).collect::<Vec<_>>(), vec!["pad", "ink", "pen"]);
}
```

### 11. Paused time instead of a real wait
Bad
```rust
#[tokio::test]
async fn retries() {
    let gateway = FlakyGateway::failing_times(2);
    tokio::spawn(charge_with_retry(gateway.clone(), payment()));
    tokio::time::sleep(Duration::from_secs(5)).await;
    assert_eq!(gateway.calls(), 3);
}
```
Good
```rust
#[tokio::test(start_paused = true)]
async fn charge_retries_twice_with_backoff_so_a_short_gateway_blip_does_not_lose_the_sale() {
    let gateway = FlakyGateway::failing_times(2);

    let receipt = charge_with_retry(&gateway, payment()).await;

    assert_eq!(receipt.map(|r| r.attempts), Ok(3));
}
```
With `start_paused` the runtime jumps over every backoff `sleep` when it is idle, so the test takes milliseconds and never races.

### 12. Test data builder
Bad
```rust
let order = Order {
    id: OrderId::new("o-1"),
    customer: CustomerId::new("c-1"),
    items: vec![Item::new("a", 1, Cents(1000))],
    country: "US".into(),
    coupon: None,
    status: Status::New,
    created_at: Utc.with_ymd_and_hms(2026, 1, 1, 0, 0, 0).unwrap(),
};
```
Good
```rust
pub struct OrderBuilder(Order);

pub fn an_order() -> OrderBuilder {
    OrderBuilder(Order {
        id: OrderId::new("o-1"),
        customer: CustomerId::new("c-1"),
        items: vec![Item::new("a", 1, Cents(1000))],
        country: "US".into(),
        coupon: None,
        status: Status::New,
        created_at: Utc.with_ymd_and_hms(2026, 1, 1, 0, 0, 0).unwrap(),
    })
}

impl OrderBuilder {
    pub fn with_country(mut self, country: &str) -> Self {
        self.0.country = country.into();
        self
    }

    pub fn build(self) -> Order {
        self.0
    }
}

#[test]
fn brazilian_orders_pay_sixty_percent_import_tax_so_customs_releases_the_parcel() {
    assert_eq!(import_tax(&an_order().with_country("BR").build()), Cents(600));
}
```

### 13. should_panic passes on any panic
Bad
```rust
#[test]
#[should_panic]
fn rejects_negative() {
    Money::parse("-5.00").unwrap();
}
```
Good
```rust
#[test]
fn negative_amounts_are_refused_so_a_refund_can_never_be_entered_as_a_charge() {
    assert_eq!(Money::parse("-5.00"), Err(MoneyError::Negative));
}
```
The bad test stays green when `parse` panics on an index out of bounds. Return a `Result` and assert the variant.
