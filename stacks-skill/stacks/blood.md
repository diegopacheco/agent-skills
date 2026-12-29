# blood stack

## Stack
* Blood 0.0.26, pinned with `toolchain: "0.0.26"` in `package.blood`
* Clang 16 or newer to link native binaries (Xcode Command Line Tools on macOS)
* `http` for REST APIs and HTTP clients
* `sql` with `sql.sqlite` for persistence, a SQLite engine written in Blood
* `log` for structured JSON logs over `std.Log`
* `@derive(std.Json)` for JSON
* `std.tasks` for structured concurrency
* `blood test` and `verify` for tests
* `blood check` and `blood lint` for static checks

Every package above ships with Blood and uses `source: .Blood`, so there is no third party library.

## Before you start
* Blood is pre-alpha. Every release can break code before 1.0. Tell the user this once before starting a new project with it.
* Blood's TLS and cryptography are unaudited. In production, put Caddy or nginx in front of the service to handle TLS.
* Use `sql.pg` only when the user asks for Postgres. Its login uses that same unaudited cryptography.
* Runs on macOS 15+ on Apple Silicon, Linux x86-64 and Linux arm64. Windows is experimental.
* Most agents learned little Blood. Read `blood guide language`, `blood guide effects` and `blood guide traps` before writing code, and look up a signature with `blood map --sig 'std.text.*'` or `blood show http.ServeOptions`. Never guess a name.
* Install: download the archive for your system and `SHA256SUMS.txt` from the `anomalyco/blood` GitHub releases, check the sum, and keep `blood` and `std-store` in the same folder. `blood update` moves to a newer release, and `blood rewrite --to X.Y.Z` migrates the code.

## Build mode
* `blood build -o bin/app` makes a release binary. `--dev` is only for troubleshooting.
* Every script runs `bin/app`. No script may use `--dev`.
* `build.sh` runs `blood check`, `blood lint`, `blood test` and `blood build` in that order and stops at the first failure.
* Commit `package.lock`. Keep `.blood/` and `bin/` out of Git.

## Manifest
`blood pkg add http` prints the `Dep` and `Grant` lines a package needs and changes nothing. Read them, paste them, then run `blood pkg lock`.
```blood
Package {
    name: "shop"
    version: "0.1.0"
    entry: "shop.main"
    toolchain: "0.0.26"
    deps: [
        Dep { name: "http", source: .Blood, caps: [.Clock, .Fs, .Net, .Process, .Random, .Scheduler] }
        Dep { name: "log", source: .Blood, caps: [.Clock, .Env, .Fs, .Stdio] }
        Dep { name: "sql", source: .Blood, caps: [.Clock] }
        Dep { name: "sql.sqlite", source: .Blood, caps: [.Clock, .Fs, .Stdio] }
    ]
    test_deps: [Dep { name: "verify", source: .Blood }]
    grants: [
        Grant { via: ["http", "schedule"], caps: [.Clock] }
        Grant { via: ["http", "tls"], caps: [.Fs] }
        Grant { via: ["http", "tls.io"], caps: [.Fs, .Net] }
        Grant { via: ["sql.sqlite", "bsqlite"], caps: [.Clock, .Fs, .Stdio] }
    ]
}
```

## Idiomatic Blood
* `struct` and `enum` for data, `service` for a boundary, `layer` for one implementation of it.
* A function lists what it uses with `needs { .. }` and how it fails with `fails { .. }`. Both come after the return type.
* Only `main` and tests call `provide { .. }` with `std.sys.Host`. Every other function declares `needs`.
* Errors are an `enum` with one variant per case. Use `?` to pass a failure on, `??` for a default, `try { .. } catch { .. }` to translate it.
* Never hide a failure with a default that looks like real data, such as `?? 0` for a port.
* A trap stops the whole process with status 101. On request data use calls that return: `v.get_view(i)`, `std.num.parse_u64`, `Percent.check(n)`, `checked_add`. Never `v[i]` or `Percent(n)`.
* `type Percent = u64 where self <= 100` for numbers with a range. The compiler proves the range only over unsigned types.
* Parameters borrow by default. Write `mut` to change one and `move` to take it. Do not add `.clone()` before the compiler asks for it.
* `get_view` to read from a `Map` or `Vec`. `get` clones.
* Comprehensions to build a `Vec`: `[x.name.clone() for x in xs if x.ok]`.
* `match` names every variant. No `_` arm on your own enums, so a new variant breaks the build.
* `std.SecureMap` when users choose the keys. `Map` has a predictable hash.
* `scope`, `all` and `race` for tasks, and `with_timeout` on every wait. No task outlives its scope.
* `pub` on exports and exported fields, `priv` on file helpers.
* No `;` at the end of a line, no `as`, no `+` on strings. Use `x.to_u64()` and `"$name"`.
* `blood check` and `blood lint` print 0 findings before saying it is done.

