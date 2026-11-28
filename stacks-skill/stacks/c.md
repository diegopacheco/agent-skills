# c stack

## Stack
* C23 (`-std=c23`)
* Clang 23.x or GCC 16.x
* CMake 4.4.x with `CMakePresets.json`, Ninja
* libcurl for HTTP, libpq for Postgres
* CTest with plain test executables, no test framework
* clang-format, clang-tidy, AddressSanitizer and UndefinedBehaviorSanitizer

## Build mode
* Debug builds with `-fsanitize=address,undefined` are fine while testing and troubleshooting.
* Once the app is done and working, everything must be in release mode: `cmake --preset release`, `cmake --build --preset release`, `ctest --preset release`.
* Every script (build, run, start, test, install) must use the release preset. No script may use a debug build.
* If a debug build was used, delete its build folder (`build/debug`) before finishing.
* Warnings are errors in every preset: `-Wall -Wextra -Wpedantic -Wconversion -Wshadow -Wswitch-enum -Werror`.

## Idiomatic C
* Every fallible function returns a status `enum` and writes its result through an out parameter. Callers always check it. Mark these functions `[[nodiscard]]`.
* Use C23: `nullptr`, `bool`, `constexpr` constants, `[[nodiscard]]`, `[[maybe_unused]]`, `typeof`, `<stdckdint.h>` for checked arithmetic. No `NULL`, no `#define` for constants.
* Every resource has one owner and a pair of functions: `x_create` and `x_destroy`. `x_destroy(nullptr)` is a no-op.
* Use a single `goto cleanup` exit when a function acquires more than one resource.
* Hide struct layouts behind opaque types in the header (`typedef struct Order Order;`). The fields live in the `.c` file.
* Functions and globals that are not part of the header are `static`.
* `const` on every pointer parameter that is not written.
* Pass arrays as a pointer and a length (`const Item *items, size_t len`). Use `size_t` for sizes and `<stdint.h>` types for fixed widths.
* No `strcpy`, `strcat`, `sprintf`, `gets` or `atoi`. Use `snprintf`, `memcpy` with a checked length and `strtol` with error checks.
* No VLAs and no mutable globals.
* One header per module with include guards or `#pragma once`. Headers include only what they use.
* Run `clang-format`, `clang-tidy` and the sanitizer test run before saying it is done.

## Principles in C
* Separation of concerns: one module (a `.h` and a `.c`) per concern: `http`, `order`, `order_repo`, `config`, `log`. `order.c` does not include `curl.h` or `libpq-fe.h`.
* DRY: shared logic goes into a function in the owning module. No `util.c`.
* Interfaces: a struct of function pointers plus a `void *ctx` at every boundary. Services take that struct, so tests pass in a fake.

## Centralization rules in C
* Logging: one `log` module is the only place that writes logs. It writes one JSON line per entry to `stderr` and always adds the common fields from a `thread_local` request context: correlation id, request path, user id and service name. The entry point reads or creates `X-Correlation-Id` and sets the context. The `http` module forwards the header on every call. No `printf` or `fprintf` for logs anywhere else.
* HTTP client: one `HttpClient` wrapping a libcurl handle with base URL, timeouts and headers, created once in `main`. Never `curl_easy_init` in feature code.
* Config: one `Config` struct loaded once in `main` and passed down. No `getenv` outside the `config` module.
* Errors: one status `enum` per module, one place maps them to exit codes or HTTP status.
* Database: one `PGconn` (or pool) opened in `main` and passed to repositories.
* Time: a `Clock` struct of function pointers injected where time matters.

## Bad vs Good

### 1. Status codes
Bad
```c
int parse_port(const char *s) {
    return atoi(s);
}
```
Good
```c
typedef enum { CONFIG_OK, CONFIG_MISSING, CONFIG_INVALID } ConfigStatus;

[[nodiscard]] ConfigStatus parse_port(const char *s, uint16_t *out) {
    if (s == nullptr) return CONFIG_MISSING;
    char *end = nullptr;
    errno = 0;
    long value = strtol(s, &end, 10);
    if (errno != 0 || *end != '\0' || value < 1 || value > UINT16_MAX) return CONFIG_INVALID;
    *out = (uint16_t)value;
    return CONFIG_OK;
}
```

