# integration tests

## What it is
An integration test runs your code against the real thing it talks to: your Postgres in a container, your Kafka, your Redis, your HTTP handler through a real HTTP call. It checks the code you wrote at the boundary: the SQL, the migration, the serializer config, the route, the retry.

It answers one question: does my code work with the real database, queue or HTTP server it talks to?

## When to write it
| Layer | Use | What to test |
|---|---|---|
| `frontend` | yes | a feature wired end to end in the browser runtime: component, TanStack Query, router and the API client against a local stub server. Never a real backend |
| `backend` | core | every repository query on real Postgres, every handler through a real HTTP call, transactions, locks, the error mapping to `ProblemDetail`, the outbound client against a local stub of the third party |
| `devops` | yes | a container image starts and answers `/health/ready`, a bash script against a temp directory, `tofu test` with `command = apply` against a local provider such as a podman registry |
| `data` | core | every query, view, function, constraint and migration (up and down) on real Postgres, a pipeline step from input table to output table, data quality as plain SQL asserts |

## When not to write it
* The rule has no IO. A unit test catches the bug faster.
* You would only prove the framework works: Hibernate saves an entity, Spring maps a route, Postgres enforces a `NOT NULL` you did not write.
* The dependency is a third party service you do not own. Fake it at the HTTP level with a local stub, or use a contract test.
* The test needs the whole system and a user journey. That is an e2e test.

## Rules
* Run the real engine in a container with the same major version as production: `postgres:18`, not H2 or SQLite.
* Start the container once per suite and reuse it. Each test owns its rows: unique ids per test, or a transaction rolled back at the end.
* Containers stop when the tests end: the test script that starts a container stops it in a `trap '...' EXIT` set right after the start, so it stops on pass, fail and Ctrl-C. Never start a test container with `--restart always` or `unless-stopped` and leave it running. After the run, `podman ps` shows no test container.
* Apply the real migrations before the tests. Never create the schema by hand in the test.
* Test the query result, not the SQL text. Insert the rows that make the edge, run the code, assert the exact rows that come back.
* Test the down migration too: up, down, up again on an empty database.
* Call HTTP handlers through a real socket on a random port. Assert the exact status, the exact body and the content type.
* Fake third party APIs with a local stub server. Never call them for real.
* Wait for a condition with a timeout. Never `sleep`.
* Integration tests live in their own folder or name pattern (`*IT`, `tests/integration`) and run with `test-integration.sh`, which needs podman and fails at 0 tests.
* Data quality checks are plain SQL that return the bad rows. The test fails when a check returns any row.

## Tools per stack
| Stack | Tool | Command |
|---|---|---|
| `java` | JUnit 6.1.x, Testcontainers 2.x, Spring Boot Test 4.2.0 | `mvn verify` (Failsafe runs `*IT`) |
| `kotlin` | Kotest 6.1.x, Testcontainers 2.x, Spring Boot Test 4.2.0 | `./gradlew test --tests '*IT'` |
| `scala` | ScalaTest 3.2.20 with testcontainers-scala | `sbt "testOnly *IT"` |
| `ts` | Vitest 4.x, Testing Library React 16.x, a local stub server | `bunx vitest run tests/integration` |
| `nodejs` | `node:test` with Testcontainers for Node | `node --test "test/integration/**/*.test.ts"` |
| `rust` | testcontainers crate with cargo-nextest | `cargo nextest run --test integration` |
| `go` | `testing` with testcontainers-go | `go test -tags integration ./...` |
| `python` | pytest 9.x with testcontainers-python 4.x | `uv run pytest tests/integration` |
| `c` | CTest executables with libpq against podman Postgres | `ctest --preset release -L integration` |
| `cpp` | GoogleTest 1.17.x with libpqxx against podman Postgres | `ctest --preset release -L integration` |
| `swift` | Swift Testing with a SwiftData store on disk and a local stub server | `swift test --filter IntegrationTests` |
| `blood` | `blood test` with `sql.sqlite.Memory` and `http.Call.Loopback` | `blood test --tag integration` |

For `c` and `cpp` the script starts Postgres first with `podman run -d --rm -p 55432:5432 -e POSTGRES_PASSWORD=test postgres:18` and waits for `pg_isready` before CTest runs.

## Bad vs Good

