# principles, dos and don'ts

Every rule from `SKILL.md` with the wrong test and the right test. The samples rotate across the stacks, because every rule applies to every stack.

## Principles

### P1. Test behaviour, not implementation
Bad
```java
@Test
void placeOrder() {
    service.place(order);
    verify(repository).save(any());
    verify(pricing).total(order);
}
```
Good
```java
@Test
void placedOrderIsStoredWithTheDiscountedTotalSoInvoicesMatchTheCheckout() {
    var placed = service.place(anOrder().withItem("book", "50.00").withCoupon("TEN").build());
    assertThat(orders.find(placed.id()).total()).isEqualByComparingTo("45.00");
}
```

### P2. A test must be able to fail
Bad
```ts
test("discount", () => {
  const pricing = { discount: vi.fn().mockReturnValue(10) };
  expect(pricing.discount(100)).toBe(10);
});
```
Good
```ts
test("gold customers get 10 percent off so the loyalty promise holds", () => {
  expect(discount({ tier: "gold", total: 100 })).toBe(10);
});
```

### P3. Name the rule, not the method
Bad
```kotlin
class FeeTest : FunSpec({
    test("test1") {
        fee(Money("100.00")) shouldBe Money("0.00")
    }
})
```
Good
```kotlin
class FeeTest : FunSpec({
    test("orders of 100 or more ship free so big carts are never charged shipping") {
        fee(Money("100.00")) shouldBe Money("0.00")
    }
})
```

### P4. One reason to fail
Bad
```python
def test_user() -> None:
    user = register("ana@shop.io", "s3cret!pw")
    assert user.email == "ana@shop.io"
    assert login("ana@shop.io", "s3cret!pw").ok
    assert reset_password(user.id).sent
```
Good
```python
def test_registered_user_can_log_in_with_the_password_they_chose() -> None:
    register("ana@shop.io", "s3cret!pw")
    assert login("ana@shop.io", "s3cret!pw").ok


def test_password_reset_sends_one_email_so_users_can_recover_access() -> None:
    user = register("ana@shop.io", "s3cret!pw")
    assert reset_password(user.id).sent
```

### P5. Arrange, act, assert
Bad
```go
func TestCart(t *testing.T) {
	c := NewCart()
	if c.Add(Item{SKU: "a", Qty: 2}) != nil || c.Total() != 0 {
		for _, i := range c.Items() {
			if i.Qty > 1 {
				t.Fatal("bad")
			}
		}
	}
}
```
Good
```go
func TestAddingTheSameSkuTwiceMergesQuantitiesSoTheCartShowsOneLine(t *testing.T) {
	cart := NewCart()

	cart.Add(Item{SKU: "a", Qty: 2})
	cart.Add(Item{SKU: "a", Qty: 1})

	if got := cart.Items(); len(got) != 1 || got[0].Qty != 3 {
		t.Fatalf("items = %v, want one line with qty 3", got)
	}
}
```

### P6. Deterministic: inject the clock, the IDs and the seed
Bad
```rust
#[test]
fn token_expires() {
    let token = Token::issue(Utc::now());
    std::thread::sleep(Duration::from_secs(61));
    assert!(token.is_expired(Utc::now()));
}
```
Good
```rust
#[test]
fn token_expires_after_sixty_seconds_so_stolen_tokens_stop_working() {
    let issued = Utc.with_ymd_and_hms(2026, 1, 1, 12, 0, 0).unwrap();
    let token = Token::issue(issued);
    assert!(token.is_expired(issued + Duration::from_secs(61)));
}
```

### P7. The cheapest test that can catch the bug
Bad
```ts
test("discount math", async ({ page }) => {
  await page.goto("/cart");
  await page.getByLabel("Coupon").fill("TEN");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page.getByTestId("total")).toHaveText("$45.00");
});
```
Good
```ts
test("coupon TEN takes 10 percent off the subtotal so the advertised deal is honoured", () => {
  expect(applyCoupon(cents(5000), "TEN")).toEqual(cents(4500));
});
```

### P8. Real dependencies for what you own
Bad
```java
@DataJdbcTest
@AutoConfigureTestDatabase(replace = Replace.ANY)
class OrderRepositoryTest {
}
```
Good
```java
@DataJdbcTest
@Testcontainers
@AutoConfigureTestDatabase(replace = Replace.NONE)
class OrderRepositoryIT {
    @Container
    @ServiceConnection
    static PostgreSQLContainer postgres = new PostgreSQLContainer("postgres:18");
}
```

