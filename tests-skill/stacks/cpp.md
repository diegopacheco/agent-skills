# cpp tests

## Stack
* GoogleTest 1.17.x with CTest (`gtest_discover_tests`), pinned with CMake `FetchContent`
* Google FuzzTest (`FUZZ_TEST`), pinned to a commit, for property tests and fuzz tests
* Golden files in `tests/golden/` for snapshot tests
* libpqxx against Postgres 18 in podman for integration tests
* Mull 0.39.x for mutation tests
* gcovr 8.x for line and branch coverage
* arborist-cli 0.2.x for cyclomatic complexity
* Playwright 1.x, Schemathesis 4.x, k6 1.x, Toxiproxy 2.x and Chaos Mesh 2.x from the shared tools

## Layout
* `tests/unit/<module>_test.cpp`: one GoogleTest executable per module, CTest label `unit`. `FUZZ_TEST` property tests live in the same files.
* `tests/integration/<module>_it.cpp`: GoogleTest executables against a real Postgres, CTest label `integration`.
* `tests/golden/<case>.txt`: approved snapshot output. `tests/support/`: builders and in-memory fakes for ports.
* `fuzz/<target>_fuzz_test.cpp`: `FUZZ_TEST` targets built in FuzzTest fuzzing mode.
* `e2e/`, `e2e/visual/`, `contract/`, `stress/`, `chaos/`: the shared tools. `mull.yml` at the root.
* Each test target: `fuzztest_setup_fuzzing_flags()` once before the targets, then `add_executable(order_test ...)`, `link_fuzztest(order_test)` and `gtest_discover_tests(order_test PROPERTIES LABELS unit)`.
* FuzzTest fetches its own GoogleTest. Declare GoogleTest 1.17.x with `FetchContent_Declare` first, the first declaration wins.
* Suite and test names are `PascalCase` sentences with no underscores, GoogleTest reserves `_` in names.

## Test types
| Type | Tool | Lives in | Command |
|---|---|---|---|
| unit | GoogleTest 1.17.x | `tests/unit/` | `ctest --preset release -L unit --no-tests=error` |
| integration | GoogleTest with libpqxx against Postgres 18 started in podman by the script | `tests/integration/` | `./test-integration.sh` |
| e2e | Playwright 1.x (shared), the `request` fixture for an API only service | `e2e/` | `./test-e2e.sh` |
| contract | Schemathesis 4.x in podman against `openapi.yml` (shared). Pact only when other teams consume the API | `contract/` | `./test-contract.sh` |
| property-based | FuzzTest `FUZZ_TEST` in unit mode, run with the other tests for a short time | `tests/unit/` | `ctest --preset release -L unit --no-tests=error` |
| snapshot | golden files compared byte for byte, rewritten only with `UPDATE_GOLDEN=1` | `tests/golden/` | `ctest --preset release -L unit --no-tests=error` |
| css | not run in C++. Playwright 1.x `toHaveScreenshot` (shared) when the service serves a web UI | `e2e/visual/` | `./test-css.sh` |
| fuzz | FuzzTest in fuzzing mode (`-DFUZZTEST_FUZZING_MODE=on`), Clang only | `fuzz/` | `./test-fuzz.sh` |
| stress | k6 1.x (shared) against the release build | `stress/` | `./test-stress.sh` |
| chaos | Toxiproxy 2.x (shared) in podman between the service and Postgres. Chaos Mesh 2.x on Kubernetes | `chaos/` | `./test-chaos.sh` |
| mutation | Mull with the Clang pass plugin, run on the unit test executables | `mull.yml` | `./test-mutation.sh` |

* `test-fuzz.sh` configures `build/fuzz` with `CMAKE_CXX_COMPILER=clang++` and `-DFUZZTEST_FUZZING_MODE=on`, builds it, and runs each fuzz executable with `--fuzz_for=60s`. `--fuzz=OrderParser.ParseNeverCrashes` runs one test with no time limit, for a local hunt.
* `mull.yml` sets `mutators` to `cxx_default` and `cxx_logical`, and `excludePaths` to `.*tests/.*` and `.*_deps/.*`, so GoogleTest and FuzzTest are not mutated.
* `test-mutation.sh` builds the unit tests with `clang++-18` and `-O0 -g -grecord-command-line -fpass-plugin=/usr/lib/mull-ir-frontend-18`, then runs `mull-runner-18 build/mull/tests/unit/order_test` for each test executable. The plugin version must match the Clang version, check the names with `mull-runner-18 --help`.
* Mull 0.23 and later has `--mutation-score-threshold` on `mull-runner`. Set it to the gate in [types/mutation.md](../types/mutation.md). Every survived mutant gets a new test or a written reason.
* Mull drops operator mutants inside templates when an overload of that operator is visible, which `gtest.h` brings in. Keep business rules in plain functions, not in templates, so they get mutated.

