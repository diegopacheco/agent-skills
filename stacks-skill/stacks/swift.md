# swift stack

## Stack
* Swift 6.4 in Swift 6 language mode (complete strict concurrency)
* Xcode 27.x, iOS 27 and macOS 27 SDKs
* SwiftUI with Observation (`@Observable`)
* SwiftData for local persistence
* URLSession with async/await for HTTP
* os `Logger` for logs
* Swift Package Manager local packages for modules
* Swift Testing (`import Testing`)
* swift-format from the toolchain

## Build mode
* Debug builds are fine while testing and troubleshooting.
* Once the app is done and working, everything must be in release mode: `swift build -c release`, `swift test -c release`, `xcodebuild -configuration Release`.
* Every script (build, run, start, test, install) must use release mode. No script may use a debug build.
* If debug was used, delete `.build/debug` and the Debug DerivedData folder before finishing.
* Warnings are errors: `SWIFT_TREAT_WARNINGS_AS_ERRORS = YES` in the app and `.unsafeFlags(["-warnings-as-errors"])` only in local packages.

## Idiomatic Swift
* `struct` and `enum` by default. Use `class` only for identity or shared mutable state, and mark it `final`.
* `let` by default. `var` only when the value changes.
* No force unwrap (`!`), `try!` or `as!` outside tests. Use `guard let`, `if let` and `throws`.
* Errors are an `enum` per module conforming to `Error`. Use typed throws (`throws(ConfigError)`) inside a module, plain `throws` across modules.
* async/await for all async work. No completion handlers and no `DispatchQueue` in new code.
* The app target uses `MainActor` as the default isolation. Move heavy work off the main actor with `@concurrent` functions or an `actor`.
* Shared mutable state lives in an `actor`. Values that cross isolation boundaries are `Sendable`.
* Structured concurrency first (`async let`, `withThrowingTaskGroup`). Use unstructured `Task` only at UI entry points, and never `Task.detached` without a reason.
* `@Observable` models for UI state. No `ObservableObject` or `@Published` in new code.
* Views stay small and only render state. They do not call the network or the database.
* `Codable` for JSON with one shared `JSONEncoder` and `JSONDecoder` setup.
* Access control: `private` by default, `internal` inside a package, `public` only for the package API.
* Protocols at boundaries. Use `some Protocol` for generics and `any Protocol` only when you need a mixed collection.
* Run `swift format lint --strict` and the tests before saying it is done.

## Principles in Swift
* Separation of concerns: one local package per concern (`Networking`, `Domain`, `Persistence`, `Features`) and a thin app target that wires them. `Domain` imports neither `SwiftUI`, `SwiftData` nor `URLSession` types.
* DRY: shared behavior goes into a protocol extension or a function in the owning package. No `Utils` package.
* Interfaces: a protocol at every boundary (`OrderRepository`, `RatesService`, `Clock`), injected through the initializer. Tests pass in a fake.

## Centralization rules in Swift
* Logging: one `Log` type in its own package is the only place that creates `os.Logger` instances. Every entry always carries the common fields: correlation id, request path, user id and service name (the subsystem). The `APIClient` creates an `X-Correlation-Id` per request, sends it and logs with it. No `print`, `debugPrint`, `NSLog` or a second `Logger(subsystem:)`.
* HTTP client: one `APIClient` with base URL, a configured `URLSession`, timeouts, auth headers and error mapping. Every REST call goes through it. Never use `URLSession.shared` in feature code.
* Config: one `AppConfig` struct built at launch from `Info.plist` and the environment, passed down. No `Bundle.main.infoDictionary` or `ProcessInfo` reads deep in the code.
* Errors: one error enum per package, one place maps them to user facing messages.
* JSON: one `JSONCoding` with the same key strategy and date strategy for the whole app.
* Persistence: one `ModelContainer` created at launch and passed to repositories.
* Time and IDs: inject a `Clock` and an ID provider so tests are deterministic.

## Bad vs Good

### 1. Force unwrap
Bad
```swift
let url = URL(string: config["baseURL"]!)!
```
Good
```swift
guard let raw = info["BaseURL"] as? String, let url = URL(string: raw) else {
    throw ConfigError.invalid("BaseURL")
}
```

### 2. Typed errors
Bad
```swift
func port() throws -> Int {
    guard let value = Int(env["PORT"] ?? "") else {
        throw NSError(domain: "config", code: 1)
    }
    return value
}
```
Good
```swift
enum ConfigError: Error, Equatable {
    case missing(String)
    case invalid(String)
}

func port(from env: [String: String]) throws(ConfigError) -> Int {
    guard let raw = env["PORT"] else { throw .missing("PORT") }
    guard let value = Int(raw), (1...65535).contains(value) else { throw .invalid("PORT") }
    return value
}
```

