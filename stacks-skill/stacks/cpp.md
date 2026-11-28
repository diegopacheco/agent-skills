# cpp stack

## Stack
* C++26 (`CMAKE_CXX_STANDARD 26`), using only the C++26 features both compilers ship
* Clang 23.x or GCC 16.x
* CMake 4.4.x with `CMakePresets.json`, Ninja
* Dependencies through CMake `FetchContent` pinned to a tag
* cpp-httplib for HTTP, nlohmann/json for JSON, libpqxx for Postgres
* GoogleTest
* clang-format, clang-tidy, AddressSanitizer and UndefinedBehaviorSanitizer

## Build mode
* Debug builds with `-fsanitize=address,undefined` are fine while testing and troubleshooting.
* Once the app is done and working, everything must be in release mode: `cmake --preset release`, `cmake --build --preset release`, `ctest --preset release`.
* Every script (build, run, start, test, install) must use the release preset. No script may use a debug build.
* If a debug build was used, delete its build folder (`build/debug`) before finishing.
* Warnings are errors in every preset: `-Wall -Wextra -Wpedantic -Wconversion -Wshadow -Werror`.

## Idiomatic C++
* Values first. Use RAII for every resource. No `new`, `delete`, `malloc` or owning raw pointers. Use `std::unique_ptr` when ownership must move and `std::shared_ptr` only for real shared ownership.
* Rule of zero: classes hold members that clean up after themselves, so no destructor, copy or move is written by hand.
* Expected failures return `std::expected<T, Error>`. Exceptions only for broken invariants and startup failures. Mark results `[[nodiscard]]`.
* `std::optional` for a value that may be missing. No sentinel values like `-1` or empty strings.
* Parameters: `std::string_view` and `std::span<const T>` for read only input, `const T&` for large objects, by value for things the function keeps.
* Use `std::ranges` algorithms and views instead of index loops.
* `enum class` for closed sets and `switch` without `default`, so the compiler flags a missing case.
* Strong types for IDs and money (`struct OrderId { std::string value; };`).
* `std::format` and `std::print`. No `printf`, no `std::cout <<` chains.
* `const` and `constexpr` by default. No mutable globals and no singletons.
* Use concepts to constrain templates. Use templates only when the same code would repeat for several types.
* Headers expose the public surface. Helpers go in an anonymous namespace in the `.cpp` file.
* Run `clang-format`, `clang-tidy` and the sanitizer test run before saying it is done.

## Principles in C++
* Separation of concerns: one library target per concern (`http`, `domain`, `repo`, `config`, `log`) and an `app` executable that wires them. `domain` does not include `httplib.h` or `pqxx`.
* DRY: shared logic goes into a free function or class in the owning target. No `utils` target.
* Interfaces: an abstract class with pure virtual functions at every boundary, injected through the constructor as a reference or `std::unique_ptr`. Tests pass in a fake.

## Centralization rules in C++
* Logging: one `log` target owns the `Logger` class. It writes one JSON line per entry and always adds the common fields from a `thread_local` request context: correlation id, request path, user id and service name. The server middleware reads or creates `X-Correlation-Id` and sets the context. The shared `HttpClient` forwards it on every call. No `std::cout`, `std::print` or `printf` for logs anywhere else.
* HTTP client: one `HttpClient` class wrapping `httplib::Client` with base URL, timeouts and headers, built once in `main`. Never create `httplib::Client` in feature code.
* Config: one `Config` struct loaded once in `main` and passed down. No `std::getenv` outside the `config` target.
* Errors: one error `enum class` per target, one place maps them to HTTP status or exit codes.
* JSON: `to_json` and `from_json` next to each type, with one naming rule (snake_case) for the whole app.
* Database: one `pqxx::connection` (or pool) created in `main` and passed to repositories.
* Time: a `Clock` interface injected where time matters.

## Bad vs Good

### 1. Ownership
Bad
```cpp
Order* load(std::string id) {
    Order* order = new Order(id);
    return order;
}
```
Good
```cpp
[[nodiscard]] Order load(OrderId id) {
    return Order{std::move(id)};
}
```
```cpp
auto repo = std::make_unique<PgOrderRepository>(connection);
```

