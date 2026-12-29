# property-based tests

## What it is
A property-based test states a rule that must hold for every input, then lets a generator throw hundreds of random inputs at it. When one input breaks the rule, the tool shrinks it to the smallest input that still fails and prints the seed, so you can replay it.

You write the rule once. The tool finds the edge cases you did not think of: the empty list, the negative number, the unicode string, the cent that gets lost.

## When to write it
| Layer | Use | What to test |
|---|---|---|
| `frontend` | yes | form parsers and formatters (`parsePrice(formatPrice(x))` gives back `x`), client side validation, state reducers that must never reach an invalid state |
| `backend` | core | money math that must add up, round trips (encode then decode, serialize then parse), idempotent operations, sort and merge rules, state machines that only move along allowed transitions |
| `devops` | rare | a config generator or a version comparator with real logic. Not plain YAML or HCL |
| `data` | core | transforms that must keep the row count or the totals, dedup that must be idempotent, a migration of the data shape that must round trip, partition keys that must be stable |

## When not to write it
* The rule is a lookup table with five rows. A table driven unit test is clearer.
* You can only write the property by copying the production formula. Use fixed literal values in a unit test instead.
* The property is "it does not throw". That is a fuzz test, see [fuzz.md](fuzz.md).
* The code is a framework or a language feature. Do not prove that `sort` sorts or that `List.reverse` reverses twice.
* The test needs a database or the network per case. A property runs hundreds of cases, so keep it a pure function test and put the database in an integration test.

## Rules
* Pick a property from this list: round trip, invariant (totals add up, count is kept), idempotent (doing it twice is the same as once), ordering (output is sorted, stable), equivalence (fast version equals the simple version), and allowed transitions.
* Name the test after the rule and why, the same as a unit test: `splitting a bill never loses a cent so the shares always add up to the total`.
* Generate only valid inputs with a generator built for the domain (`Money`, `Order`, `Sku`). Filtering out most random values with `assume` or `filter` makes the run slow and weak.
* Fix the seed in CI or print it on every failure. A failure must replay with the same seed on any laptop.
* When a property finds a bug, copy the shrunk input into a plain unit test first, fix the bug, then keep both tests.
* Keep the default case count (100 to 1000). Raise it in a nightly run, not in every build.
* No clock, network or shared state inside a property. Each case must run in microseconds.
* Assert exact values in the property. `result != null` holds for almost every bug.
* Property tests live with the unit tests and run in `test-unit.sh`.

## Tools per stack
| Stack | Tool | Command |
|---|---|---|
| `java` | jqwik 1.10.x (`@Property`, `@ForAll`) on JUnit 6.1.x | `mvn test` |
| `kotlin` | Kotest 6.1.x property testing (`checkAll`, `Arb`) | `./gradlew test` |
| `scala` | ScalaTest 3.2.20 with scalatestplus-scalacheck and ScalaCheck 1.18.x (`forAll`) | `sbt test` |
| `ts` | fast-check 4.x on Vitest 4.x | `bunx vitest run` |
| `nodejs` | fast-check 4.x on `node:test` | `node --test` |
| `rust` | proptest 1.x on cargo-nextest | `cargo nextest run --release` |
| `go` | rapid 1.x (`rapid.Check`) | `go test ./... -rapid.checks=1000` |
| `python` | Hypothesis 6.x on pytest 9.x | `uv run pytest` |
| `c` | a seeded random loop in a plain CTest executable | `ctest --preset release` |
| `cpp` | Google FuzzTest `FUZZ_TEST` with domains, run as a unit test | `ctest --preset release` |
| `swift` | Swift Testing `@Test(arguments:)` with a seeded generator | `swift test -c release` |
| `blood` | `verify.property` from Blood's own `verify` package | `blood test` |

jqwik 1.10.x does not state JUnit 6 support yet. Check that the test count from `mvn test` includes the jqwik properties. If the jqwik engine is not found, stop and tell the user.

Replay a failure: jqwik prints `seed` (use `@Property(seed = "...")`), Kotest prints the seed (use `PropTestConfig(seed = ...)`), fast-check prints `seed` and `path` (pass them to `fc.assert`), proptest writes `proptest-regressions/` (commit it), rapid prints `-rapid.seed`, Hypothesis keeps `.hypothesis/` and prints `@reproduce_failure`.

## Bad vs Good