### Real Postgres, not an in-memory stand-in
Bad
```java
@SpringBootTest
class OrderRepositoryTest {
    @MockitoBean
    JdbcClient jdbc;

    @Test
    void findsOpenOrders() {
        when(jdbc.sql(anyString())).thenThrow(new IllegalStateException());
        assertThatThrownBy(() -> repository.openOrders()).isNotNull();
    }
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

    @Autowired
    OrderRepository orders;

    @Test
    void openOrdersSkipCancelledOnesSoTheWarehouseNeverPicksThem() {
        orders.save(anOrder().id("o-1").status(OPEN).build());
        orders.save(anOrder().id("o-2").status(CANCELLED).build());

        assertThat(orders.openOrders()).extracting(Order::id).containsExactly("o-1");
    }
}
```

### One container per suite, data per test
Bad
```go
func TestFindCustomer(t *testing.T) {
	db, _ := sql.Open("pgx", "postgres://shop:shop@staging.shop.acme.io:5432/shop")
	c, _ := NewStore(db).Find(context.Background(), "ana")
	if c.Name != "ana" {
		t.Fail()
	}
}
```
Good
```go
func TestEmailLookupIgnoresCaseSoReturningCustomersAreFound(t *testing.T) {
	ctx := context.Background()
	store := NewStore(testDB)
	id := insertCustomer(t, testDB, "Ana@Shop.io")

	got, err := store.FindByEmail(ctx, "ana@shop.io")

	if err != nil || got.ID != id {
		t.Fatalf("FindByEmail = %v, %v, want customer %s", got, err, id)
	}
}

func TestMain(m *testing.M) {
	ctx := context.Background()
	ctr, err := postgres.Run(ctx, "postgres:18",
		postgres.WithDatabase("shop"),
		postgres.WithUsername("shop"),
		postgres.WithPassword("shop"),
		postgres.BasicWaitStrategies(),
	)
	if err != nil {
		log.Fatal(err)
	}
	dsn, err := ctr.ConnectionString(ctx, "sslmode=disable")
	if err != nil {
		log.Fatal(err)
	}
	testDB = mustMigrate(dsn)
	code := m.Run()
	_ = testcontainers.TerminateContainer(ctr)
	os.Exit(code)
}
```

### Test the down migration
Bad
```python
def test_migrations(db: Connection) -> None:
    upgrade(db, "head")
    assert True
```
Good
```python
def test_every_migration_rolls_back_cleanly_so_a_bad_deploy_can_be_undone(pg_url: str) -> None:
    upgrade(pg_url, "head")
    downgrade(pg_url, "base")
    upgrade(pg_url, "head")

    assert table_names(pg_url) == ["customers", "invoices", "orders"]
```

### Data quality as plain SQL that returns the bad rows
Bad
```python
def test_orders_loaded(db: Connection) -> None:
    run_daily_load(db, day=date(2026, 3, 1))
    assert db.execute("SELECT count(*) FROM orders_daily").fetchone()[0] > 0
```
Good
```python
ORPHAN_LINES = """
SELECT l.id FROM order_lines_daily l
LEFT JOIN orders_daily o ON o.id = l.order_id
WHERE o.id IS NULL
"""


def test_daily_load_leaves_no_orphan_lines_so_revenue_reports_add_up(db: Connection) -> None:
    seed_orders(db, day=date(2026, 3, 1), orders=2, lines_per_order=3)

    run_daily_load(db, day=date(2026, 3, 1))

    assert db.execute(ORPHAN_LINES).fetchall() == []
```

### Call the handler through a real socket
Bad
```ts
test("create order", async () => {
  const req = { body: { sku: "pen", qty: 1 } } as Request;
  const res = { status: mock.fn(() => res), json: mock.fn() } as unknown as Response;
  await createOrder(req, res);
  assert.equal(res.status.mock.calls.length, 1);
});
```
Good
```ts
let pg: StartedPostgreSqlContainer;
let server: Server;
let baseUrl: string;

before(async () => {
  pg = await new PostgreSqlContainer("postgres:18").start();
  server = createApp(await connect(pg.getConnectionUri())).listen(0);
  baseUrl = `http://localhost:${(server.address() as AddressInfo).port}`;
});

after(async () => {
  server.close();
  await pg.stop();
});

test("zero quantity answers 400 problem json so the client shows the field error", async () => {
  const res = await fetch(`${baseUrl}/v1/orders`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ sku: "pen", qty: 0 }),
  });

  assert.equal(res.status, 400);
  assert.equal(res.headers.get("content-type"), "application/problem+json");
  assert.deepEqual((await res.json()).errors, [{ field: "qty", message: "must be at least 1" }]);
});
```