## Coverage
gcovr 8.x reads the `.gcda` files of a `--coverage` build. The gate is line 80 and branch 70, checked as two numbers.

* The `coverage` preset is a test build that is never shipped. It swaps the build type, so the `-O3` of `Release` does not override `-O0`.
* `--exclude-throw-branches` drops the branches the compiler adds for exception paths, and `--exclude-unreachable-branches` drops branches on lines with no code. Without them C++ branch numbers count compiler arcs, not your `if`s.
* With Clang, set `GCOV="llvm-cov gcov"`. Leave out `src/main.cpp` and generated code with `--exclude`, with the reason in the commit message.

```json
{
  "version": 6,
  "configurePresets": [
    {
      "name": "coverage", "inherits": "release", "binaryDir": "build/coverage",
      "cacheVariables": { "CMAKE_BUILD_TYPE": "Coverage", "CMAKE_CXX_FLAGS_COVERAGE": "--coverage -O0 -g",
                          "CMAKE_EXE_LINKER_FLAGS_COVERAGE": "--coverage" }
    }
  ],
  "buildPresets": [{ "name": "coverage", "configurePreset": "coverage" }],
  "testPresets": [
    { "name": "coverage", "configurePreset": "coverage", "execution": { "noTestsAction": "error" } }
  ]
}
```

`test-coverage.sh`:
```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
rm -rf build/coverage
cmake --preset coverage
cmake --build --preset coverage
ctest --preset coverage -L unit
status=0
gcovr --root . --filter src/ --exclude src/main.cpp \
  --exclude-throw-branches --exclude-unreachable-branches \
  --gcov-executable "${GCOV:-gcov}" \
  --json-summary build/coverage/summary.json \
  --fail-under-line 80 --fail-under-branch 70 \
  build/coverage || status=$?
jq -r '"line: \(.line_percent)% (\(.line_covered)/\(.line_total))"' build/coverage/summary.json
jq -r '"branch: \(.branch_percent)% (\(.branch_covered)/\(.branch_total))"' build/coverage/summary.json
[ "$status" -eq 0 ] || { echo "ERROR: coverage under the gate, line 80 and branch 70" >&2; exit 1; }
```
gcovr exits with 2 under the line gate and 4 under the branch gate. The script prints both numbers before it fails.

## Cyclomatic complexity
arborist-cli 0.2.x (binary `arborist`) reads C++. Target 10 per function, the build fails above 15. Do not use `--threshold`, it gates cognitive complexity.

* C++ is an opt-in language feature in arborist. Check that your build reads C++ with `arborist --help`, and run it once on a known function before you trust an empty report. Test code has the same gate, so the script reads `tests` and `fuzz` too.

`test-complexity.sh`:
```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
for dir in src tests fuzz; do
  arborist "$dir" --gitignore --format json
done | jq -s 'add' > build/complexity.json
count="$(jq '[.[].functions[]] | length' build/complexity.json)"
[ "$count" -gt 0 ] || { echo "ERROR: arborist found 0 functions" >&2; exit 1; }
echo "functions checked: $count, top 10 by cyclomatic complexity:"
jq -r '[.[] | .path as $p | .functions[] | {c: .cyclomatic, at: "\($p):\(.start_line)", name}]
  | sort_by(-.c) | .[:10][] | "\(.c) \(.at) \(.name)"' build/complexity.json
jq -r '.[] | .path as $p | .functions[] | select(.cyclomatic > 15) | "\($p):\(.start_line) \(.name) \(.cyclomatic)"' \
  build/complexity.json > build/over.txt
[ ! -s build/over.txt ] || { cat build/over.txt; echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }
```

