# swift tests

## Stack
* Swift Testing (`import Testing`, Swift 6.4 toolchain)
* XCUITest (Xcode 27.x)
* swift-snapshot-testing 1.x (1.17 or newer for Swift Testing support)
* Parameterized `@Test(arguments:)` with a seeded generator for property tests
* libFuzzer through `swiftc -sanitize=fuzzer`
* Muter for mutation testing
* llvm-cov from the toolchain (`swift test --enable-code-coverage`)
* arborist-cli 0.2.x (binary `arborist`)
* Schemathesis 4.x, k6 1.x, Toxiproxy 2.x, Playwright 1.x (shared)

## Layout
* One test target per package: `Tests/DomainTests/` for unit, property and snapshot tests. File names end in `Tests.swift`.
* Integration tests get their own target: `Tests/IntegrationTests/` (SwiftData on a real store file, `APIClient` against a stub).
* Snapshots: `__Snapshots__/<TestFile>/` next to the test file, written by swift-snapshot-testing.
* Fakes and samples: `Tests/TestSupport/` as a target the test targets depend on (`InMemoryOrderRepository`, `FixedTime`, `Order.sample(...)`).
* XCUITest: `ShopUITests/` in the Xcode project. Fuzz: `Fuzz/<Name>Fuzz.swift`. Chaos: `chaos/`.
* Every script runs in release mode, as the swift stack asks. `@testable import` needs `-Xswiftc -enable-testing` in release.

## Test types
| Type | Tool | Lives in | Command |
|---|---|---|---|
| unit | Swift Testing | `Tests/DomainTests/` | `swift test -c release -Xswiftc -enable-testing --filter DomainTests` |
| integration | Swift Testing with a SwiftData store file and an `APIClient` stub | `Tests/IntegrationTests/` | `swift test -c release -Xswiftc -enable-testing --filter IntegrationTests` |
| e2e | XCUITest | `ShopUITests/` | `xcodebuild test -scheme ShopUITests -configuration Release -destination "platform=iOS Simulator,name=iPhone 17"` |
| contract | Schemathesis 4.x in podman against the backend `openapi.yml`, run by the backend. The app decodes the response samples of `openapi.yml` in an integration test | `contract/` | `./test-contract.sh` |
| property-based | `@Test(arguments:)` fed by a seeded `RandomNumberGenerator` | `Tests/DomainTests/` | `swift test -c release -Xswiftc -enable-testing --filter DomainTests` |
| snapshot | swift-snapshot-testing 1.x with `.json` and `.dump` | `__Snapshots__/` | `swift test -c release -Xswiftc -enable-testing --filter DomainTests` |
| css | swift-snapshot-testing `.image` on the simulator for SwiftUI views in light, dark and large Dynamic Type. Web pages use Playwright | `ShopTests/Visual/` | `xcodebuild test -scheme ShopTests -configuration Release -destination "platform=iOS Simulator,name=iPhone 17"` |
| fuzz | libFuzzer with `-sanitize=fuzzer,address` on the Linux toolchain | `Fuzz/` | `./test-fuzz.sh` |
| stress | k6 1.x, run by the backend. The app has no stress tests | `stress/` | `k6 run stress/orders.js` |
| chaos | Toxiproxy 2.x between the `APIClient` and a local stub: latency and reset toxics | `chaos/` | `./test-chaos.sh` |
| mutation | Muter with `muter.conf.yml` | `muter.conf.yml` | `muter run` |

`muter.conf.yml` for a package runs the package scheme through xcodebuild:
```yaml
executable: /usr/bin/xcodebuild
arguments:
  - test
  - -scheme
  - Shop-Package
  - -destination
  - platform=macOS
exclude:
  - Tests
  - .build
```
I could not verify a Muter flag that fails the run under a mutation score. Read the score in the report, and check with `muter --help`.