### P9. Hermetic: each test owns its data
Bad
```python
CART = Cart()


def test_add() -> None:
    CART.add("book")
    assert CART.size() == 1


def test_remove() -> None:
    CART.remove("book")
    assert CART.size() == 0
```
Good
```python
def test_removing_the_only_item_leaves_an_empty_cart_so_checkout_is_blocked() -> None:
    cart = Cart()
    cart.add("book")

    cart.remove("book")

    assert cart.size() == 0
```

### P10. Exact asserts
Bad
```scala
"withdraw" should "work" in {
  val result = account.withdraw(Money(500))
  result should not be null
  result.isLeft shouldBe true
}
```
Good
```scala
"withdraw" should "refuse more than the balance so accounts never go negative" in {
  val account = Account(balance = Money(100))
  account.withdraw(Money(500)) shouldBe Left(InsufficientFunds(missing = Money(400)))
}
```

### P11. Small, named test data
Bad
```kotlin
val order = Order(
    id = "o-1", customerId = "c-1", items = listOf(Item("a", 1, Money("10.00"))),
    address = Address("Main St", "1", "Porto Alegre", "RS", "90000-000", "BR"),
    status = Status.NEW, createdAt = Instant.parse("2026-01-01T00:00:00Z"), coupon = null,
)
```
Good
```kotlin
val order = anOrder().withCountry("BR").build()
```

### P12. A bug fix starts with a failing test
Bad
```go
func splitBill(total Cents, people int) []Cents {
	share := total / Cents(people)
	shares := make([]Cents, people)
	for i := range shares {
		shares[i] = share
	}
	shares[0] += total - share*Cents(people)
	return shares
}
```
Good
```go
func TestSplittingOneDollarThreeWaysKeepsEveryCentSoTheBillAlwaysAddsUp(t *testing.T) {
	shares := splitBill(100, 3)

	if sum(shares) != 100 {
		t.Fatalf("shares %v add up to %d, want 100", shares, sum(shares))
	}
}
```

### P13. Flaky is broken
Bad
```ts
test.describe.configure({ retries: 3 });

test("toast shows", async ({ page }) => {
  await page.getByRole("button", { name: "Save" }).click();
  await page.waitForTimeout(2000);
  expect(await page.locator(".toast").isVisible()).toBe(true);
});
```
Good
```ts
test("saving shows a confirmation so the user knows the change was kept", async ({ page }) => {
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByRole("status")).toHaveText("Profile saved");
});
```

### P14. Coverage is a signal, not a goal
Bad
```java
@Test
void coverInvoice() {
    new InvoiceService(clock, repository).generate(anOrder().build());
}
```
Good
```java
@Test
void invoiceDueDateIsThirtyDaysAfterIssueSoLateFeesStartOnTheRightDay() {
    var invoice = new InvoiceService(fixedClock("2026-01-01"), repository).generate(anOrder().build());
    assertThat(invoice.dueDate()).isEqualTo(LocalDate.parse("2026-01-31"));
}
```

### P15. Vacuously true is false
Bad
```bash
#!/usr/bin/env bash
set -euo pipefail
uv run pytest tests/unit || true
echo "all tests passed"
```
Good
```bash
#!/usr/bin/env bash
set -euo pipefail
ran="$(uv run pytest tests/unit -q | tail -1 | grep -oE '^[0-9]+ passed' | cut -d' ' -f1)"
[ "${ran:-0}" -gt 0 ] || { echo "ERROR: 0 unit tests ran" >&2; exit 1; }
echo "unit tests passed: $ran"
```

## Do

### D1. Test the edges, not only the happy path
Bad
```go
func TestShipping(t *testing.T) {
	if got := shipping(Cents(5000)); got != 990 {
		t.Fatalf("got %d", got)
	}
}
```
Good
```go
func TestShippingIsFreeFromOneHundredDollarsSoTheThresholdOnTheBannerIsExact(t *testing.T) {
	tests := []struct {
		name  string
		total Cents
		want  Cents
	}{
		{"empty cart", 0, 0},
		{"one cent below threshold", 9999, 990},
		{"exactly the threshold", 10000, 0},
		{"above the threshold", 10001, 0},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := shipping(tt.total); got != tt.want {
				t.Fatalf("shipping(%d) = %d, want %d", tt.total, got, tt.want)
			}
		})
	}
}
```