### 2. std::expected
Bad
```cpp
bool parse_port(const std::string& s, int& out) {
    try {
        out = std::stoi(s);
        return true;
    } catch (...) {
        return false;
    }
}
```
Good
```cpp
enum class ConfigError { Missing, Invalid };

[[nodiscard]] std::expected<std::uint16_t, ConfigError> parse_port(std::string_view s) {
    std::uint16_t port{};
    auto [end, ec] = std::from_chars(s.data(), s.data() + s.size(), port);
    if (ec != std::errc{} || end != s.data() + s.size() || port == 0) {
        return std::unexpected(ConfigError::Invalid);
    }
    return port;
}
```

### 3. Ranges
Bad
```cpp
long total = 0;
for (size_t i = 0; i < items.size(); i++) {
    if (items[i].active) {
        total += items[i].cents;
    }
}
```
Good
```cpp
auto active = items | std::views::filter(&Item::active) | std::views::transform(&Item::cents);
auto total = std::ranges::fold_left(active, std::int64_t{0}, std::plus{});
```

### 4. Parameters
Bad
```cpp
std::string greet(std::string name);
std::int64_t total(std::vector<Item> items);
```
Good
```cpp
std::string greet(std::string_view name);
std::int64_t total(std::span<const Item> items);
```

### 5. enum class
Bad
```cpp
int fee(const std::string& kind) {
    if (kind == "express") return 20;
    return 5;
}
```
Good
```cpp
enum class Shipping { Standard, Express };

constexpr int fee(Shipping kind) {
    switch (kind) {
    case Shipping::Standard: return 5;
    case Shipping::Express: return 20;
    }
    std::unreachable();
}
```

### 6. Strong types
Bad
```cpp
void transfer(std::string from, std::string to, long cents);
```
Good
```cpp
struct AccountId {
    std::string value;
    auto operator<=>(const AccountId&) const = default;
};

struct Cents {
    std::int64_t value;
};

[[nodiscard]] std::expected<void, BankError> transfer(const AccountId& from, const AccountId& to, Cents amount);
```

### 7. Optional
Bad
```cpp
int find_index(const std::vector<User>& users, std::string_view name) {
    for (int i = 0; i < users.size(); i++) {
        if (users[i].name == name) return i;
    }
    return -1;
}
```
Good
```cpp
std::optional<User> find(std::span<const User> users, std::string_view name) {
    auto it = std::ranges::find(users, name, &User::name);
    return it == users.end() ? std::nullopt : std::optional{*it};
}
```

### 8. Formatting
Bad
```cpp
std::cout << "total: " << total << " for " << id << std::endl;
```
Good
```cpp
auto line = std::format("total: {} for {}", total, id.value);
```

### 9. Logging
Bad
```cpp
std::cout << "order " << order.id().value << " created" << std::endl;
```
Good
```cpp
struct RequestContext {
    std::string correlation_id;
    std::string path;
    std::string user_id;
};

class Logger {
public:
    explicit Logger(std::string service) : service_{std::move(service)} {}

    static void set_context(RequestContext ctx) { current_ = std::move(ctx); }
    static const RequestContext& context() { return current_; }

    void info(std::string_view message, const nlohmann::json& fields = {}) const {
        nlohmann::json line = fields;
        line["level"] = "info";
        line["msg"] = message;
        line["service"] = service_;
        line["correlation_id"] = current_.correlation_id;
        line["path"] = current_.path;
        line["user_id"] = current_.user_id;
        std::println(stderr, "{}", line.dump());
    }

private:
    std::string service_;
    static thread_local RequestContext current_;
};
```
```cpp
server.set_pre_routing_handler([](const httplib::Request& req, httplib::Response& res) {
    auto id = req.has_header("X-Correlation-Id") ? req.get_header_value("X-Correlation-Id") : ids.next();
    res.set_header("X-Correlation-Id", id);
    Logger::set_context({id, req.path, req.get_header_value("X-User-Id")});
    return httplib::Server::HandlerResponse::Unhandled;
});

logger.info("order created", {{"order_id", order.id().value}});
```