## Coverage
* Tool: llvm-cov from the toolchain. `swift test --enable-code-coverage` writes the export JSON and `--show-codecov-path` prints where.
* Swift reports branch coverage as 0, so region coverage is the branch gate: lines at least 80%, regions at least 70%.
* Count only `Sources/`. Leave out the app entry point (`@main`) and generated code.
* Release builds merge some regions, so the numbers can be a little lower than a debug run. Keep the gate.

```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

swift test -c release -Xswiftc -enable-testing --enable-code-coverage
json="$(swift test -c release -Xswiftc -enable-testing --show-codecov-path)"
[ -f "$json" ] || { echo "ERROR: $json missing" >&2; exit 1; }

read -r lh lf rh rf < <(jq -r '[.data[0].files[] | select(.filename | test("/Sources/")) | select(.filename | test("App\\.swift$") | not) | .summary]
  | "\(map(.lines.covered) | add // 0) \(map(.lines.count) | add // 0) \(map(.regions.covered) | add // 0) \(map(.regions.count) | add // 0)"' "$json")
[ "$lf" -gt 0 ] || { echo "ERROR: 0 lines measured" >&2; exit 1; }

line_pct=$(awk -v h="$lh" -v t="$lf" 'BEGIN { printf "%.2f", 100 * h / t }')
region_pct=$(awk -v h="$rh" -v t="$rf" 'BEGIN { printf "%.2f", (t == 0) ? 100 : 100 * h / t }')
echo "line coverage: $line_pct% ($lh of $lf lines)"
echo "branch coverage (regions): $region_pct% ($rh of $rf regions)"

awk -v p="$line_pct" 'BEGIN { exit !(p >= 80) }' || { echo "ERROR: line coverage under 80%" >&2; exit 1; }
awk -v p="$region_pct" 'BEGIN { exit !(p >= 70) }' || { echo "ERROR: region coverage under 70%" >&2; exit 1; }
```

## Cyclomatic complexity
* Tool: arborist-cli 0.2.x. Its `--threshold` flag gates cognitive complexity, so the script reads the JSON and checks `cyclomatic`.
* Run it on `Sources` and `Tests`. `--gitignore` keeps `.build` out.

```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

arborist . --gitignore --format json > complexity.json
echo "top 10 functions by cyclomatic complexity:"
jq -r '[.[] | .path as $p | .functions[] | {c: .cyclomatic, at: "\($p):\(.start_line) \(.name)"}] | sort_by(-.c) | .[:10][] | "\(.c) \(.at)"' complexity.json

jq -r '.[] | .path as $p | .functions[] | select(.cyclomatic > 15) | "\($p):\(.start_line) \(.name) \(.cyclomatic)"' complexity.json > over.txt
[ ! -s over.txt ] || { cat over.txt; echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }
```

## Idiomatic tests in swift
* `@Suite` on a `struct`, `@Test` on each function, `#expect` for checks and `try #require` to unwrap. Never `!`, `try!` or `as!` in a test: a crash stops the whole run.
* Swift Testing makes a new suite instance for every test. Put setup in `init`, so no test sees another test's state.
* Tests run in parallel by default. No `static var`, no `.shared` singletons in code under test. Use `.serialized` only for tests that share one outside resource.
* `@Test(arguments:)` for tables. Use `zip` for input and expected pairs, never two collections that make a cross product by accident.
* `#expect(throws: OrderError.empty) { ... }` with an `Equatable` error enum checks the exact case.
* `await confirmation(expectedCount: 1) { confirm in ... }` for callbacks that must fire a set number of times.
* `.timeLimit(.minutes(1))` on async tests that wait for a stream, so a hang fails instead of blocking CI.
* `@MainActor` on tests of `@MainActor` view models. Do not hop with `Task` and hope.
* Fakes are `actor` or `final class` types conforming to the port protocol, kept in `TestSupport`.
* `withKnownIssue` only with an issue link and an owner, never to go green.
* XCUITest finds elements by `accessibilityIdentifier` and starts the app with launch arguments that load fixture data.
* `assertSnapshot` needs swift-snapshot-testing 1.17 or newer inside `@Test`. Older versions call `XCTFail`, which Swift Testing ignores, so the test always passes.