### D2. Test the code you wrote at the boundary
Bad
```python
def test_find_overdue(mocker: MockerFixture) -> None:
    mocker.patch.object(Session, "execute", return_value=[INVOICE])
    assert find_overdue(today=date(2026, 2, 1)) == [INVOICE]
```
Good
```python
def test_find_overdue_skips_paid_invoices_so_paid_customers_get_no_reminder(db: Connection) -> None:
    insert_invoice(db, id="paid", due=date(2026, 1, 1), paid=True)
    insert_invoice(db, id="late", due=date(2026, 1, 1), paid=False)

    assert [i.id for i in find_overdue(db, today=date(2026, 2, 1))] == ["late"]
```

### D3. Test that errors come out right
Bad
```rust
#[tokio::test]
async fn missing_order() {
    assert!(service.find(OrderId::new("nope")).await.is_err());
}
```
Good
```rust
#[tokio::test]
async fn missing_order_is_not_found_so_the_api_answers_404_not_500() {
    let err = service.find(OrderId::new("nope")).await.unwrap_err();
    assert!(matches!(err, OrderError::NotFound(id) if id.as_str() == "nope"));
}
```

### D4. Hand written fakes for the ports you own
Bad
```swift
@Test func sendsReceipt() async throws {
    let mailer = MockMailer()
    mailer.stub("send", returning: ())
    try await Checkout(mailer: mailer).pay(cart)
    #expect(mailer.calls("send") == 1)
}
```
Good
```swift
final class InMemoryMailer: Mailer {
    private(set) var sent: [Email] = []
    func send(_ email: Email) async throws { sent.append(email) }
}

@Test func paidCartSendsOneReceiptToTheBuyerSoTheyHaveProofOfPayment() async throws {
    let mailer = InMemoryMailer()
    try await Checkout(mailer: mailer).pay(.sample(buyer: "ana@shop.io"))
    #expect(mailer.sent.map(\.to) == ["ana@shop.io"])
}
```

### D5. Test code meets the production bar
Bad
```ts
test("a", async () => {
  const r = await fetch("http://localhost:3000/v1/orders", { method: "POST", body: JSON.stringify({ sku: "a", qty: 1 }), headers: { "content-type": "application/json" } });
  expect(r.status).toBe(201);
});
test("b", async () => {
  const r = await fetch("http://localhost:3000/v1/orders", { method: "POST", body: JSON.stringify({ sku: "a", qty: 0 }), headers: { "content-type": "application/json" } });
  expect(r.status).toBe(400);
});
```
Good
```ts
const postOrder = (body: OrderRequest) => api.post("/v1/orders", body);

test("a valid order is created so the buyer gets an order id", async () => {
  expect((await postOrder({ sku: "a", qty: 1 })).status).toBe(201);
});

test("zero quantity is rejected so empty orders never reach the warehouse", async () => {
  expect((await postOrder({ sku: "a", qty: 0 })).status).toBe(400);
});
```

### D6. One script per test type
Bad
```bash
#!/usr/bin/env bash
mvn verify -DskipITs
```
Good
```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
./test-unit.sh
./test-integration.sh
./test-contract.sh
./test-coverage.sh
./test-complexity.sh
```

### D7. Gate line and branch coverage
Bad
```bash
cargo llvm-cov --html
```
Good
```bash
cargo +nightly llvm-cov nextest --branch --fail-under-lines 80 --json --summary-only > coverage.json
branches="$(jq '.data[0].totals.branches.percent' coverage.json)"
awk -v b="$branches" 'BEGIN { exit (b >= 70) ? 0 : 1 }' || { echo "ERROR: branch coverage $branches% is under 70%" >&2; exit 1; }
```

### D8. Gate cyclomatic complexity
Bad
```python
def ship(order: Order) -> Status:
    if order.paid:
        if order.items:
            if order.address:
                if order.address.country in SUPPORTED:
                    if not order.hold:
                        return Status.SHIPPED
    return Status.BLOCKED
```
Good
```python
def ship(order: Order) -> Status:
    return Status.SHIPPED if can_ship(order) else Status.BLOCKED


def can_ship(order: Order) -> bool:
    return all([order.paid, bool(order.items), has_supported_address(order), not order.hold])
```

### D9. Property-based tests for invariants
Bad
```scala
"encode and decode" should "round trip" in {
  decode(encode("hello")) shouldBe "hello"
}
```
Good
```scala
"encode then decode" should "give back any string so no message is ever corrupted" in {
  forAll { (text: String) =>
    decode(encode(text)) shouldBe text
  }
}
```

