# python tests

## Stack
* uv to install and run every tool, ty for types in tests too
* pytest 9.x
* Hypothesis 6.x for property-based tests
* syrupy 7.x for snapshot tests
* testcontainers-python 4.x for Postgres
* Atheris 3.x for fuzz tests
* mutmut 3.x for mutation tests
* coverage.py 7.x through pytest-cov 7.x
* ruff C901 for cyclomatic complexity
* Schemathesis 4.x, k6 1.x, Toxiproxy 2.x and Playwright 1.x from the shared tools

## Layout
* Unit tests: `tests/unit/test_<module>.py`. Integration tests: `tests/integration/test_<module>.py`.
* Fixtures in `tests/conftest.py`, the Postgres fixtures in `tests/integration/conftest.py` so unit runs never start a container.
* Fakes and builders: `tests/fakes.py` and `tests/builders.py`, plain functions and classes, imported by the tests.
* Snapshots: syrupy writes `__snapshots__/<test file>.ambr` next to the test file. Commit them.
* Hypothesis keeps found failures in `.hypothesis/`, which is not committed. Copy each failing input into its own unit test so it runs on every build.
* Fuzz targets: `fuzz/fuzz_<target>.py`.
* `e2e/`, `contract/`, `stress/` and `chaos/` at the root of the app.
* Test names are snake case sentences: `test_refund_after_thirty_days_is_refused_so_the_policy_holds`.

## Test types
| Type | Tool | Lives in | Command |
|---|---|---|---|
| unit | pytest 9.x | `tests/unit/` | `uv run pytest tests/unit` |
| integration | pytest with testcontainers-python | `tests/integration/` | `uv run pytest tests/integration` |
| e2e | Playwright 1.x (shared) against the running app | `e2e/` | `bunx playwright test e2e` |
| contract | Schemathesis 4.x in podman against `openapi.yml`, Pact only when other teams consume the API | `contract/` | `./test-contract.sh` |
| property-based | Hypothesis 6.x | `tests/unit/` | `uv run pytest tests/unit` |
| snapshot | syrupy 7.x | `tests/unit/__snapshots__/` | `uv run pytest tests/unit`, rewrite with `uv run pytest --snapshot-update` |
| css | not run by Python. Playwright `toHaveScreenshot` from the frontend stack | `e2e/visual/` | `bunx playwright test e2e/visual` |
| fuzz | Atheris 3.x on Python 3.14 | `fuzz/` | `uv run --python 3.14 --with atheris python fuzz/fuzz_parse_order.py -max_total_time=60` |
| stress | k6 1.x (shared) | `stress/` | `k6 run stress/orders.ts` |
| chaos | Toxiproxy 2.x locally, Chaos Mesh 2.x on Kubernetes (shared) | `chaos/` | `./test-chaos.sh` |
| mutation | mutmut 3.x | `[tool.mutmut]` in `pyproject.toml` | `uv run mutmut run`, then `uv run mutmut results` |

* pytest exits with code 5 when it collects no tests, so an empty run fails the script on its own. Keep `set -e` in every script and never add `|| true`.
* Atheris has no wheel for Python 3.15, so only the fuzz run uses `--python 3.14`. The wheels are Linux only on some releases: run it in Linux CI or in podman when the Mac has no wheel.
* mutmut 3 has no score gate. `uv run mutmut results` lists the surviving mutants. Kill each one with a test or say why it cannot be killed. Check the flags with `uv run mutmut --help`.

pytest, mutation and type config in `pyproject.toml`. pytest 9 reads the native `[tool.pytest]` table:
```toml
[tool.pytest]
testpaths = ["tests"]
addopts = ["-ra", "--strict-markers", "--import-mode=importlib"]
xfail_strict = true

[tool.mutmut]
source_paths = ["src/"]
pytest_add_cli_args_test_selection = ["tests/unit"]
```

## Coverage
* coverage.py 7.x with `branch = true` measures lines and branches. pytest-cov runs it inside pytest.
* `--cov-fail-under` checks one combined number, so the script reads both numbers from `coverage json` and gates each one.
* Leave out `__main__.py` and other bootstrap in `omit`, with the reason in the commit message.

