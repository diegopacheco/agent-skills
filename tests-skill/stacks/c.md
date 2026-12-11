# c tests

## Stack
* CTest from CMake 4.4.x with plain test executables, one `tests/check.h` header, no test framework
* Seeded random loop in a plain test executable for property tests
* Golden files in `tests/golden/` for snapshot tests
* libpq against Postgres 18 in podman for integration tests
* libFuzzer from LLVM Clang (`-fsanitize=fuzzer`) for fuzz tests
* Mull 0.39.x for mutation tests
* gcovr 8.x for line and branch coverage
* arborist-cli 0.2.x for cyclomatic complexity
* Playwright 1.x, Schemathesis 4.x, k6 1.x, Toxiproxy 2.x and Chaos Mesh 2.x from the shared tools

## Layout
* `tests/check.h`: the `CHECK`, `CHECK_STR`, `RUN` macros and `check_report()`. Every test executable includes it.
* `tests/unit/<module>_test.c`: one executable per module, CTest label `unit`. Property tests live here too, in `<module>_property_test.c`.
* `tests/integration/<module>_it.c`: executables that talk to a real Postgres, CTest label `integration`.
* `tests/golden/<case>.txt`: approved snapshot output. `tests/support/`: builders, fakes for ports, the seeded generator.
* `fuzz/<target>_fuzz.c` and `fuzz/corpus/<target>/`: libFuzzer targets and their seed inputs.
* `e2e/`, `e2e/visual/`, `contract/`, `stress/`, `chaos/`: the shared tools. `mull.yml` at the root.
* Register each test with `add_test(NAME order_test COMMAND order_test WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})` and label it with `set_tests_properties(order_test PROPERTIES LABELS unit)`. Test names are `snake_case` sentences.

## Test types
| Type | Tool | Lives in | Command |
|---|---|---|---|
| unit | CTest with plain test executables and `tests/check.h` | `tests/unit/` | `ctest --preset release -L unit --no-tests=error` |
| integration | CTest executables with libpq against Postgres 18 started in podman by the script | `tests/integration/` | `./test-integration.sh` |
| e2e | Playwright 1.x (shared), the `request` fixture for an API only service | `e2e/` | `./test-e2e.sh` |
| contract | Schemathesis 4.x in podman against `openapi.yml` (shared). Pact only when other teams consume the API | `contract/` | `./test-contract.sh` |
| property-based | seeded random loop in a plain test executable, the seed printed on failure | `tests/unit/*_property_test.c` | `ctest --preset release -L unit --no-tests=error` |
| snapshot | golden files compared byte for byte, rewritten only with `UPDATE_GOLDEN=1` | `tests/golden/` | `ctest --preset release -L unit --no-tests=error` |
| css | not run in C. Playwright 1.x `toHaveScreenshot` (shared) when the service serves a web UI | `e2e/visual/` | `./test-css.sh` |
| fuzz | libFuzzer with AddressSanitizer and UndefinedBehaviorSanitizer, LLVM Clang only | `fuzz/` | `./test-fuzz.sh` |
| stress | k6 1.x (shared) against the release build | `stress/` | `./test-stress.sh` |
| chaos | Toxiproxy 2.x (shared) in podman between the service and Postgres. Chaos Mesh 2.x on Kubernetes | `chaos/` | `./test-chaos.sh` |
| mutation | Mull with the Clang pass plugin, run on the unit test executables | `mull.yml` | `./test-mutation.sh` |

* `mull.yml` sets `mutators` to `cxx_default` and `cxx_logical` (Mull uses the `cxx_` mutators for C too) and `excludePaths` to `.*tests/.*` and `.*_deps/.*`.
* `test-mutation.sh` builds the unit tests with `clang-18` and `-O0 -g -grecord-command-line -fpass-plugin=/usr/lib/mull-ir-frontend-18`, then runs `mull-runner-18 build/mull/tests/unit/order_test` for each test executable. The plugin version must match the Clang version, check the names with `mull-runner-18 --help`.
* Mull 0.23 and later has `--mutation-score-threshold` on `mull-runner`. Set it to the gate in [types/mutation.md](../types/mutation.md). Every survived mutant gets a new test or a written reason.