## Principles in Blood
* Separation of concerns: `api.blood` has the HTTP service, `service.blood` the rules, `repository.blood` the SQL, `main.blood` only wires layers. No `sql"..."` outside the repository and no `http` types in the service, except one `impl http.Status` next to the error enum.
* DRY: shared logic is a function in the file that owns the type. No `util` or `common` package.
* Interfaces: a `service` at every boundary (`OrderRepository`, `Rates`). Tests provide another `layer`.

## Centralization rules in Blood
* Logging: `main` provides `log.Stderr(.{ format: .Json })` once, over `std.Log.Null`, with `log.With` for the service name. The API layer adds the correlation id with another `log.With`. All code calls `std.Log.info` and `std.Log.error`. No `std.sys.Stdio.eprintln` outside `main` and no `dbg`.
* HTTP client: one `layer` per external service, with base URL, timeout and error mapping. No `http.Client.execute` anywhere else.
* Config: one `Config.from_env()` called in `main`. No `std.sys.Env.var` anywhere else.
* Errors: one enum per module, and one `impl http.Status` maps it to status codes.
* Database: `main` provides `sql.sqlite.Open` once. Migrations are a `sql.Migration` list run by `sql.migrate` at startup.
* Time: `needs { std.sys.Clock }`. Tests provide `std.sys.Clock.Fixed`.

## Bad vs Good

### 1. Config that fails at startup
Bad
```blood
pub fn port() -> u64 needs { std.sys.Env } {
    std.num.parse_u64(std.sys.Env.var("PORT") ?? "") ?? 0
}
```
Good
```blood
@derive(Eq, Show)
pub enum ConfigError { Missing(str), Invalid(str) }

pub fn Config.from_env() -> Config needs { std.sys.Env } fails { ConfigError } {
    let raw = required("PORT")?
    let port = std.num.parse_u64(raw) ?? fail ConfigError.Invalid("PORT")
    if port == 0 || port > 65535 { fail ConfigError.Invalid("PORT") }
    Config { port: port.to_u16(), database: required("DATABASE_PATH")? }
}

fn required(name: str) -> str needs { std.sys.Env } fails { ConfigError } {
    std.sys.Env.var(name) ?? fail ConfigError.Missing(name.clone())
}
```
The bad version starts on port 0 when the variable is missing.

### 2. States that cannot contradict
Bad
```blood
pub struct Payment { pub paid: bool, pub refunded: bool, pub reason: Option<str> }
```
Good
```blood
@derive(Eq, Show)
pub enum Payment {
    Pending
    Paid { at: i64 }
    Refunded { at: i64, reason: str }
}
```

### 3. Enums over strings
Bad
```blood
pub fn fee(kind: str) -> u64 { if kind == "express" { 2000 } else { 500 } }
```
Good
```blood
@derive(Copy, Eq, Show)
pub enum Shipping { Standard, Express }

pub fn Shipping.fee(kind: Shipping) -> u64 {
    match kind {
        .Standard => 500
        .Express => 2000
    }
}
```
With strings, a typo such as `"exprès"` pays the standard fee. The `match` stops the build when a variant is added.