### D10. Keep unit tests fast
Bad
```ts
test("total", async () => {
  const db = await startPostgres();
  const cart = await new CartService(db).create();
  expect(cart.total()).toBe(0);
});
```
Good
```ts
test("a new cart totals zero so checkout cannot charge an empty cart", () => {
  expect(new Cart().total()).toEqual(cents(0));
});
```

## Don't

### N1. Don't test the language or its standard library
Bad
```java
@Test
void listOfKeepsOrder() {
    assertThat(List.of(1, 2, 3)).containsExactly(1, 2, 3);
    assertThat(Optional.empty()).isEmpty();
}
```
Good
```java
@Test
void lineItemsKeepTheOrderTheBuyerAddedThemSoTheReceiptMatchesTheCart() {
    var cart = new Cart().add("pen").add("book").add("ink");
    assertThat(cart.receipt().lines()).extracting(Line::sku).containsExactly("pen", "book", "ink");
}
```

### N2. Don't test the framework
Bad
```java
@Test
void hibernateSavesCustomer() {
    entityManager.persist(new CustomerEntity("ana"));
    assertThat(entityManager.find(CustomerEntity.class, "ana")).isNotNull();
}
```
Good
```java
@Test
void customersWithNoOrdersInAYearAreInactiveSoMarketingStopsEmailingThem() {
    customers.save(aCustomer("ana").lastOrder("2025-01-01"));
    customers.save(aCustomer("bob").lastOrder("2026-11-01"));
    assertThat(customers.inactiveSince(LocalDate.parse("2025-12-01"))).extracting(Customer::name).containsExactly("ana");
}
```

### N3. Don't test trivial code
Bad
```kotlin
test("data class holds values") {
    val money = Money(BigDecimal("10.00"), "USD")
    money.amount shouldBe BigDecimal("10.00")
    money.currency shouldBe "USD"
}
```
Good
```kotlin
test("adding two currencies fails so dollars are never summed with euros") {
    shouldThrow<CurrencyMismatch> { Money("10.00", "USD") + Money("5.00", "EUR") }
}
```

### N4. Don't mock what you don't own
Bad
```python
def test_rate(mocker: MockerFixture) -> None:
    mocker.patch("requests.get").return_value.json.return_value = {"rate": 5.1}
    assert convert(Money(10, "USD"), "BRL") == Money(51, "BRL")
```
Good
```python
class FixedRates(Rates):
    def rate(self, source: str, target: str) -> Decimal:
        return Decimal("5.10")


def test_convert_uses_the_rate_of_the_day_so_prices_match_the_bank() -> None:
    assert convert(Money(10, "USD"), "BRL", FixedRates()) == Money(Decimal("51.00"), "BRL")
```

### N5. Don't mock the class under test or values
Bad
```java
@Test
void totalWithTax() {
    var cart = spy(new Cart());
    doReturn(new BigDecimal("100")).when(cart).subtotal();
    assertThat(cart.totalWithTax()).isEqualByComparingTo("110");
}
```
Good
```java
@Test
void taxIsAddedOnTopOfTheSubtotalSoTheBuyerSeesTheFinalPrice() {
    var cart = new Cart().add(item("book", "100.00"));
    assertThat(cart.totalWithTax(TaxRate.of("0.10"))).isEqualByComparingTo("110.00");
}
```

### N6. Don't count calls unless the call is the behaviour
Bad
```ts
test("loads user", async () => {
  await loadProfile(api, "u1");
  expect(api.get).toHaveBeenCalledTimes(1);
  expect(api.get).toHaveBeenCalledWith("/v1/users/u1");
});
```
Good
```ts
test("a charge is sent once even when the user double clicks pay so nobody pays twice", async () => {
  const gateway = new InMemoryGateway();
  await Promise.all([pay(gateway, order), pay(gateway, order)]);
  expect(gateway.charges).toHaveLength(1);
});
```

### N7. Don't test private methods
Bad
```java
@Test
void normalizeEmail() throws Exception {
    var method = Signup.class.getDeclaredMethod("normalize", String.class);
    method.setAccessible(true);
    assertThat(method.invoke(signup, " Ana@Shop.IO ")).isEqualTo("ana@shop.io");
}
```
Good
```java
@Test
void signupIgnoresCaseAndSpacesSoTheSameEmailCannotRegisterTwice() {
    signup.register(" Ana@Shop.IO ");
    assertThatThrownBy(() -> signup.register("ana@shop.io")).isInstanceOf(EmailTaken.class);
}
```