### 10. Centralized HTTP client
Bad
```cpp
Rate fetch_rate(const std::string& currency) {
    httplib::Client client("https://rates.internal");
    auto res = client.Get("/rates/" + currency);
    return nlohmann::json::parse(res->body).get<Rate>();
}
```
Good
```cpp
class HttpClient {
public:
    HttpClient(const std::string& base_url, std::chrono::seconds timeout) : client_{base_url} {
        client_.set_connection_timeout(timeout);
        client_.set_read_timeout(timeout);
    }

    template <typename T>
    [[nodiscard]] std::expected<T, HttpError> get_json(const std::string& path) {
        auto res = client_.Get(path, {{"X-Correlation-Id", Logger::context().correlation_id}});
        if (!res) return std::unexpected(HttpError::Unreachable);
        if (res->status != 200) return std::unexpected(HttpError::BadStatus);
        return nlohmann::json::parse(res->body).get<T>();
    }

private:
    httplib::Client client_;
};

class RatesGateway {
public:
    explicit RatesGateway(HttpClient& http) : http_{http} {}

    std::expected<Rate, HttpError> rate(const Currency& currency) {
        return http_.get_json<Rate>(std::format("/rates/{}", currency.code));
    }

private:
    HttpClient& http_;
};
```

### 11. Interface at the boundary
Bad
```cpp
class OrderService {
public:
    void place(const Order& order) {
        pqxx::work tx{connection_};
        tx.exec("insert into orders values (...)");
        tx.commit();
    }

private:
    pqxx::connection connection_{std::getenv("DATABASE_URL")};
};
```
Good
```cpp
class OrderRepository {
public:
    virtual ~OrderRepository() = default;
    [[nodiscard]] virtual std::expected<void, RepoError> save(const Order& order) = 0;
};

class OrderService {
public:
    explicit OrderService(OrderRepository& repo) : repo_{repo} {}

    [[nodiscard]] std::expected<void, RepoError> place(const Order& order) {
        return repo_.save(order);
    }

private:
    OrderRepository& repo_;
};
```

### 12. Rule of zero
Bad
```cpp
class Buffer {
public:
    Buffer(size_t n) : data_(new char[n]) {}
    ~Buffer() { delete[] data_; }

private:
    char* data_;
};
```
Good
```cpp
class Buffer {
public:
    explicit Buffer(size_t n) : data_(n) {}

private:
    std::vector<std::byte> data_;
};
```

### 13. Configuration
Bad
```cpp
pqxx::connection connect() {
    return pqxx::connection{std::getenv("DATABASE_URL")};
}
```
Good
```cpp
struct Config {
    std::string database_url;
    std::uint16_t port;
};

[[nodiscard]] std::expected<Config, ConfigError> load_config() {
    const char* url = std::getenv("DATABASE_URL");
    const char* port = std::getenv("PORT");
    if (url == nullptr || port == nullptr) return std::unexpected(ConfigError::Missing);
    return parse_port(port).transform([&](std::uint16_t p) { return Config{url, p}; });
}
```

### 14. Global state
Bad
```cpp
std::map<std::string, Order> g_orders;

void add(const Order& order) {
    g_orders[order.id().value] = order;
}
```
Good
```cpp
class InMemoryOrderRepository final : public OrderRepository {
public:
    std::expected<void, RepoError> save(const Order& order) override {
        orders_.insert_or_assign(order.id().value, order);
        return {};
    }

    std::optional<Order> find(const OrderId& id) const {
        auto it = orders_.find(id.value);
        return it == orders_.end() ? std::nullopt : std::optional{it->second};
    }

private:
    std::map<std::string, Order, std::less<>> orders_;
};
```

### 15. Tests that say why
Bad
```cpp
TEST(Fee, Test1) {
    EXPECT_EQ(fee(Shipping::Express), 20);
}
```
Good
```cpp
TEST(Fee, ExpressCostsMoreForNextDayDelivery) {
    EXPECT_GT(fee(Shipping::Express), fee(Shipping::Standard));
}

TEST(OrderService, PlacedOrderIsSavedSoItSurvivesARestart) {
    InMemoryOrderRepository repo;
    OrderService service{repo};
    ASSERT_TRUE(service.place(order_with_id("o-1")).has_value());
    EXPECT_TRUE(repo.find(OrderId{"o-1"}).has_value());
}
```

### 16. Release scripts
Bad
```bash
g++ src/*.cpp -o app
./app
```
Good
```bash
cmake --preset release
cmake --build --preset release
ctest --preset release
./build/release/app
```