### 4. Numbers that carry their range
Bad
```blood
pub fn discounted(cents: i64, off: i64) -> i64 { cents - cents * off / 100 }
```
Good
```blood
pub type Percent = u64 where self <= 100

pub fn discounted(cents: u64, off: Percent) -> u64
    requires cents <= 1_000_000_000
    ensures { result => result <= cents } {
    cents - cents * off / 100
}
```
The bad version gives a negative price for 150 percent. Check outside values with `Percent.check(n)`, which returns an `Option`.

### 5. Strong IDs
Bad
```blood
pub fn transfer(from: i64, to: i64, cents: i64) -> str
```
Good
```blood
@derive(Copy, Eq, Show)
pub struct AccountId { pub value: i64 }

pub fn transfer(from: AccountId, to: AccountId, cents: u64) -> str
```

### 6. A trap takes the server down
Bad
```blood
pub fn first_item(orders: [Order]) -> str { orders[0].item.clone() }
```
Good
```blood
pub fn first_item(orders: [Order]) -> Option<str> {
    if orders.is_empty() { .None } else { .Some(orders[0].item.clone()) }
}
```
An index outside the slice traps, and a trap ends the process with every open request.

### 7. SQL values are bound
Bad
```blood
pub fn find(name: str) -> Vec<Order> needs { sql.Db } fails { sql.Error } {
    sql.query_as<Order>("SELECT id, item, cents FROM orders WHERE item = '$name'", [])?
}
```
Good
```blood
pub service OrderRepository {
    fn find(id: i64) -> Option<Order> fails { sql.Error }
    fn insert(draft: Order.Draft) -> Order fails { sql.Error }
}

pub layer OrderRepository.Sqlite: OrderRepository needs { sql.Db } {
    fn find(id: i64) -> Option<Order> fails { sql.Error } {
        sql"SELECT id, item, cents FROM orders WHERE id = $id".query_opt<Order>()?
    }

    fn insert(draft: Order.Draft) -> Order fails { sql.Error } {
        sql"INSERT INTO orders(item, cents) VALUES(${draft.item}, ${draft.cents}) RETURNING id, item, cents".returning_one<Order>()?
    }
}
```
Inside `sql"..."` a `$id` becomes a bound parameter. Inside a plain string it is pasted into the SQL, which is an injection.

### 8. Errors that say what happened
Bad
```blood
pub fn place(draft: Order.Draft) -> Option<Order>
```
Good
```blood
@derive(Copy, Eq, Show)
pub enum OrderError { BlankItem, BadAmount, Missing, Storage }

impl http.Status for OrderError {
    fn status(e: Self) -> u16 {
        match e {
            .BlankItem | .BadAmount => 400
            .Missing => 404
            .Storage => 500
        }
    }
}
```

### 9. Rules live in the service
Bad
```blood
fn place(draft: Order.Draft) -> Order fails { sql.Error } {
    sql"INSERT INTO orders(item, cents) VALUES(${draft.item}, ${draft.cents}) RETURNING id, item, cents".returning_one<Order>()?
}
```
Good
```blood
fn storage_failed(e: sql.Error) -> OrderError needs { std.Log } {
    let detail = "$e"
    std.Log.error("storage failed", [.Str("error", detail)])
    .Storage
}

pub fn checked(draft: Order.Draft) -> Order.Draft fails { OrderError } {
    let item = draft.item.trim().clone()
    if item.is_empty() { fail OrderError.BlankItem }
    if draft.cents <= 0 { fail OrderError.BadAmount }
    Order.Draft { item, cents: draft.cents }
}

pub layer OrderService.Live: OrderService needs { OrderRepository, std.Log } {
    fn get(id: i64) -> Order fails { OrderError } {
        let found = try { OrderRepository.find(id)? } catch { e => fail storage_failed(e) }
        found ?? fail OrderError.Missing
    }

    fn place(draft: Order.Draft) -> Order fails { OrderError } {
        let ready = checked(draft)?
        let order = try { OrderRepository.insert(ready)? } catch { e => fail storage_failed(e) }
        std.Log.info("order placed", [.Int("order_id", order.id)])
        order
    }
}
```