## Idiomatic tests in cpp
* `TEST(Suite, RuleAndWhy)` for plain tests, `TEST_F` only when a fixture owns a resource, such as a database connection.
* `ASSERT_*` when the next line reads the value (`*result`, `result.error()`, `vec[0]`). `EXPECT_*` for the rest, so one run shows every failed check.
* Assert the exact value of a `std::expected`: `ASSERT_FALSE(r.has_value())` then `EXPECT_EQ(r.error(), ConfigError::Invalid)`. Never `EXPECT_ANY_THROW`.
* Hand written fakes that implement your own interface (`InMemoryOrderRepository`, `FixedClock`). Do not use gMock for ports you own, and never mock `pqxx` or `httplib`.
* Inject time as a `std::function<std::chrono::sys_seconds()>` or a `Clock` interface. No `system_clock::now()` in code under test.
* Money in integer cents (`Cents`), compared with `EXPECT_EQ`. `EXPECT_DOUBLE_EQ` only for real measurements.
* `FUZZ_TEST` with `.WithDomains` for property tests. It runs in unit mode with the suite, and the same test fuzzes for real in fuzzing mode.
* Golden output is built from sorted data. Never print a `std::unordered_map` in iteration order, it differs between libstdc++ and libc++.
* Wait for threads with `std::future::wait_for`, a `std::latch` or a `std::condition_variable` with a timeout. Never `sleep_for`.
* Integration tests read `TEST_DATABASE_URL` and truncate their tables in `SetUp`, so each test owns its rows.
* Compare sizes with unsigned literals (`1u`): tests build with `-Wconversion -Werror` too.
* Unit tests build in the release preset. The sanitizer run uses the debug preset while you work, then `build/debug` is deleted.

## Do not test in cpp
* The standard library: `std::vector`, `std::map`, `std::ranges::sort`, `std::optional`, `std::expected::transform`, `std::format`, `std::chrono` arithmetic, `std::unique_ptr` cleanup. Test the rule that uses them: your pick order, your `parse_port` errors, your token expiry.
* The compiler: rule of zero copies and moves, `operator<=>` when it is `= default`, `constexpr` evaluation.
* nlohmann/json parsing and dumping, cpp-httplib routing and headers, libpqxx `commit`. Test your `to_json` for `Money`, your handler through a real HTTP call to `localhost`, and your SQL on the real Postgres.
* GoogleTest and FuzzTest: that a fixture runs `SetUp`, that a domain stays in range.
* Trivial code: getters, strong type wrappers with no rules, `enum class` values.

## Bad vs Good

### 1. Name the rule and assert the exact error
Bad
```cpp
TEST(Config, Test1) {
    EXPECT_FALSE(parse_port("70000").has_value());
}
```
Good
```cpp
TEST(ParsePort, PortAbove65535IsInvalidSoTheServiceRefusesToStartOnAWrongPort) {
    auto port = parse_port("70000");
    ASSERT_FALSE(port.has_value());
    EXPECT_EQ(port.error(), ConfigError::Invalid);
}
```

### 2. ASSERT before you read the value
Bad
```cpp
TEST(OrderParser, ParsesQuantity) {
    auto order = parse_order(R"({"sku":"pen","qty":2})");
    EXPECT_TRUE(order.has_value());
    EXPECT_EQ(order->quantity, 2);
}
```
Good
```cpp
TEST(OrderParser, QuantityIsReadFromTheBodySoTheWarehousePicksTheRightAmount) {
    auto order = parse_order(R"({"sku":"pen","qty":2})");
    ASSERT_TRUE(order.has_value());
    EXPECT_EQ(order->quantity, 2);
}
```
With `EXPECT_TRUE` the test goes on and reads an empty `std::expected`, which is undefined behaviour, not a test failure.