### 3. Value types
Bad
```swift
class Order {
    var id: String
    var cents: Int

    init(id: String, cents: Int) {
        self.id = id
        self.cents = cents
    }
}
```
Good
```swift
struct Order: Identifiable, Hashable, Codable, Sendable {
    let id: OrderID
    let cents: Int
}
```

### 4. async/await
Bad
```swift
func loadOrders(completion: @escaping ([Order]?, Error?) -> Void) {
    URLSession.shared.dataTask(with: url) { data, _, error in
        completion(try? JSONDecoder().decode([Order].self, from: data!), error)
    }.resume()
}
```
Good
```swift
func loadOrders() async throws -> [Order] {
    try await api.get("orders")
}
```

### 5. Actor for shared state
Bad
```swift
final class Cache {
    static let shared = Cache()
    var rates: [String: Rate] = [:]
    let queue = DispatchQueue(label: "cache")
}
```
Good
```swift
actor RateCache {
    private var rates: [Currency: Rate] = [:]

    func rate(for currency: Currency) -> Rate? {
        rates[currency]
    }

    func store(_ rate: Rate, for currency: Currency) {
        rates[currency] = rate
    }
}
```

### 6. Enums
Bad
```swift
func fee(_ kind: String) -> Int {
    kind == "express" ? 20 : 5
}
```
Good
```swift
enum Shipping: String, Codable, Sendable {
    case standard
    case express

    var fee: Int {
        switch self {
        case .standard: 5
        case .express: 20
        }
    }
}
```

### 7. Strong IDs
Bad
```swift
func transfer(from: String, to: String, cents: Int) async throws
```
Good
```swift
struct AccountID: Hashable, Codable, Sendable {
    let rawValue: String
}

struct Cents: Hashable, Codable, Sendable {
    let rawValue: Int
}

func transfer(from: AccountID, to: AccountID, amount: Cents) async throws(BankError)
```

### 8. Logging
Bad
```swift
print("order \(order.id) created")
```
Good
```swift
import os

public struct LogContext: Sendable {
    public let correlationID: String
    public let path: String
    public let userID: String
}

public struct Log: Sendable {
    public static let service = "com.acme.shop"
    private let logger: Logger

    public init(category: String) {
        logger = Logger(subsystem: Self.service, category: category)
    }

    public func info(_ message: String, _ context: LogContext) {
        logger.info("\(message, privacy: .public) service=\(Self.service, privacy: .public) correlation_id=\(context.correlationID, privacy: .public) path=\(context.path, privacy: .public) user_id=\(context.userID, privacy: .private)")
    }

    public func error(_ message: String, _ error: any Error, _ context: LogContext) {
        logger.error("\(message, privacy: .public) error=\(String(describing: error), privacy: .public) service=\(Self.service, privacy: .public) correlation_id=\(context.correlationID, privacy: .public) path=\(context.path, privacy: .public) user_id=\(context.userID, privacy: .private)")
    }
}
```

### 9. Centralized HTTP client
Bad
```swift
func rate(for currency: String) async throws -> Rate {
    let url = URL(string: "https://rates.internal/rates/\(currency)")!
    let (data, _) = try await URLSession.shared.data(from: url)
    return try JSONDecoder().decode(Rate.self, from: data)
}
```
Good
```swift
enum APIError: Error {
    case transport(any Error)
    case status(Int)
    case decoding(any Error)
}

final class APIClient: Sendable {
    private let baseURL: URL
    private let session: URLSession
    private let ids: any IDProvider
    private let userID: String
    private let log = Log(category: "http")

    init(baseURL: URL, timeout: TimeInterval, ids: any IDProvider, userID: String) {
        let configuration = URLSessionConfiguration.ephemeral
        configuration.timeoutIntervalForRequest = timeout
        self.baseURL = baseURL
        self.session = URLSession(configuration: configuration)
        self.ids = ids
        self.userID = userID
    }

    func get<T: Decodable & Sendable>(_ path: String) async throws(APIError) -> T {
        let context = LogContext(correlationID: ids.next(), path: path, userID: userID)
        var request = URLRequest(url: baseURL.appending(path: path))
        request.setValue(context.correlationID, forHTTPHeaderField: "X-Correlation-Id")
        let data: Data
        let response: URLResponse
        do {
            (data, response) = try await session.data(for: request)
        } catch {
            log.error("request failed", error, context)
            throw .transport(error)
        }
        guard let http = response as? HTTPURLResponse, http.statusCode == 200 else {
            throw .status((response as? HTTPURLResponse)?.statusCode ?? 0)
        }
        do {
            return try JSONCoding.decoder.decode(T.self, from: data)
        } catch {
            throw .decoding(error)
        }
    }
}

struct RatesGateway: RatesService {
    let api: APIClient

    func rate(for currency: Currency) async throws -> Rate {
        try await api.get("rates/\(currency.code)")
    }
}
```