```toml
[tool.coverage.run]
branch = true
source = ["src/shop"]
omit = ["src/shop/__main__.py"]
```

test-coverage.sh:
```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
uv run pytest tests --cov --cov-branch --cov-report= -q
uv run coverage json -q -o coverage.json
read -r lc lt bc bt < <(jq -r '.totals | "\(.covered_lines) \(.num_statements) \(.covered_branches) \(.num_branches)"' coverage.json)
lp="$(awk -v c="$lc" -v t="$lt" 'BEGIN { printf "%.1f", t ? 100 * c / t : 0 }')"
bp="$(awk -v c="$bc" -v t="$bt" 'BEGIN { printf "%.1f", t ? 100 * c / t : 0 }')"
echo "lines: $lc of $lt covered, $lp%"
echo "branches: $bc of $bt covered, $bp%"
awk -v p="$lp" 'BEGIN { exit !(p >= 80) }' || { echo "ERROR: line coverage $lp% is under 80%" >&2; exit 1; }
awk -v p="$bp" 'BEGIN { exit !(p >= 70) }' || { echo "ERROR: branch coverage $bp% is under 70%" >&2; exit 1; }
```

## Cyclomatic complexity
* Tool: ruff rule `C901` (McCabe). The gate is `max-complexity = 15`, checked over `src` and `tests`.
* For the top 10, the script runs C901 once more with the limit at 0 so ruff reports every function, then sorts by the number in the message.

```toml
[tool.ruff.lint]
extend-select = ["C901"]

[tool.ruff.lint.mccabe]
max-complexity = 15
```

test-complexity.sh:
```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
echo "top 10 functions by cyclomatic complexity:"
uv run ruff check src tests --select C901 --config 'lint.mccabe.max-complexity = 0' --output-format json --exit-zero \
  | jq -r '[.[] | {c: (.message | capture("\\((?<n>[0-9]+) >").n | tonumber), at: "\(.filename):\(.location.row) \(.message)"}]
    | sort_by(-.c) | .[:10][] | "\(.c) \(.at)"'
uv run ruff check src tests --select C901 || { echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }
echo "complexity gate passed: no function over 15"
```

## Idiomatic tests in python
* Plain functions and plain `assert`. pytest rewrites `assert` to show both values. No `unittest.TestCase` classes.
* Type every test and fixture: `def test_x(db: Connection) -> None`. `uv run ty check src tests` runs on every build.
* Errors: `with pytest.raises(ZeroQuantity) as error:` with the exact class, then assert the fields of `error.value`. Use `match=` only for a message the user reads.
* Money is `Decimal` and compared exactly. `pytest.approx` is for measured floats, never for money.
* Ports are `typing.Protocol` classes. A fake is a small class with the same methods, no `unittest.mock`, no `mocker.patch` on modules you do not own.
* Time: inject a `Clock` protocol or a `Callable[[], datetime]`. No `datetime.now()` below the entry point, no freezegun.
* Fixtures for setup with a lifetime: `scope="session"` for the Postgres container, function scope for the connection, rolled back after each test.
* `@pytest.mark.parametrize` with `ids=` that name each case as a rule.
* Hypothesis: `@given` with strategies from `hypothesis.strategies`, and a plain unit test for every input that once failed. Do not mix `@given` with function scoped fixtures, Hypothesis reuses them across generated inputs.
* syrupy: `assert result == snapshot`, with `exclude=props("id")` for generated values. Review `.ambr` diffs like code.
* Async code: `asyncio.run` inside a sync test, or the async framework's own test client. Do not add a plugin for one test.

## Do not test in python
* `dict`, `list`, `set` ordering and methods, `str` methods, `json.dumps` and `json.loads` on plain data, `pathlib`, `datetime` arithmetic. Test your function that uses them, with your edge inputs.
* `@dataclass` generated `__init__`, `__eq__`, `__repr__`, and that `frozen=True` raises `FrozenInstanceError`. Test the methods with logic on that class.
* `enum.Enum` members and `StrEnum` values. Test the `match` that branches on them.
* `typing.Protocol` and type hints. `ty check` proves them.
* psycopg: that a connection opens, that `fetchone` returns a tuple, that the pool hands out connections. Test your SQL against real Postgres.
* `logging` setup and `contextvars`. Test the correlation id only where it is a contract, like the outbound header.
* Granian serving a request and ASGI plumbing. Test your handler through a real HTTP call and assert the status and body.