### 3. Hand written fake, not gMock
Bad
```cpp
class MockMailer : public Mailer {
public:
    MOCK_METHOD(void, send, (const Email&), (override));
};

TEST(Checkout, Pay) {
    MockMailer mailer;
    EXPECT_CALL(mailer, send(testing::_)).Times(1);
    Checkout{mailer}.pay(a_cart().build());
}
```
Good
```cpp
class InMemoryMailer final : public Mailer {
public:
    void send(const Email& email) override { sent.push_back(email); }
    std::vector<Email> sent;
};

TEST(Checkout, PaidCartSendsTheReceiptToTheBuyerSoTheyHaveProofOfPayment) {
    InMemoryMailer mailer;
    Checkout{mailer}.pay(a_cart().for_buyer("ana@shop.acme.io").build());
    ASSERT_EQ(mailer.sent.size(), 1u);
    EXPECT_EQ(mailer.sent[0].to, "ana@shop.acme.io");
}
```

### 4. Real Postgres, not a stand in
Bad
```cpp
TEST(InvoiceRepository, Overdue) {
    SqliteInvoiceRepository repo{":memory:"};
    EXPECT_TRUE(repo.overdue(Date{"2026-02-01"}).has_value());
}
```
Good
```cpp
class InvoiceRepositoryIT : public testing::Test {
protected:
    void SetUp() override {
        pqxx::work tx{db_};
        tx.exec("truncate invoices");
        tx.commit();
    }

    pqxx::connection db_{test_database_url()};
};

TEST_F(InvoiceRepositoryIT, OverdueSkipsPaidInvoicesSoPaidCustomersGetNoReminder) {
    insert_invoice(db_, {.id = "paid", .due = "2026-01-01", .paid = true});
    insert_invoice(db_, {.id = "late", .due = "2026-01-01", .paid = false});
    PgInvoiceRepository repo{db_};
    auto overdue = repo.overdue(Date{"2026-02-01"});
    ASSERT_TRUE(overdue.has_value());
    EXPECT_EQ(ids_of(*overdue), std::vector<std::string>{"late"});
}
```
`test-integration.sh` starts `postgres:18` in podman on a random local port, waits for `pg_isready -h 127.0.0.1` with a deadline, loads the schema and exports `TEST_DATABASE_URL`.

### 5. Inject the clock
Bad
```cpp
TEST(Token, Expires) {
    auto token = Token::issue();
    std::this_thread::sleep_for(std::chrono::seconds{61});
    EXPECT_TRUE(token.is_expired());
}
```
Good
```cpp
TEST(Token, ExpiresAfterSixtySecondsSoStolenTokensStopWorking) {
    using namespace std::chrono;
    const sys_seconds issued = sys_days{2026y / January / 1} + 12h;
    auto token = Token::issue(issued);
    EXPECT_TRUE(token.is_expired(issued + 61s));
}
```

### 6. Property test with FuzzTest
Bad
```cpp
TEST(SplitBill, Splits) {
    auto shares = split_bill(Cents{100}, 3);
    EXPECT_EQ(shares.size(), 3u);
}
```
Good
```cpp
void SharesAlwaysAddUpToTheBillSoNoCentIsLostOrInvented(std::int64_t total, int people) {
    auto shares = split_bill(Cents{total}, people);
    auto sum = std::ranges::fold_left(shares, std::int64_t{0}, [](std::int64_t acc, Cents c) { return acc + c.value; });
    EXPECT_EQ(sum, total);
}

FUZZ_TEST(SplitBill, SharesAlwaysAddUpToTheBillSoNoCentIsLostOrInvented)
    .WithDomains(fuzztest::InRange<std::int64_t>(0, 100'000'000), fuzztest::InRange(1, 50));
```

### 7. Golden file from sorted data
Bad
```cpp
TEST(Report, Renders) {
    std::unordered_map<std::string, Cents> totals{{"pen", Cents{500}}, {"ink", Cents{900}}};
    EXPECT_EQ(render_report(totals), read_file("tests/golden/report.txt"));
}
```
Good
```cpp
TEST(Report, SalesReportMatchesTheApprovedLayoutSoFinanceImportsNeverBreak) {
    std::map<std::string, Cents, std::less<>> totals{{"ink", Cents{900}}, {"pen", Cents{500}}};
    expect_golden("tests/golden/sales_report.txt", render_report(totals));
}
```
`expect_golden` in `tests/support/golden.cpp` compares the bytes, prints the path when they differ, and writes the file instead when `UPDATE_GOLDEN=1`.