### 2. Opaque types
Bad
```c
typedef struct {
    char id[37];
    int64_t cents;
    int status;
} Order;
```
Good
```c
typedef struct Order Order;

[[nodiscard]] OrderStatus order_create(const char *id, int64_t cents, Order **out);
int64_t order_total(const Order *order);
void order_destroy(Order *order);
```
```c
struct Order {
    char id[37];
    int64_t cents;
};
```

### 3. Cleanup on every path
Bad
```c
char *load(const char *path) {
    FILE *f = fopen(path, "rb");
    char *buf = malloc(4096);
    if (fread(buf, 1, 4096, f) == 0) return nullptr;
    fclose(f);
    return buf;
}
```
Good
```c
[[nodiscard]] LoadStatus load(const char *path, char **out, size_t *len) {
    LoadStatus status = LOAD_IO;
    char *buf = nullptr;
    FILE *f = fopen(path, "rb");
    if (f == nullptr) goto cleanup;
    buf = malloc(MAX_FILE);
    if (buf == nullptr) {
        status = LOAD_NO_MEMORY;
        goto cleanup;
    }
    *len = fread(buf, 1, MAX_FILE, f);
    if (ferror(f)) goto cleanup;
    *out = buf;
    buf = nullptr;
    status = LOAD_OK;
cleanup:
    free(buf);
    if (f != nullptr) fclose(f);
    return status;
}
```

### 4. Bounded strings
Bad
```c
char url[64];
sprintf(url, "%s/orders/%s", base, id);
```
Good
```c
char url[256];
int n = snprintf(url, sizeof url, "%s/orders/%s", base, id);
if (n < 0 || (size_t)n >= sizeof url) return HTTP_URL_TOO_LONG;
```

### 5. Constants
Bad
```c
#define MAX_ITEMS 100
#define TIMEOUT 5
```
Good
```c
constexpr size_t max_items = 100;
constexpr long timeout_seconds = 5;
```

### 6. Enums and exhaustive switch
Bad
```c
int fee(int kind) {
    if (kind == 1) return 20;
    return 5;
}
```
Good
```c
typedef enum { SHIPPING_STANDARD, SHIPPING_EXPRESS } Shipping;

int fee(Shipping kind) {
    switch (kind) {
    case SHIPPING_STANDARD: return 5;
    case SHIPPING_EXPRESS: return 20;
    }
    unreachable();
}
```

### 7. Pointer and length with const
Bad
```c
long total(Item items[], int n) {
    long sum = 0;
    for (int i = 0; i < n; i++) sum += items[i].cents;
    return sum;
}
```
Good
```c
[[nodiscard]] OrderStatus total(const Item *items, size_t len, int64_t *out) {
    int64_t sum = 0;
    for (size_t i = 0; i < len; i++) {
        if (ckd_add(&sum, sum, items[i].cents)) return ORDER_OVERFLOW;
    }
    *out = sum;
    return ORDER_OK;
}
```

### 8. Private by default
Bad
```c
int request_count = 0;

char *trim(char *s) {
    return s;
}
```
Good
```c
static char *trim(char *s) {
    return s;
}
```

### 9. Logging
Bad
```c
printf("order %s created\n", order_id);
```
Good
```c
typedef struct {
    char correlation_id[64];
    char path[256];
    char user_id[64];
} LogContext;

static thread_local LogContext current;
static const char *service_name = "app";

void log_init(const char *service) {
    service_name = service;
}

void log_set_context(const LogContext *ctx) {
    current = *ctx;
}

const char *log_correlation_id(void) {
    return current.correlation_id;
}

void log_info(const char *message, const char *key, const char *value) {
    fprintf(stderr,
            "{\"level\":\"info\",\"service\":\"%s\",\"correlation_id\":\"%s\",\"path\":\"%s\",\"user_id\":\"%s\",\"msg\":\"%s\",\"%s\":\"%s\"}\n",
            service_name, current.correlation_id, current.path, current.user_id, message, key, value);
}
```
```c
log_info("order created", "order_id", order_id);
```