### N8. Don't sleep to wait
Bad
```go
func TestWorkerPublishes(t *testing.T) {
	go worker.Run(ctx)
	queue.Push(job)
	time.Sleep(2 * time.Second)
	if len(bus.Events()) != 1 {
		t.Fatal("no event")
	}
}
```
Good
```go
func TestWorkerPublishesOneEventPerJobSoDownstreamSeesEveryOrder(t *testing.T) {
	go worker.Run(ctx)
	queue.Push(job)

	select {
	case event := <-bus.Subscribe():
		if event.JobID != job.ID {
			t.Fatalf("event for %s, want %s", event.JobID, job.ID)
		}
	case <-time.After(5 * time.Second):
		t.Fatal("no event within 5s")
	}
}
```

### N9. Don't swap the real database for an in-memory one
Bad
```python
@pytest.fixture
def db() -> Iterator[Connection]:
    yield sqlite3.connect(":memory:")
```
Good
```python
@pytest.fixture(scope="session")
def db() -> Iterator[Connection]:
    with PostgresContainer("postgres:18") as pg:
        migrate(pg.get_connection_url())
        yield connect(pg.get_connection_url())
```

### N10. Don't write a test with no assert, and don't catch to pass
Bad
```cpp
TEST(Parser, Parses) {
    try {
        parse("{\"qty\": -1}");
    } catch (...) {
    }
}
```
Good
```cpp
TEST(Parser, NegativeQuantityIsRejectedSoStockCanNeverGrowFromAReturn) {
    auto result = parse(R"({"qty": -1})");
    ASSERT_FALSE(result.has_value());
    EXPECT_EQ(result.error(), ParseError::NegativeQuantity);
}
```

### N11. Don't skip a test to go green
Bad
```rust
#[test]
#[ignore]
fn refund_after_thirty_days() {
    assert_eq!(refund(order_at(days_ago(31))), Err(RefundError::Expired));
}
```
Good
```rust
#[test]
fn refund_after_thirty_days_is_refused_so_the_return_policy_is_enforced() {
    let clock = FixedClock::at("2026-02-01T00:00:00Z");
    assert_eq!(refund(&order_paid_at("2026-01-01T00:00:00Z"), &clock), Err(RefundError::Expired));
}
```

### N12. Don't copy the production formula into the test
Bad
```python
def test_discount() -> None:
    price = Decimal("80.00")
    assert discounted(price) == price * (1 - DISCOUNT_RATE)
```
Good
```python
def test_members_pay_ten_percent_less_so_the_membership_is_worth_it() -> None:
    assert discounted(Decimal("80.00")) == Decimal("72.00")
```

### N13. Don't snapshot everything
Bad
```tsx
test("page", () => {
  expect(render(<CheckoutPage cart={cart} />).container.innerHTML).toMatchSnapshot();
});
```
Good
```tsx
test("checkout shows the free shipping line once the cart passes 100 dollars", () => {
  render(<CheckoutPage cart={cartOf(cents(10000))} />);
  expect(screen.getByRole("row", { name: /shipping/i }).textContent).toContain("Free");
});
```

### N14. Don't call real third party services
Bad
```ts
test("charges card", async () => {
  const res = await fetch("https://api.stripe.com/v1/charges", { method: "POST", headers: { authorization: `Bearer ${process.env.STRIPE_KEY}` } });
  assert.equal(res.status, 200);
});
```
Good
```ts
test("a declined card leaves the order unpaid so goods are never shipped for free", async () => {
  const stub = await startStub({ "POST /v1/charges": { status: 402, body: { error: "card_declined" } } });
  const order = await checkout(createPaymentClient(stub.url), anOrder());
  assert.equal(order.status, "unpaid");
});
```

### N15. Don't stress or break production
Bad
```ts
export const options = { vus: 2000, duration: "10m" };
export default () => http.get("https://shop.acme.io/v1/products");
```
Good
```ts
export const options = {
  stages: [{ duration: "1m", target: 200 }, { duration: "3m", target: 200 }, { duration: "1m", target: 0 }],
  thresholds: { http_req_failed: ["rate<0.01"], http_req_duration: ["p(95)<300"] },
};
export default () => http.get(`${__ENV.BASE_URL ?? "http://localhost:8080"}/v1/products`);
```

### N16. Don't chase 100% coverage
Bad
```swift
@Test func coversModels() {
    _ = Order(id: "1", total: 10)
    _ = Customer(name: "ana")
    _ = Address(street: "Main")
}
```
Good
```swift
@Test func orderWithNoItemsCannotBePlacedSoTheWarehouseNeverPicksAnEmptyBox() throws {
    #expect(throws: OrderError.empty) { try Order.place(items: []) }
}
```