## Do not test in swift
| Do not test | Test instead |
|---|---|
| synthesized `Codable`, `Equatable`, `Hashable` | your custom `init(from:)` and the decoding rules you wrote |
| SwiftUI showing a `Text`, a `List` showing rows, a `Button` calling its action | the view model state the view renders, and the layout with image snapshots |
| `@Observable` tracking a change | the rule that changes the property |
| SwiftData saving an `@Model` property | your `#Predicate` and `FetchDescriptor` queries against a store file |
| `URLSession` sending a request | your `APIClient` request building, status mapping and decoding |
| `JSONDecoder` date and key strategies | your one shared `JSONCoding` setup with a real payload |
| `Array.sorted`, `Set`, `Dictionary`, `String` methods | the function that applies them to your data |
| `Date.FormatStyle` and `Decimal.FormatStyle` output | your money and date rules: rounding, currency, time zone |
| actor isolation and `Sendable` | nothing, the Swift 6 compiler checks them |

## Bad vs Good

### 1. Name the rule and why
Bad
```swift
@Test func testFee() {
    #expect(shippingFee(for: Cents(9999)) == Cents(990))
}
```
Good
```swift
@Test("carts under 100 dollars pay 9.90 shipping so the free shipping banner is exact")
func shippingFeeUnderThreshold() {
    #expect(shippingFee(for: Cents(9999)) == Cents(990))
    #expect(shippingFee(for: Cents(10000)) == Cents(0))
}
```

### 2. Hand written fake for the port
Bad
```swift
@Test func placesOrder() async throws {
    let repository = MockOrderRepository()
    repository.stub(\.save, returning: ())
    try await Checkout(repository: repository).place(cart)
    #expect(repository.invocations(\.save) == 1)
}
```
Good
```swift
actor InMemoryOrderRepository: OrderRepository {
    private(set) var saved: [Order] = []
    func save(_ order: Order) async throws { saved.append(order) }
}

@Test("a placed order is stored as pending so the warehouse waits for payment")
func placedOrderIsPending() async throws {
    let repository = InMemoryOrderRepository()
    try await Checkout(repository: repository, time: FixedTime("2026-12-01T10:00:00Z")).place(.sample())
    #expect(await repository.saved.map(\.status) == [.pending])
}
```

### 3. A real store, not a mocked repository
Bad
```swift
@Test func openOrders() throws {
    let repository = StubOrderRepository(open: [.sample(id: "o-2")])
    #expect(try repository.open().map(\.id) == ["o-2"])
}
```
Good
```swift
@Test("archived orders are left out of the open list so buyers see only what is in progress")
func archivedOrdersAreHidden() throws {
    let url = URL.temporaryDirectory.appending(path: "\(UUID().uuidString).store")
    let container = try ModelContainer(for: OrderRecord.self, configurations: ModelConfiguration(url: url))
    let repository = SwiftDataOrderRepository(context: ModelContext(container))
    try repository.save(.sample(id: "o-1", archived: true))
    try repository.save(.sample(id: "o-2"))
    #expect(try repository.open().map(\.id) == ["o-2"])
}
```
The stub tests itself. The store file runs your `#Predicate` on the same SQLite engine the app ships with.

### 4. Inject the time
Bad
```swift
@Test func couponExpired() {
    let coupon = Coupon(code: "TEN", expiresAt: Date().addingTimeInterval(-1))
    #expect(coupon.isExpired())
}
```
Good
```swift
@Test("a coupon stops working after its expiry second so late buyers do not get the old price")
func couponExpiresOnTheSecond() throws {
    let expiry = try Date("2026-12-31T23:59:59Z", strategy: .iso8601)
    let coupon = Coupon(code: "TEN", expiresAt: expiry)
    #expect(coupon.isExpired(at: expiry) == false)
    #expect(coupon.isExpired(at: expiry.addingTimeInterval(1)))
}
```