### 10. Centralized HTTP client
Bad
```c
RatesStatus fetch_rate(const char *currency) {
    CURL *curl = curl_easy_init();
    char url[256];
    snprintf(url, sizeof url, "https://rates.internal/rates/%s", currency);
    curl_easy_setopt(curl, CURLOPT_URL, url);
    curl_easy_perform(curl);
    return RATES_OK;
}
```
Good
```c
struct HttpClient {
    CURL *curl;
    char base_url[256];
    long timeout_seconds;
};

[[nodiscard]] HttpStatus http_get(HttpClient *client, const char *path, Buffer *body) {
    char url[512];
    int n = snprintf(url, sizeof url, "%s%s", client->base_url, path);
    if (n < 0 || (size_t)n >= sizeof url) return HTTP_URL_TOO_LONG;
    char header[128];
    snprintf(header, sizeof header, "X-Correlation-Id: %s", log_correlation_id());
    struct curl_slist *headers = curl_slist_append(nullptr, header);
    curl_easy_reset(client->curl);
    curl_easy_setopt(client->curl, CURLOPT_URL, url);
    curl_easy_setopt(client->curl, CURLOPT_HTTPHEADER, headers);
    curl_easy_setopt(client->curl, CURLOPT_TIMEOUT, client->timeout_seconds);
    curl_easy_setopt(client->curl, CURLOPT_WRITEFUNCTION, buffer_append);
    curl_easy_setopt(client->curl, CURLOPT_WRITEDATA, body);
    CURLcode rc = curl_easy_perform(client->curl);
    curl_slist_free_all(headers);
    return rc == CURLE_OK ? HTTP_OK : HTTP_FAILED;
}
```

### 11. Interface at the boundary
Bad
```c
OrderStatus order_place(PGconn *db, const Order *order) {
    PQexec(db, "insert into orders values (...)");
    return ORDER_OK;
}
```
Good
```c
typedef struct {
    void *ctx;
    RepoStatus (*save)(void *ctx, const Order *order);
} OrderRepository;

typedef struct {
    OrderRepository repo;
} OrderService;

[[nodiscard]] OrderStatus order_place(const OrderService *service, const Order *order) {
    return service->repo.save(service->repo.ctx, order) == REPO_OK ? ORDER_OK : ORDER_SAVE_FAILED;
}
```

### 12. Configuration
Bad
```c
PGconn *db_open(void) {
    return PQconnectdb(getenv("DATABASE_URL"));
}
```
Good
```c
typedef struct {
    char database_url[512];
    uint16_t port;
} Config;

[[nodiscard]] ConfigStatus config_load(Config *out) {
    const char *url = getenv("DATABASE_URL");
    if (url == nullptr) return CONFIG_MISSING;
    int n = snprintf(out->database_url, sizeof out->database_url, "%s", url);
    if (n < 0 || (size_t)n >= sizeof out->database_url) return CONFIG_INVALID;
    return parse_port(getenv("PORT"), &out->port);
}
```

### 13. Checked arithmetic
Bad
```c
int64_t total = price * quantity;
```
Good
```c
int64_t total = 0;
if (ckd_mul(&total, price, quantity)) return ORDER_OVERFLOW;
```

### 14. Tests that say why
Bad
```c
int main(void) {
    assert(fee(1) == 20);
}
```
Good
```c
static void express_costs_more_for_next_day_delivery(void) {
    assert(fee(SHIPPING_EXPRESS) == 20);
}

static void total_rejects_overflow_instead_of_wrapping(void) {
    Item items[] = {{.cents = INT64_MAX}, {.cents = 1}};
    int64_t out = 0;
    assert(total(items, 2, &out) == ORDER_OVERFLOW);
}

int main(void) {
    express_costs_more_for_next_day_delivery();
    total_rejects_overflow_instead_of_wrapping();
    return 0;
}
```
```cmake
add_executable(order_test tests/order_test.c)
target_link_libraries(order_test PRIVATE order)
add_test(NAME order_test COMMAND order_test)
```

### 15. Release scripts
Bad
```bash
cc *.c -o app
./app
```
Good
```bash
cmake --preset release
cmake --build --preset release
ctest --preset release
./build/release/app
```