## Coverage
gcovr 8.x reads the `.gcda` files of a `--coverage` build. The gate is line 80 and branch 70, checked as two numbers.

* The `coverage` preset is a test build that is never shipped. It swaps the build type, so the `-O3` of `Release` does not override `-O0`.
* With Clang, set `GCOV="llvm-cov gcov"`. Leave out `src/main.c` and generated code with `--exclude`, with the reason in the commit message.

```json
{
  "version": 6,
  "configurePresets": [
    {
      "name": "coverage", "inherits": "release", "binaryDir": "build/coverage",
      "cacheVariables": { "CMAKE_BUILD_TYPE": "Coverage", "CMAKE_C_FLAGS_COVERAGE": "--coverage -O0 -g",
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
gcovr --root . --filter src/ --exclude src/main.c --exclude-unreachable-branches \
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
arborist-cli 0.2.x (binary `arborist`) reads C. Target 10 per function, the build fails above 15. Do not use `--threshold`, it gates cognitive complexity.

* C is an opt-in language feature in arborist. Check that your build reads C with `arborist --help`, and run it once on a known function before you trust an empty report. Test code has the same gate, so the script reads `tests` and `fuzz` too.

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

## Idiomatic tests in c
* One test executable per module. Each test is a `static void` function with a sentence name, called through `RUN` in `main`, and `main` returns `check_report()`.
* Use `CHECK`, never `assert`. The release preset defines `NDEBUG`, and `assert` compiles to nothing.
* Compare strings with `CHECK_STR`, never with `==`, which compares pointers. `CHECK_STR` uses `strcmp` and prints both values.
* Fakes for ports are a struct of function pointers plus a `void *ctx`, the same shape the production code takes. The fake keeps its state in the `ctx` struct.
* Inject time through a `Clock` struct. Never call `time`, `clock_gettime` or `gettimeofday` in code under test.
* Property tests draw inputs from a small seeded generator in `tests/support/rng.h`. The seed comes from `TEST_SEED` or a fixed default, and every failure prints it.
* Integration tests read `TEST_DATABASE_URL`, truncate the tables they use at the start of each test and insert their own rows.
* Fuzz targets are deterministic: no `rand`, no time, no global state. They free everything they allocate, and they call `abort()` when an invariant breaks.
* Unit tests build in the release preset, so they run the code you ship, with the same `-Werror` warnings. The sanitizer run uses the debug preset while you work, then `build/debug` is deleted.
* Run `ctest` with `--no-tests=error`, so a run that found no tests fails.

`tests/check.h` counts tests and failed checks, and does not depend on `NDEBUG`:
```c
static int tests_ran;
static int checks_failed;
#define CHECK(cond) \
    do { if (!(cond)) { fprintf(stderr, "%s:%d: %s\n", __FILE__, __LINE__, #cond); checks_failed++; } } while (0)
#define CHECK_STR(got, want) \
    do { if (strcmp((got), (want)) != 0) { \
        fprintf(stderr, "%s:%d: got \"%s\", want \"%s\"\n", __FILE__, __LINE__, (got), (want)); \
        checks_failed++; } } while (0)
#define RUN(test) do { test(); tests_ran++; } while (0)

static int check_report(void) {
    fprintf(stderr, "%d tests ran, %d checks failed\n", tests_ran, checks_failed);
    return tests_ran > 0 && checks_failed == 0 ? 0 : 1;
}
```

## Do not test in c
* The C standard library: `strlen`, `memcpy`, `strcmp`, `snprintf` truncation, `qsort`, `strtol`, `malloc`, `ckd_add`. Test your function that calls them: `parse_port` rejects `"0"` and `"70000"`, `total` returns `ORDER_OVERFLOW`.
* libpq: that `PQexec` runs SQL, that `PQconnectdb` connects, that Postgres enforces a `NOT NULL` you did not write. Test your repository SQL and your status mapping against the real Postgres in podman.
* libcurl: that `curl_easy_perform` sends a request or follows redirects. Test that your `http_get` returns `HTTP_URL_TOO_LONG` and forwards `X-Correlation-Id` to a local stub server.
* The compiler and CMake: `sizeof` a struct, struct padding, that `static` hides a symbol, that CTest runs a test.
* Trivial code: `x_destroy(nullptr)` being a no-op, getters on opaque types, `constexpr` constants, enum values.
* Do not `-Wl,--wrap` or stub a library symbol (`__wrap_PQexec`). Put the library behind a port struct you own and fake the port.

## Bad vs Good

### 1. Name the rule and assert the exact status
Bad
```c
static void test1(void) {
    uint16_t port = 0;
    CHECK(parse_port("70000", &port) != CONFIG_OK);
}
```
Good
```c
static void port_above_65535_is_invalid_so_the_service_refuses_to_start_on_a_wrong_port(void) {
    uint16_t port = 0;
    CHECK(parse_port("70000", &port) == CONFIG_INVALID);
}
```

### 2. assert disappears in the release build
Bad
```c
#include <assert.h>
int main(void) {
    int64_t out = 0;
    Item items[] = {{.cents = INT64_MAX}, {.cents = 1}};
    assert(total(items, 2, &out) == ORDER_OVERFLOW);
    return 0;
}
```
Good
```c
#include "check.h"

static void total_rejects_overflow_so_a_huge_cart_never_wraps_to_a_negative_charge(void) {
    int64_t out = 0;
    Item items[] = {{.cents = INT64_MAX}, {.cents = 1}};
    CHECK(total(items, 2, &out) == ORDER_OVERFLOW);
}

int main(void) {
    RUN(total_rejects_overflow_so_a_huge_cart_never_wraps_to_a_negative_charge);
    return check_report();
}
```

### 3. Fake the port you own, not the library
Bad
```c
PGresult *__wrap_PQexec(PGconn *conn, const char *query) {
    return fake_ok_result();
}

static void place_order(void) {
    CHECK(order_place(&service, order) == ORDER_OK);
}
```
Good
```c
typedef struct {
    char ids[8][37];
    size_t len;
} InMemoryOrders;

static RepoStatus in_memory_save(void *ctx, const Order *order) {
    InMemoryOrders *orders = ctx;
    if (orders->len == 8) return REPO_FULL;
    snprintf(orders->ids[orders->len++], sizeof orders->ids[0], "%s", order_id(order));
    return REPO_OK;
}

static void placed_order_is_saved_so_it_survives_a_restart(void) {
    InMemoryOrders orders = {0};
    OrderService service = {.repo = {.ctx = &orders, .save = in_memory_save}};
    Order *order = an_order_with_id("o-1");
    OrderStatus status = order_place(&service, order);
    CHECK(status == ORDER_OK);
    CHECK(orders.len == 1);
    CHECK_STR(orders.ids[0], "o-1");
    order_destroy(order);
}
```

### 4. Real Postgres, not a stand in
Bad
```c
static void finds_overdue(void) {
    sqlite3 *db = nullptr;
    sqlite3_open(":memory:", &db);
    CHECK(invoice_repo_count_overdue_sqlite(db, "2026-02-01") == 0);
}
```
Good
```c
static void overdue_skips_paid_invoices_so_paid_customers_get_no_reminder(PGconn *db) {
    exec_ok(db, "truncate invoices");
    exec_ok(db, "insert into invoices (id, due, paid) values "
                "('paid', '2026-01-01', true), ('late', '2026-01-01', false)");
    InvoiceIds ids = {0};
    RepoStatus status = invoice_repo_overdue(db, "2026-02-01", &ids);
    CHECK(status == REPO_OK);
    CHECK(ids.len == 1);
    CHECK_STR(ids.items[0], "late");
}
```
`main` opens one `PGconn` with `PQconnectdb(getenv("TEST_DATABASE_URL"))`, fails when `PQstatus` is not `CONNECTION_OK`, and passes it to each test.

### 5. Inject the clock
Bad
```c
static void token_expires(void) {
    Token token = token_issue();
    sleep(61);
    CHECK(token_is_expired(&token));
}
```
Good
```c
static int64_t fixed_now(void *ctx) {
    return *(const int64_t *)ctx;
}

static void token_expires_after_sixty_seconds_so_stolen_tokens_stop_working(void) {
    int64_t now = 1767268800;
    Clock clock = {.ctx = &now, .now_unix = fixed_now};
    Token token = token_issue(&clock);
    now += 61;
    CHECK(token_is_expired(&token, &clock));
}
```

### 6. Property test with a seed you can replay
Bad
```c
static void split_works(void) {
    srand((unsigned)time(nullptr));
    int64_t shares[3];
    int64_t total = rand() % 10000;
    CHECK(split_bill(total, 3, shares) == BILL_OK);
}
```
Good
```c
static void shares_always_add_up_to_the_bill_so_no_cent_is_lost_or_invented(void) {
    uint64_t seed = test_seed();
    Rng rng = rng_new(seed);
    for (int i = 0; i < 1000 && checks_failed == 0; i++) {
        int64_t total = rng_range(&rng, 0, 100000000);
        size_t people = (size_t)rng_range(&rng, 1, 50);
        int64_t shares[50] = {0};
        CHECK(split_bill(total, people, shares) == BILL_OK && sum(shares, people) == total);
    }
    if (checks_failed > 0) fprintf(stderr, "replay with TEST_SEED=%" PRIu64 "\n", seed);
}
```

### 7. Golden file for a big output
Bad
```c
static void receipt(void) {
    char out[4096];
    receipt_render(two_item_order(), out, sizeof out);
    CHECK(strstr(out, "Total") != nullptr);
}
```
Good
```c
static void receipt_matches_the_approved_layout_so_printed_receipts_never_shift_columns(void) {
    char out[4096];
    size_t len = 0;
    RenderStatus status = receipt_render(two_item_order(), out, sizeof out, &len);
    CHECK(status == RENDER_OK);
    CHECK(golden_match("tests/golden/receipt_two_items.txt", out, len));
}
```
`golden_match` in `tests/support/golden.c` compares with `memcmp`, prints the path when the bytes differ, and writes the file instead when `UPDATE_GOLDEN=1`.

### 8. Fuzz target
Bad
```c
int LLVMFuzzerTestOneInput(const uint8_t *data, size_t size) {
    char buf[256];
    memcpy(buf, data, size);
    Order *order = nullptr;
    order_parse(buf, strlen(buf), &order);
    return 0;
}
```
Good
```c
int LLVMFuzzerTestOneInput(const uint8_t *data, size_t size) {
    Order *order = nullptr;
    if (order_parse((const char *)data, size, &order) != ORDER_OK) return 0;
    char text[ORDER_MAX_TEXT];
    size_t len = 0;
    Order *again = nullptr;
    if (order_format(order, text, sizeof text, &len) != ORDER_OK) abort();
    if (order_parse(text, len, &again) != ORDER_OK || !order_equal(order, again)) abort();
    order_destroy(again);
    order_destroy(order);
    return 0;
}
```
```bash
clang -std=c23 -g -O1 -fsanitize=fuzzer,address,undefined -Isrc \
  fuzz/order_parse_fuzz.c src/order.c -o build/fuzz/order_parse_fuzz
./build/fuzz/order_parse_fuzz -max_total_time=60 fuzz/corpus/order_parse
```
Apple Clang ships no libFuzzer. On macOS use the Clang from LLVM.

### 9. Do not test the library
Bad
```c
static void curl_follows_redirects(void) {
    CURL *curl = curl_easy_init();
    curl_easy_setopt(curl, CURLOPT_URL, "https://shop.acme.io/old");
    curl_easy_setopt(curl, CURLOPT_FOLLOWLOCATION, 1L);
    CHECK(curl_easy_perform(curl) == CURLE_OK);
    curl_easy_cleanup(curl);
}
```
Good
```c
static void long_order_id_is_refused_so_the_url_is_never_cut_short(void) {
    HttpClient *client = http_client_for("http://localhost:8089");
    const char *long_id = repeat_char('a', 600);
    Buffer body = {0};
    HttpStatus status = orders_fetch(client, long_id, &body);
    CHECK(status == HTTP_URL_TOO_LONG);
    http_client_destroy(client);
}
```

### 10. Do not test the standard library
Bad
```c
static void qsort_sorts(void) {
    int values[] = {3, 1, 2};
    qsort(values, 3, sizeof values[0], compare_int);
    CHECK(values[0] == 1);
    CHECK(strlen("abc") == 3);
}
```
Good
```c
static void express_orders_ship_before_older_standard_orders_so_paid_speed_is_honoured(void) {
    Pick picks[] = {
        {.id = "standard-old", .shipping = SHIPPING_STANDARD, .placed_at = 100},
        {.id = "express-new", .shipping = SHIPPING_EXPRESS, .placed_at = 200},
    };
    pick_queue_sort(picks, 2);
    CHECK_STR(picks[0].id, "express-new");
}
```

### 11. Wait for the condition, not a fixed time
Bad
```bash
podman run -d --name orders-db -e POSTGRES_PASSWORD=test -p 5432:5432 postgres:18
sleep 5
ctest --preset release -L integration
```
Good
```bash
#!/usr/bin/env bash
set -euo pipefail
name="orders-it-$$"
podman run -d --rm --name "$name" -e POSTGRES_PASSWORD=test -p 127.0.0.1::5432 postgres:18 >/dev/null
trap 'podman rm -f "$name" >/dev/null' EXIT
deadline=$((SECONDS + 60))
until podman exec "$name" pg_isready -h 127.0.0.1 -U postgres >/dev/null 2>&1; do
  [ "$SECONDS" -lt "$deadline" ] || { echo "ERROR: postgres not ready in 60s" >&2; exit 1; }
  sleep 1
done
podman exec -i "$name" psql -U postgres -v ON_ERROR_STOP=1 < db/schema.sql
port="$(podman port "$name" 5432 | cut -d: -f2)"
export TEST_DATABASE_URL="postgresql://postgres:test@127.0.0.1:$port/postgres"
ctest --preset release -L integration --no-tests=error
```
The `-h 127.0.0.1` matters: the image runs a socket only server while it initializes, so a socket check passes too early.

### 12. Test data builder
Bad
```c
static void brazil_tax(void) {
    OrderInput input = {.id = "o-1", .customer_id = "c-1", .street = "Main St", .city = "Porto Alegre", .country = "BR",
                        .zip = "90000-000", .items = {{.sku = "pen", .cents = 500}}, .item_count = 1, .coupon = ""};
    CHECK(import_tax(&input) == 300);
}
```
Good
```c
static OrderInput an_order(void) {
    return (OrderInput){.id = "o-1", .country = "US", .items = {{.sku = "pen", .cents = 500}}, .item_count = 1};
}

static void orders_to_brazil_pay_sixty_percent_import_tax_so_customs_never_holds_the_box(void) {
    OrderInput input = an_order();
    input.country = "BR";

    CHECK(import_tax(&input) == 300);
}
```