### 10. Protocol at the boundary
Bad
```swift
@Observable
final class OrdersModel {
    var orders: [Order] = []

    func place(_ order: Order, context: ModelContext) throws {
        context.insert(OrderRecord(order))
        try context.save()
        orders.append(order)
    }
}
```
Good
```swift
protocol OrderRepository: Sendable {
    func save(_ order: Order) async throws
    func all() async throws -> [Order]
}

@Observable
final class OrdersModel {
    private(set) var orders: [Order] = []
    private let repository: any OrderRepository

    init(repository: any OrderRepository) {
        self.repository = repository
    }

    func place(_ order: Order) async throws {
        try await repository.save(order)
        orders = try await repository.all()
    }
}
```

### 11. Observation
Bad
```swift
final class CartModel: ObservableObject {
    @Published var items: [Item] = []
}

struct CartView: View {
    @ObservedObject var model: CartModel
}
```
Good
```swift
@Observable
final class CartModel {
    private(set) var items: [Item] = []

    var total: Int {
        items.reduce(0) { $0 + $1.cents }
    }

    func add(_ item: Item) {
        items.append(item)
    }
}

struct CartView: View {
    let model: CartModel

    var body: some View {
        List(model.items) { item in
            Text(item.name)
        }
    }
}
```

### 12. Views only render
Bad
```swift
struct OrdersView: View {
    @State private var orders: [Order] = []

    var body: some View {
        List(orders) { Text($0.id.rawValue) }
            .task {
                let (data, _) = try! await URLSession.shared.data(from: URL(string: "https://api/orders")!)
                orders = try! JSONDecoder().decode([Order].self, from: data)
            }
    }
}
```
Good
```swift
struct OrdersView: View {
    let model: OrdersModel

    var body: some View {
        List(model.orders) { order in
            OrderRow(order: order)
        }
        .task { await model.refresh() }
        .overlay {
            if let message = model.errorMessage {
                ContentUnavailableView(message, systemImage: "exclamationmark.triangle")
            }
        }
    }
}
```

### 13. Configuration
Bad
```swift
let base = Bundle.main.infoDictionary?["BaseURL"] as! String
```
Good
```swift
struct AppConfig: Sendable {
    let baseURL: URL
    let timeout: TimeInterval

    init(info: [String: Any]) throws(ConfigError) {
        guard let raw = info["BaseURL"] as? String, let url = URL(string: raw) else {
            throw .invalid("BaseURL")
        }
        baseURL = url
        timeout = info["Timeout"] as? TimeInterval ?? 10
    }
}

@main
struct ShopApp: App {
    private let model: OrdersModel

    init() {
        do {
            let config = try AppConfig(info: Bundle.main.infoDictionary ?? [:])
            model = Composition(config: config).ordersModel()
        } catch {
            fatalError("invalid configuration: \(error)")
        }
    }

    var body: some Scene {
        WindowGroup { OrdersView(model: model) }
    }
}
```

### 14. Structured concurrency
Bad
```swift
func loadAll(ids: [OrderID]) {
    for id in ids {
        Task.detached {
            _ = try? await self.repository.order(id)
        }
    }
}
```
Good
```swift
func loadAll(ids: [OrderID]) async throws -> [Order] {
    try await withThrowingTaskGroup(of: Order.self) { group in
        for id in ids {
            group.addTask { try await self.repository.order(id) }
        }
        return try await group.reduce(into: []) { $0.append($1) }
    }
}
```

### 15. Swift Testing
Bad
```swift
final class FeeTests: XCTestCase {
    func test1() {
        XCTAssertEqual(Shipping.express.fee, 20)
    }
}
```
Good
```swift
import Testing

@Test("express costs more because it ships next day")
func expressCostsMore() {
    #expect(Shipping.express.fee > Shipping.standard.fee)
}

@Test("a placed order is saved so it is still there after relaunch")
func placedOrderIsSaved() async throws {
    let repository = InMemoryOrderRepository()
    let model = OrdersModel(repository: repository)
    try await model.place(Order(id: OrderID(rawValue: "o-1"), cents: 500))
    #expect(try await repository.all().map(\.id.rawValue) == ["o-1"])
}

@Test("invalid ports are rejected at startup", arguments: ["0", "70000", "abc"])
func invalidPort(raw: String) {
    #expect(throws: ConfigError.invalid("PORT")) {
        try port(from: ["PORT": raw])
    }
}
```

### 16. Release scripts
Bad
```bash
swift build
.build/debug/App
```
Good
```bash
swift build -c release
swift test -c release
.build/release/App
```
```bash
xcodebuild -scheme Shop -configuration Release -destination 'platform=macOS' build
```