## Bad vs Good

### 1. Name the rule and the reason
Bad
```python
def test_fee() -> None:
    assert shipping_fee(Decimal("100.00")) == Decimal("0.00")
```
Good
```python
def test_orders_of_one_hundred_dollars_ship_free_so_the_banner_promise_holds() -> None:
    assert shipping_fee(Decimal("100.00")) == Decimal("0.00")
```

### 2. Hand written fake for a port you own
Bad
```python
def test_place() -> None:
    repo = MagicMock()
    OrderService(repo).place(an_order())
    repo.save.assert_called_once()
```
Good
```python
class InMemoryOrders:
    def __init__(self) -> None:
        self.saved: list[Order] = []

    def save(self, order: Order) -> None:
        self.saved.append(order)


def test_placed_order_is_stored_as_pending_so_the_warehouse_can_pick_it() -> None:
    orders = InMemoryOrders()

    OrderService(orders).place(an_order())

    assert [o.status for o in orders.saved] == [Status.PENDING]
```

### 3. Real Postgres in a container
Bad
```python
@pytest.fixture
def db() -> Iterator[Connection]:
    with psycopg.connect("postgresql://app:app@localhost:5432/app") as conn:
        yield conn
```
Good
```python
@pytest.fixture(scope="session")
def database_url() -> Iterator[str]:
    with PostgresContainer("postgres:18", driver=None) as pg:
        migrate(pg.get_connection_url())
        yield pg.get_connection_url()


@pytest.fixture
def db(database_url: str) -> Iterator[Connection]:
    with psycopg.connect(database_url) as conn:
        yield conn
        conn.rollback()


def test_overdue_skips_paid_invoices_so_paid_customers_get_no_reminder(db: Connection) -> None:
    invoices = PgInvoices(db)
    invoices.add(an_invoice(id="paid", due=date(2026, 1, 1), paid=True))
    invoices.add(an_invoice(id="late", due=date(2026, 1, 1)))

    overdue = invoices.overdue(today=date(2026, 2, 1))

    assert [i.id for i in overdue] == ["late"]
```

### 4. Inject the clock
Bad
```python
def test_trial() -> None:
    account = Account.start_trial()
    assert account.trial_active()
```
Good
```python
def test_trial_ends_after_fourteen_days_so_free_users_start_paying() -> None:
    started = datetime(2026, 3, 1, 9, 0, tzinfo=UTC)
    account = Account.start_trial(started)

    assert not account.trial_active(started + timedelta(days=14))
```

### 5. Assert the exact error
Bad
```python
def test_bad_quantity() -> None:
    with pytest.raises(Exception):
        Order.create(sku="sku-1", qty=0)
```
Good
```python
def test_zero_quantity_is_rejected_with_its_own_error_so_the_api_answers_400_with_the_reason() -> None:
    with pytest.raises(ZeroQuantity) as error:
        Order.create(sku="sku-1", qty=0)

    assert error.value.sku == "sku-1"
```

### 6. Property-based invariant with Hypothesis
Bad
```python
def test_split() -> None:
    assert split_bill(100, 3) == [34, 33, 33]
```
Good
```python
@given(total=st.integers(min_value=0, max_value=10_000_000), people=st.integers(min_value=1, max_value=50))
def test_split_bill_never_loses_a_cent_so_the_shares_always_add_up(total: int, people: int) -> None:
    shares = split_bill(total, people)

    assert (len(shares), sum(shares)) == (people, total)
```