### 10. The API comes from one definition
Bad
```blood
fn handle(mut req: http.Request) -> http.Response {
    match req.route_id {
        1 => http.Response.text(200, "{\"id\": 1}")
        _ => http.Response.text(200, "not found")
    }
}
```
Good
```blood
@derive(http.Api)
pub service OrderApi {
    @http.get(path: "/orders/{id}")
    fn get(id: i64) -> Order fails { OrderError }

    @http.post(path: "/orders", status: 201)
    @http.body(draft)
    @http.headers(correlation_id: "X-Correlation-Id")
    fn place(draft: Order.Draft, correlation_id: str) -> Order fails { OrderError }
}

pub layer OrderApi.Live: OrderApi needs { OrderRepository, std.Log } {
    fn get(id: i64) -> Order fails { OrderError } {
        provide { OrderService.Live } { OrderService.get(id)? }
    }

    fn place(draft: Order.Draft, correlation_id: str) -> Order fails { OrderError } {
        provide { log.With([log.OwnedField.str("correlation_id", correlation_id)]), OrderService.Live } {
            OrderService.place(draft)?
        }
    }
}
```
`@derive(http.Api)` writes the router and a typed client. A missing header or a bad body gets a 4xx before your code runs. The correlation id lands on every log line of the request.

### 11. One client per external service
Bad
```blood
let rate = http.Client.execute(http.ClientRequest.get("https://rates.local/rates/EUR"))?.json<Rate>()?
```
Good
```blood
pub service Rates {
    fn rate(currency: str) -> Rate fails { RatesError }
}

pub layer Rates.Http(base: str): Rates needs { http.Client } {
    fn rate(currency: str) -> Rate fails { RatesError } {
        let request = http.ClientRequest.get("$base/rates/$currency")
            .with_timeout(http.ClientTimeout { total_ms: 2_000 })
        try { http.Client.execute(request)?.filter_status_ok()?.json<Rate>()? } catch { _ => fail RatesError.Unavailable }
    }
}
```

### 12. Comprehensions
Bad
```blood
pub fn items_over(orders: [Order], limit: i64) -> Vec<str> {
    let names: Vec<str> = []
    for order in orders {
        if order.cents > limit { names.push(order.item.clone()) }
    }
    names
}
```
Good
```blood
pub fn items_over(orders: [Order], limit: i64) -> Vec<str> {
    [order.item.clone() for order in orders if order.cents > limit]
}
```

### 13. Time is a service
Bad
```blood
pub fn stamp(name: str) -> str {
    provide { std.sys.Host } { "$name-${std.sys.Clock.now()}" }
}
```
Good
```blood
pub fn stamp(name: str) -> str needs { std.sys.Clock } { "$name-${std.sys.Clock.now()}" }
```
The compiler refuses a hidden `provide { std.sys.Host }` outside `main` and tests. Declare the clock and let the caller choose it.

### 14. main only wires
Bad
```blood
pub fn main() fails { std.sys.IoError, http.RouteConflict } {
    provide { std.sys.Host, OrderApi.Live, OrderApi.Http.App } { http.serve(8080)? }
}
```
Good
```blood
pub fn main() -> u8 fails { std.sys.IoError, http.RouteConflict, sql.Error } {
    provide { std.sys.Host } {
        let config = try { Config.from_env()? } catch { e => { std.sys.Stdio.eprintln("config: $e"); return 1 } }
        provide {
            std.Log.Null,
            log.Stderr(.{ format: .Json }),
            log.With([log.OwnedField.str("service", "shop")]),
            sql.sqlite.Open(config.database, .{}),
            OrderRepository.Sqlite,
            OrderApi.Live,
            OrderApi.Http.App,
        } {
            migrate()?
            let listener = http.listen(config.port)?
            defer { std.sys.Net.close(move listener) ?? () }
            let signals = std.sys.Signals.open([.Int, .Term])?
            defer signals.close() ?? ()
            std.Log.info("listening", [.Uint("port", config.port.to_u64())])
            http.serve_on_signals(listener, signals, http.ServeOptions {}, { _ => .Continue })?
        }
        0
    }
}
```
The good version reads the config first, migrates, and finishes open requests on Ctrl-C or SIGTERM. In a container, use `http.listen_on(http.ANY_ADDR, config.port)`, because `http.listen` only accepts connections from the same machine.