### 8. Fuzz target
Bad
```cpp
TEST(OrderParser, Fuzz) {
    for (auto input : {"", "{", "{}", "null"}) {
        parse_order(input);
    }
}
```
Good
```cpp
void ParseNeverCrashesAndRoundTripsSoBadUploadsCannotTakeTheServiceDown(const std::string& text) {
    auto order = parse_order(text);
    if (!order) return;
    auto again = parse_order(format_order(*order));
    ASSERT_TRUE(again.has_value());
    EXPECT_EQ(*again, *order);
}

FUZZ_TEST(OrderParser, ParseNeverCrashesAndRoundTripsSoBadUploadsCannotTakeTheServiceDown)
    .WithSeeds({{R"({"sku":"pen","qty":2})"}});
```

### 9. Do not test the library
Bad
```cpp
TEST(Json, Parses) {
    auto json = nlohmann::json::parse(R"({"cents":500})");
    EXPECT_EQ(json["cents"], 500);
}
```
Good
```cpp
TEST(MoneyJson, CentsAreWrittenAsAnIntegerSoBrowsersNeverRoundThePrice) {
    nlohmann::json json = Money{Cents{1999}, Currency{"USD"}};
    EXPECT_EQ(json.dump(), R"({"cents":1999,"currency":"USD"})");
}
```

### 10. Do not test the standard library
Bad
```cpp
TEST(Ranges, Sorts) {
    std::vector values{3, 1, 2};
    std::ranges::sort(values);
    EXPECT_EQ(values, (std::vector{1, 2, 3}));
}
```
Good
```cpp
TEST(PickQueue, ExpressOrdersShipBeforeOlderStandardOrdersSoPaidSpeedIsHonoured) {
    PickQueue queue;
    queue.add(a_pick("standard-old").standard().placed_at(100));
    queue.add(a_pick("express-new").express().placed_at(200));
    EXPECT_EQ(queue.next().id, "express-new");
}
```

### 11. Wait for the condition, not a fixed time
Bad
```cpp
TEST(Worker, Publishes) {
    InMemoryBus bus;
    Worker worker{bus};
    std::jthread thread{[&](std::stop_token stop) { worker.run(stop); }};
    worker.push(Job{"j-1"});
    std::this_thread::sleep_for(std::chrono::seconds{2});
    EXPECT_EQ(bus.events().size(), 1u);
}
```
Good
```cpp
TEST(Worker, PublishesOneEventPerJobSoDownstreamSeesEveryOrder) {
    InMemoryBus bus;
    Worker worker{bus};
    std::jthread thread{[&](std::stop_token stop) { worker.run(stop); }};
    worker.push(Job{"j-1"});
    auto event = bus.next(std::chrono::seconds{5});
    ASSERT_TRUE(event.has_value());
    EXPECT_EQ(event->job_id, "j-1");
}
```
`bus.next` waits on a `std::condition_variable` with `wait_for` and returns `std::nullopt` at the deadline.

### 12. Test data builder
Bad
```cpp
TEST(ImportTax, Brazil) {
    Order order{OrderId{"o-1"}, CustomerId{"c-1"}, {{"pen", Cents{500}}},
                Address{"Main St", "1", "Porto Alegre", "RS", "90000-000", "BR"}, Status::New, std::nullopt};
    EXPECT_EQ(import_tax(order), Cents{300});
}
```
Good
```cpp
class OrderBuilder {
public:
    OrderBuilder& shipping_to(std::string country) { country_ = std::move(country); return *this; }
    Order build() const { return Order{OrderId{"o-1"}, CustomerId{"c-1"}, items_, Address{.country = country_}}; }

private:
    std::vector<Item> items_{{"pen", Cents{500}}};
    std::string country_{"US"};
};

TEST(ImportTax, OrdersToBrazilPaySixtyPercentSoCustomsNeverHoldsTheBox) {
    EXPECT_EQ(import_tax(OrderBuilder{}.shipping_to("BR").build()), Cents{300});
}
```

### 13. Money is not a double
Bad
```cpp
TEST(Cart, Total) {
    EXPECT_EQ(cart_total({0.10, 0.20}), 0.30);
}
```
Good
```cpp
TEST(Cart, TotalAddsExactCentsSoTheChargeMatchesThePriceOnTheShelf) {
    EXPECT_EQ(cart_total({Cents{10}, Cents{20}}), Cents{30});
}
```