### Copying the formula is not a property
Bad
```java
@Property
void split(@ForAll @Positive long total, @ForAll @IntRange(min = 1, max = 50) int people) {
    var shares = Bill.split(total, people);
    assertThat(shares.getFirst()).isEqualTo(total / people + total % people);
}
```
Good
```java
@Property
void splittingABillNeverLosesACentSoTheSharesAlwaysAddUpToTheTotal(
        @ForAll @LongRange(min = 0, max = 10_000_000) long total,
        @ForAll @IntRange(min = 1, max = 50) int people) {
    var shares = Bill.split(total, people);
    assertThat(shares.stream().mapToLong(Long::longValue).sum()).isEqualTo(total);
    assertThat(shares.getFirst() - shares.getLast()).isBetween(0L, 1L);
}
```

### A property must check the rule, not the type
Bad
```python
@given(st.decimals(min_value=0, max_value=100_000, places=2))
def test_format_price(amount: Decimal) -> None:
    assert isinstance(format_price(amount), str)
```
Good
```python
@given(st.decimals(min_value=0, max_value=100_000, places=2))
def test_a_formatted_price_parses_back_to_the_same_amount_so_edited_carts_keep_their_totals(amount: Decimal) -> None:
    assert parse_price(format_price(amount)) == amount
```

### Build valid inputs, do not throw most of them away
Bad
```rust
proptest! {
    #[test]
    fn discount(total in any::<i64>(), percent in any::<i64>()) {
        prop_assume!(total >= 0 && (0..=100).contains(&percent));
        prop_assert!(discount(total, percent) <= total);
    }
}
```
Good
```rust
proptest! {
    #[test]
    fn a_discount_never_exceeds_the_total_so_no_order_is_ever_paid_out(
        total in 0i64..=10_000_000,
        percent in 0i64..=100,
    ) {
        let off = discount(total, percent);
        prop_assert!((0..=total).contains(&off), "discount({total}, {percent}) = {off}");
    }
}
```

### A seed from the wall clock cannot be replayed
Bad
```go
func TestMergeCart(t *testing.T) {
	r := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	for range 100 {
		lines := randomLines(r)
		if len(Merge(lines)) > len(lines) {
			t.Fatal("bad merge")
		}
	}
}
```
Good
```go
func TestMergingCartLinesKeepsTheTotalQuantityPerSkuSoNoItemIsDroppedAtCheckout(t *testing.T) {
	rapid.Check(t, func(t *rapid.T) {
		lines := rapid.SliceOf(lineGen()).Draw(t, "lines")

		merged := Merge(lines)

		if got, want := qtyBySku(merged), qtyBySku(lines); !maps.Equal(got, want) {
			t.Fatalf("quantities by sku = %v, want %v", got, want)
		}
	})
}
```

### Do not test the language with random inputs
Bad
```ts
test("sort works", () => {
  fc.assert(fc.property(fc.array(fc.integer()), (xs) => {
    const sorted = [...xs].sort((a, b) => a - b);
    expect(sorted.length).toBe(xs.length);
  }));
});
```
Good
```ts
test("applying a coupon twice gives the same total so a double click never stacks the discount", () => {
  fc.assert(fc.property(cartArb, couponArb, (cart, coupon) => {
    const once = applyCoupon(cart, coupon);
    expect(applyCoupon(once, coupon)).toEqual(once);
  }));
});
```

### C has no library, so the seed is yours to print
Bad
```c
int main(void) {
    srand((unsigned)time(nullptr));
    for (int i = 0; i < 1000; i++) {
        split_bill(rand() % 100000, (size_t)(rand() % 10) + 1, shares);
    }
    return 0;
}
```
Good
```c
static uint64_t next_random(uint64_t *state) {
    *state ^= *state << 13;
    *state ^= *state >> 7;
    *state ^= *state << 17;
    return *state;
}

static bool split_bill_never_loses_a_cent_so_shares_add_up_to_the_total(uint64_t *state) {
    int64_t total = (int64_t)(next_random(state) % 10000000);
    size_t people = (size_t)(next_random(state) % 50) + 1;
    int64_t shares[50] = {0};
    split_bill(total, people, shares);
    int64_t sum = 0;
    for (size_t i = 0; i < people; i++) {
        sum += shares[i];
    }
    return sum == total;
}

int main(void) {
    const char *env = getenv("PROPERTY_SEED");
    uint64_t seed = env ? strtoull(env, nullptr, 10) : 20260101;
    uint64_t state = seed;
    for (int run = 0; run < 1000; run++) {
        if (!split_bill_never_loses_a_cent_so_shares_add_up_to_the_total(&state)) {
            fprintf(stderr, "FAIL split_bill_never_loses_a_cent run %d PROPERTY_SEED=%llu\n", run, (unsigned long long)seed);
            return 1;
        }
    }
    printf("split_bill_never_loses_a_cent passed 1000 runs PROPERTY_SEED=%llu\n", (unsigned long long)seed);
    return 0;
}
```