### 7. Snapshot with stable output
Bad
```python
def test_report(snapshot: SnapshotAssertion) -> None:
    assert monthly_report(march_sales()) == snapshot
```
Good
```python
def test_monthly_report_keeps_its_shape_so_the_finance_export_does_not_break(snapshot: SnapshotAssertion) -> None:
    report = monthly_report(march_sales(), generated_at=datetime(2026, 4, 1, tzinfo=UTC))

    assert report == snapshot(exclude=props("id"))
```
The bad one stores the wall clock time and a random report id, so the snapshot changes on every run and gets approved blindly.

### 8. Fuzz target that only fails on real bugs
Bad
```python
def test_one_input(data: bytes) -> None:
    try:
        parse_order(data)
    except Exception:
        pass
```
Good
```python
import sys

import atheris

with atheris.instrument_imports():
    from shop.orders import OrderError, encode_order, parse_order


def parsed_orders_survive_a_round_trip(data: bytes) -> None:
    try:
        order = parse_order(data)
    except OrderError:
        return
    assert parse_order(encode_order(order)) == order


atheris.Setup(sys.argv, parsed_orders_survive_a_round_trip)
atheris.Fuzz()
```
The bad target swallows every crash, so the fuzzer can never find one. The good one accepts only the parser's own error and checks the round trip.

### 9. Do not test the driver, test your SQL
Bad
```python
def test_connection(db: Connection) -> None:
    assert db.execute("select 1").fetchone() == (1,)
```
Good
```python
def test_saving_the_same_order_twice_keeps_one_row_so_a_retried_request_never_double_books(db: Connection) -> None:
    orders = PgOrders(db)
    orders.save(an_order(id="o-1"))

    orders.save(an_order(id="o-1"))

    assert orders.count() == 1
```

### 10. Do not test the standard library
Bad
```python
def test_money_is_frozen() -> None:
    money = Money(Decimal("10.00"), "USD")
    with pytest.raises(FrozenInstanceError):
        money.amount = Decimal("5.00")
```
Good
```python
def test_adding_two_currencies_fails_so_dollars_are_never_summed_with_euros() -> None:
    with pytest.raises(CurrencyMismatch):
        Money(Decimal("10.00"), "USD") + Money(Decimal("5.00"), "EUR")
```

### 11. Wait for the event, not for the clock
Bad
```python
def test_worker_publishes() -> None:
    threading.Thread(target=worker.run, daemon=True).start()
    jobs.put(a_job())
    time.sleep(2)
    assert len(bus.events) == 1
```
Good
```python
def test_worker_publishes_one_event_per_job_so_downstream_sees_every_order() -> None:
    events: queue.Queue[Event] = queue.Queue()
    jobs: queue.Queue[Job] = queue.Queue()
    threading.Thread(target=Worker(jobs, events.put).run, daemon=True).start()

    jobs.put(a_job(id="j-1"))

    assert events.get(timeout=5).job_id == "j-1"
```
`get(timeout=5)` returns as soon as the event arrives and fails with `queue.Empty` after 5 seconds.

### 12. Test data builder
Bad
```python
order = Order(
    id="o-1", customer_id="c-1", items=(Item("a", 1, Decimal("10.00")),),
    country="US", coupon=None, status=Status.NEW, created_at=datetime(2026, 1, 1, tzinfo=UTC),
)
```
Good
```python
BASE_ORDER = Order(
    id="o-1", customer_id="c-1", items=(Item("a", 1, Decimal("10.00")),),
    country="US", coupon=None, status=Status.NEW, created_at=datetime(2026, 1, 1, tzinfo=UTC),
)


def an_order(**changes: Any) -> Order:
    return replace(BASE_ORDER, **changes)


def test_brazilian_orders_pay_sixty_percent_import_tax_so_customs_releases_the_parcel() -> None:
    assert import_tax(an_order(country="BR")) == Decimal("6.00")
```

### 13. Floats and approx for money
Bad
```python
def test_total() -> None:
    assert cart_total([0.10, 0.20]) == pytest.approx(0.30)
```
Good
```python
def test_cart_total_is_exact_to_the_cent_so_the_charge_matches_the_receipt() -> None:
    assert cart_total([Decimal("0.10"), Decimal("0.20")]) == Decimal("0.30")
```
`approx` hides the rounding bug a float total has. Money is `Decimal` in the code and in the test.