### 5. Assert the exact error
Bad
```swift
@Test func badPort() {
    #expect(throws: (any Error).self) { try port(from: ["PORT": "99999"]) }
}
```
Good
```swift
@Test("a port above 65535 is invalid so the app fails at launch instead of on the first request")
func portOutOfRange() {
    #expect(throws: ConfigError.invalid("PORT")) { try port(from: ["PORT": "99999"]) }
}
```

### 6. Property-based with a seeded generator
Bad
```swift
@Test func split() {
    #expect(splitBill(Cents(100), people: 3) == [Cents(34), Cents(33), Cents(33)])
}
```
Good
```swift
struct SplitMix64: RandomNumberGenerator {
    private var state: UInt64
    init(seed: UInt64) { state = seed }
    mutating func next() -> UInt64 {
        state &+= 0x9E37_79B9_7F4A_7C15
        var z = state
        z = (z ^ (z >> 30)) &* 0xBF58_476D_1CE4_E5B9
        z = (z ^ (z >> 27)) &* 0x94D0_49BB_1331_11EB
        return z ^ (z >> 31)
    }
}

struct BillCase: Sendable {
    let total: Int
    let people: Int
}

enum BillSamples {
    static let cases: [BillCase] = {
        var rng = SplitMix64(seed: 20261201)
        return (0..<200).map { _ in
            BillCase(total: Int.random(in: 0...10_000_000, using: &rng), people: Int.random(in: 1...50, using: &rng))
        }
    }()
}

@Test("splitting a bill keeps every cent for any total and group size so the bill always adds up", arguments: BillSamples.cases)
func splitKeepsEveryCent(sample: BillCase) {
    let shares = splitBill(Cents(sample.total), people: sample.people)
    #expect(shares.count == sample.people)
    #expect(shares.map(\.rawValue).reduce(0, +) == sample.total)
}
```
A fixed seed gives the same 200 cases on every run, and the failing case shows its arguments in the report.

### 7. Snapshot a small payload you can read
Bad
```swift
@Test func appState() {
    assertSnapshot(of: AppState.loadedForTests(), as: .dump)
}
```
Good
```swift
@Suite(.snapshots(record: .missing))
struct ReceiptPayloadTests {
    @Test("the receipt payload keeps cents as integers and dates in UTC so the printer service reads it")
    func receiptPayloadShape() {
        let order = Order.sample(items: [.sample(sku: "pen", cents: 250, qty: 2)])
        assertSnapshot(of: ReceiptPayload(order: order), as: .json)
    }
}
```

### 8. Fuzz target for a parser
Bad
```swift
@Test(arguments: ["", "TEN", "%%%", "SAVE-200"])
func promoCodeDoesNotCrash(raw: String) {
    _ = try? PromoCode(parsing: raw)
}
```
Good
```swift
@_cdecl("LLVMFuzzerTestOneInput")
public func fuzzPromoCode(_ start: UnsafeRawPointer, _ count: Int) -> CInt {
    let text = String(decoding: UnsafeRawBufferPointer(start: start, count: count), as: UTF8.self)
    if let code = try? PromoCode(parsing: text) {
        precondition((0...100).contains(code.percent), "percent out of range: \(code.percent)")
    }
    return 0
}
```
`test-fuzz.sh` builds the target with the parser sources on the Linux toolchain, where libFuzzer ships:
```bash
podman run --rm -v "$PWD:/src" -w /src docker.io/library/swift:6.4 bash -c \
  'swiftc -sanitize=fuzzer,address -parse-as-library -O Sources/Domain/PromoCode.swift Fuzz/PromoCodeFuzz.swift -o .build/promo-fuzz && .build/promo-fuzz Fuzz/corpus/promo -max_total_time=60'
```

