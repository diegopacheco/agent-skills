# unit tests

## What it is
A unit test calls one public function, class or component with an input and checks the exact output. It runs in memory: no database, no network, no file system, no container. Ports the code owns (`Clock`, `OrderRepository`, `PaymentGateway`) are replaced with hand written fakes.

A unit test answers one question: does this rule give the right answer for this input?

## When to write it
| Layer | Use | What to test |
|---|---|---|
| `frontend` | core | formatters, validators, reducers, hooks with logic, view models, a component that branches on state (empty, loading, error, full) |
| `backend` | core | domain rules, pricing, money rounding, state machines, mappers with logic, error mapping from domain error to status code |
| `devops` | yes | bash functions with bats-core, a tofu module with `tofu test` and `command = plan`, every conftest policy rule with one passing and one failing input |
| `data` | core | transform functions of a pipeline, parsers of a row or an event, deduplication and late event rules, all on in memory rows |

## When not to write it
* The code only calls the database or an HTTP server. That is an integration test.
* The code has no logic: getters, setters, records, data classes, DTOs, constants, enums, generated code.
* The test would check the language or the framework: `List.add`, `JSON.parse`, a React prop shows up, Spring injects a bean.
* The only way to test it is to mock what you do not own (`HttpClient`, `fetch`, `requests`, the ORM). Put a port in front of it first, or write an integration test.
* A page that only composes components. An e2e test covers it.

## Rules
* Call the public API. Never reach into private fields or private methods.
* One behaviour per test. The name says the rule and why it matters.
* Arrange, act, assert, in three blocks. No `if` or loops in the body, except table driven tests.
* Assert the exact value: the exact amount, the exact error type, the exact message.
* Inject the clock, the ID generator and the random seed. A unit test never reads the wall clock.
* Write the expected value as a literal. Never recompute it with the production formula.
* Test the edges: empty, one, many, the limit, the limit plus one, missing, negative, unicode, time zones, money rounding.
* Fakes are small in memory classes with real behaviour. Count calls only when the call is the behaviour (one charge, one email).
* Each test builds its own data with a builder or factory. No shared mutable state between tests.
* Fast: each test under 100ms, the whole unit suite under 10 seconds.
* Unit tests live next to the code or in the stack unit folder and run with `test-unit.sh`. The script prints how many tests ran and fails at 0.

## Tools per stack
| Stack | Tool | Command |
|---|---|---|
| `java` | JUnit 6.1.x with AssertJ 3.x | `mvn test` |
| `kotlin` | Kotest 6.1.x runner and assertions | `./gradlew test` |
| `scala` | ScalaTest 3.2.20 | `sbt test` |
| `ts` | Vitest 4.x, Testing Library React 16.x with happy-dom | `bunx vitest run` |
| `nodejs` | `node:test` and `node:assert` | `node --test` |
| `rust` | `#[test]` with cargo-nextest | `cargo nextest run --lib` |
| `go` | `testing` with table tests, no assert library | `go test ./...` |
| `python` | pytest 9.x run through uv | `uv run pytest tests/unit` |
| `c` | CTest with plain test executables | `ctest --preset release -L unit` |
| `cpp` | GoogleTest 1.17.x through CTest | `ctest --preset release -L unit` |
| `swift` | Swift Testing (`import Testing`) | `swift test` |
| `blood` | `blood test` | `blood test --skip-tag integration --skip-tag chaos` |

Devops units use bats-core 1.x (`bats test/unit`) for bash and `tofu test` for OpenTofu modules.

## Bad vs Good

### Name the rule and test the edge
Bad
```kotlin
class ShippingTest : FunSpec({
    test("shipping") {
        shipping(Money("50.00")) shouldBe Money("9.90")
    }
})
```
Good
```kotlin
class ShippingTest : FunSpec({
    context("orders from 100 dollars ship free so the banner promise is exact") {
        withData(
            nameFn = { (total, _) -> "total $total" },
            Money("0.00") to Money("0.00"),
            Money("99.99") to Money("9.90"),
            Money("100.00") to Money("0.00"),
        ) { (total, expected) ->
            shipping(total) shouldBe expected
        }
    }
})
```

### Inject the clock
Bad
```python
def test_trial() -> None:
    account = start_trial(user_id="u1")
    assert account.trial_ends > datetime.now()
```
Good
```python
def test_trial_lasts_fourteen_days_so_billing_starts_on_the_promised_date() -> None:
    clock = FixedClock(datetime(2026, 3, 1, 9, 0, tzinfo=UTC))

    account = start_trial(user_id="u1", clock=clock)

    assert account.trial_ends == datetime(2026, 3, 15, 9, 0, tzinfo=UTC)
```

### Assert the exact error, not only that it failed
Bad
```go
func TestTransfer(t *testing.T) {
	_, err := Transfer(Account{Balance: 100}, 500)
	if err == nil {
		t.Fatal("expected error")
	}
}
```
Good
```go
func TestTransferAboveTheBalanceIsRefusedSoAccountsNeverGoNegative(t *testing.T) {
	_, err := Transfer(Account{Balance: 100}, 500)

	var insufficient *InsufficientFundsError
	if !errors.As(err, &insufficient) || insufficient.Missing != 400 {
		t.Fatalf("err = %v, want InsufficientFundsError missing 400", err)
	}
}
```

### Plain test executable in C
Bad
```c
int main(void) {
    Money total = {0};
    cart_total(nullptr, 0, &total);
    printf("total %lld\n", (long long)total.cents);
    return 0;
}
```
Good
```c
static int empty_cart_totals_zero_so_checkout_never_charges_an_empty_cart(void) {
    Money total = {.cents = -1};
    CartStatus status = cart_total(nullptr, 0, &total);
    return status == CART_OK && total.cents == 0 ? 0 : 1;
}

static int line_above_the_quantity_limit_is_rejected_so_stock_cannot_go_negative(void) {
    const Item items[] = {{.sku = "pen", .qty = 1001, .price_cents = 100}};
    Money total = {0};
    return cart_total(items, 1, &total) == CART_QTY_LIMIT ? 0 : 1;
}

int main(void) {
    int failed = empty_cart_totals_zero_so_checkout_never_charges_an_empty_cart()
               + line_above_the_quantity_limit_is_rejected_so_stock_cannot_go_negative();
    fprintf(stderr, "ran 2 tests, %d failed\n", failed);
    return failed == 0 ? EXIT_SUCCESS : EXIT_FAILURE;
}
```

### Unit test a bash function with bats
Bad
```bash
@test "version" {
  run ./release.sh
  [ "$status" -eq 0 ]
}
```
Good
```bash
setup() {
  source "${BATS_TEST_DIRNAME}/../../scripts/lib/version.sh"
}

@test "patch bump keeps major and minor so a fix release never breaks clients" {
  run next_version "2.7.3" "patch"
  [ "$status" -eq 0 ]
  [ "$output" = "2.7.4" ]
}

@test "unknown bump kind fails so a typo never publishes a wrong version" {
  run next_version "2.7.3" "huge"
  [ "$status" -eq 2 ]
  [ "$output" = "ERROR: bump kind must be major, minor or patch" ]
}
```

### Test a component by what the user sees
Bad
```tsx
test("CartBadge", () => {
  const { container } = render(<CartBadge count={3} />);
  expect(container.querySelector(".badge")?.className).toContain("badge--active");
});
```
Good
```tsx
test("badge caps the count at 99 plus so a big cart never breaks the header", () => {
  render(<CartBadge count={250} />);
  expect(screen.getByRole("status", { name: "Items in cart" })).toHaveTextContent("99+");
});
```