### 9. Do not test SwiftUI
Bad
```swift
@Test @MainActor func badgeShowsText() throws {
    let badge = StatusBadge(text: "Paid")
    #expect(badge.text == "Paid")
}
```
Good
```swift
@Test("an order unpaid for 3 days shows an overdue warning so support calls the buyer")
@MainActor
func unpaidOrderIsOverdue() throws {
    let model = OrderStatusModel(order: .sample(unpaidSince: "2026-12-01"), time: FixedTime("2026-12-04T09:00:00Z"))
    #expect(model.banner == .overdue(days: 3))
}
```

### 10. Do not test synthesized Codable
Bad
```swift
@Test func orderRoundTrip() throws {
    let order = Order.sample()
    let data = try JSONEncoder().encode(order)
    #expect(try JSONDecoder().decode(Order.self, from: data) == order)
}
```
Good
```swift
@Test("prices with more than 2 decimals are rejected so the app never rounds money on its own")
func priceWithThreeDecimalsIsRejected() {
    let payload = Data(#"{"sku":"pen","price":"2.505"}"#.utf8)
    #expect(throws: MoneyError.tooManyDecimals("2.505")) { try JSONCoding.decoder.decode(LineItem.self, from: payload) }
}
```

### 11. Wait for the event, not the clock
Bad
```swift
@Test func publishesEvent() async throws {
    let bus = EventBus()
    try await OrderService(bus: bus).save(.sample())
    try await Task.sleep(for: .seconds(2))
    #expect(await bus.published.count == 1)
}
```
Good
```swift
@Test("saving an order publishes one event so the badge count updates", .timeLimit(.minutes(1)))
func savingPublishesEvent() async throws {
    let bus = EventBus()
    var events = bus.events.makeAsyncIterator()
    try await OrderService(bus: bus).save(.sample(id: "o-1"))
    let event = await events.next()
    #expect(event == .orderSaved(id: "o-1"))
}
```

### 12. Test data with a sample factory
Bad
```swift
let order = Order(
    id: OrderID(rawValue: "o-1"), buyer: Buyer(id: "u-1", email: "ana@shop.acme.io", tier: .gold),
    items: [LineItem(sku: "pen", cents: Cents(250), qty: 2)], status: .pending,
    createdAt: Date(timeIntervalSince1970: 1_764_547_200), coupon: nil, archived: false
)
```
Good
```swift
extension Order {
    static func sample(
        id: String = "o-1",
        items: [LineItem] = [.sample()],
        status: OrderStatus = .pending,
        archived: Bool = false
    ) -> Order {
        Order(id: OrderID(rawValue: id), buyer: .sample(), items: items, status: status,
              createdAt: Date(timeIntervalSince1970: 1_764_547_200), coupon: nil, archived: archived)
    }
}
```

### 13. try #require, never force unwrap
Bad
```swift
@Test func firstItem() throws {
    let cart = Cart(items: [])
    #expect(cart.items.first!.sku == "pen")
}
```
Good
```swift
@Test("adding a pen to an empty cart makes it the first line so the receipt starts with it")
func addedItemIsFirstLine() throws {
    let cart = Cart(items: []).adding(.sample(sku: "pen"))
    let first = try #require(cart.items.first)
    #expect(first.sku == "pen")
}
```

### 14. No shared state between parallel tests
Bad
```swift
@Test func addsItem() {
    CartStore.shared.add(.sample(sku: "pen"))
    #expect(CartStore.shared.items.count == 1)
}

@Test func clearsCart() {
    CartStore.shared.clear()
    #expect(CartStore.shared.items.isEmpty)
}
```
Good
```swift
@Suite struct CartStoreTests {
    let store = CartStore()

    @Test("clearing the cart removes every line so a new checkout starts empty")
    func clearingEmptiesTheCart() {
        store.add(.sample(sku: "pen"))
        store.clear()
        #expect(store.items.isEmpty)
    }
}
```
Swift Testing runs these two in parallel. With a singleton, the result depends on which one runs first.
