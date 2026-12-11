# data layer

Load this file with the stack file when the code under test owns data: table schemas, migrations, SQL queries and views, ETL jobs, streaming consumers and producers, data quality checks and the schemas of events other systems read. SQL has no line coverage, so every piece of SQL you wrote is proven by an integration test on a real Postgres in a container.

## What to test
* Migrations up and down: apply every migration on an empty database, roll each one back, apply it again, and keep the rows that were there.
* Expand and contract: after a migration, the queries of the release still running in production work on the new schema.
* Constraints you wrote: `CHECK`, `UNIQUE`, foreign keys and triggers reject the bad row with the exact constraint name.
* Queries: the edges of every `WHERE`, `JOIN` and `GROUP BY`. Day boundaries in UTC, ties in `ORDER BY`, `NULL` in outer joins, empty groups.
* Transforms: the rules of each ETL step as plain functions. Row counts and totals before and after a step.
* Idempotency: running a job twice, or reading the same event twice, gives the same rows as running it once.
* Late, duplicate and out of order events in a streaming pipeline.
* Data quality: plain SQL queries that return the rows breaking a rule. Zero rows means the data is good.
* Schema compatibility: an old consumer still reads a new event, and a new consumer still reads old events stored in the topic.
* Performance of the hot queries: `EXPLAIN` uses the index you added, on a table with a realistic row count.

## Test types for data
| Type | Level | What to test |
|---|---|---|
| `unit` | core | transform functions, mappers, deduplication and windowing rules with no database |
| `integration` | core | migrations up and down, queries, views, constraints and repositories on Testcontainers Postgres |
| `e2e` | yes | one batch from source files to the final table, or one event from the topic to the read model |
| `contract` | yes | event and file schemas other teams read; old readers accept new writes and new readers accept old data |
| `property-based` | core | no row lost or invented, totals kept, transforms idempotent, encode then decode gives the same record |
| `snapshot` | rare | a golden file of a generated report or an exported file layout |
| `css` | no | the data layer has no styles |
| `fuzz` | yes | parsers of CSV, JSON lines and binary records from outside |
| `stress` | yes | k6 1.x against the ingest API, or a batch of production size; throughput and lag stay inside the target |
| `chaos` | yes | Toxiproxy 2.x cuts Postgres or the broker mid batch; the job resumes with no duplicates and no gaps |
| `mutation` | yes | the stack mutation tool over transform and pipeline code |

## Coverage in data
* The stack tool measures pipeline and transform code: line 80%, branch 70%, two gates.
* SQL has no line coverage. Keep a list: every query, view, function, trigger, constraint and migration (up and down) you wrote has at least one integration test. A new SQL file with no test fails review.
* Leave migration files out of the code coverage numbers. Their test is the up, down, up run.
* Data quality checks run in the pipeline after each load and in the integration suite on seeded data.

## Cyclomatic complexity in data
* Target 10, the build fails above 15, over pipeline and transform code with the stack tool (ruff C901, oxlint, lizard or the arborist jq gate from SKILL.md).
* SQL is linted with sqruff (Rust). One query answers one question. A query with five `CASE` branches and three subqueries becomes a view or two steps.

```toml
[sqruff]
dialect = postgres
```

```bash
sqruff lint migrations queries checks
```

## Tools
* Real database: Testcontainers Postgres for the stack, with the production major version and the migrations applied by the same tool the app uses.
* Unit, property-based, fuzz and mutation: the tools in the stack file (Hypothesis 6.x, jqwik 1.10.x, Kotest property, ScalaCheck 1.18.x, fast-check 4.x, proptest 1.x, rapid 1.x, go native fuzzing, Atheris, Jazzer).
* Data quality: plain SQL files in `checks/`, one rule per file, each returning the rows that break it. The runner fails on the first file that returns rows:

```bash
#!/usr/bin/env bash
set -euo pipefail
ran=0
for check in checks/*.sql; do
  bad="$(psql "$DATABASE_URL" -At -v ON_ERROR_STOP=1 -f "$check")"
  ran=$((ran + 1))
  [ -z "$bad" ] || { echo "ERROR: $check returned rows:"; echo "$bad"; exit 1; }
done
[ "$ran" -gt 0 ] || { echo "ERROR: 0 data quality checks ran" >&2; exit 1; }
echo "data quality checks passed: $ran"
```

* SQL lint: sqruff. Stress: k6 1.x. Chaos: Toxiproxy 2.x, Chaos Mesh 2.x on Kubernetes. Contract for HTTP ingest: Schemathesis 4.x against `openapi.yml`.

## Do
* Run migrations in tests with the same tool and files as production. Never build the schema from ORM metadata in a test.
* Test down migrations with data in the tables, not on an empty schema.
* Write the expected rows as literals and compare whole rows, ordered.
* Put boundary rows in every query test: the first and last second of the day, the exact limit, `NULL`, zero and negative amounts, unicode names.
* Make each pipeline step a pure function you can unit test, and keep the reading and writing at the edges.
* Feed each consumer the same event twice and out of order in its tests.
* Keep golden files of real event payloads for each schema version and decode all of them on every build.
* Name every data quality check after the rule: `checks/order_total_equals_sum_of_items.sql`.

## Don't
* Don't test on SQLite or H2 when production runs Postgres.
* Don't test that Postgres enforces a `NOT NULL` you did not write, or that the driver maps an `int`.
* Don't assert `count(*) > 0` after a load. Assert the exact rows or the exact totals.
* Don't share one database between tests without cleaning it. Use a transaction per test or a fresh schema.
* Don't copy production data into tests. Build small named rows with factories, with no personal data.
* Don't skip the down migration because "we never roll back". The day you need it is the day it must work.
* Don't run chaos or stress against the production database or broker.

## Bad vs Good

### 1. Migrations up, down and up again
Bad
```python
def test_migrations(pg: PostgresContainer) -> None:
    migrate(pg.get_connection_url(), to="head")
```
Good
```python
def test_rolling_back_0042_keeps_every_order_so_a_bad_release_can_be_undone(pg: PostgresContainer) -> None:
    url = pg.get_connection_url()
    migrate(url, to="0041")
    insert_order(url, id="o-1", total_cents=1999)

    migrate(url, to="0042")
    migrate(url, to="0041")

    assert select_orders(url) == [("o-1", 1999)]
```

### 2. Data quality as plain SQL
Bad
```sql
SELECT count(*) > 0 AS loaded FROM orders;
```
Good
```sql
SELECT o.id, o.total_cents, sum(i.price_cents * i.qty) AS items_cents
FROM orders o
JOIN order_items i ON i.order_id = o.id
WHERE o.loaded_at >= now() - interval '1 day'
GROUP BY o.id, o.total_cents
HAVING o.total_cents <> sum(i.price_cents * i.qty);
```

### 3. Query edges on a real database
Bad
```go
func TestDailyRevenue(t *testing.T) {
	got, _ := repo.DailyRevenue(ctx, day("2026-03-01"))
	if got == 0 {
		t.Fatal("no revenue")
	}
}
```
Good
```go
func TestDailyRevenueCutsTheDayAtMidnightUTCSoNoSaleIsCountedTwice(t *testing.T) {
	db := startPostgres(t)
	insertPayment(t, db, "p-1", 1000, "2026-02-28T23:59:59Z")
	insertPayment(t, db, "p-2", 2500, "2026-03-01T00:00:00Z")
	insertPayment(t, db, "p-3", 4000, "2026-03-01T23:59:59Z")

	got, err := NewRevenueRepo(db).DailyRevenue(context.Background(), day("2026-03-01"))

	if err != nil {
		t.Fatal(err)
	}
	if got != 6500 {
		t.Fatalf("revenue = %d, want 6500", got)
	}
}
```

### 4. Property-based ETL step
Bad
```python
def test_dedupe() -> None:
    assert len(dedupe([ROW, ROW])) == 1
```
Good
```python
@given(st.lists(payment_rows(), max_size=200))
def test_dedupe_keeps_one_row_per_payment_id_and_the_total_of_unique_rows(rows: list[PaymentRow]) -> None:
    unique = {row.payment_id: row for row in rows}

    result = dedupe(rows + rows)

    assert sorted(r.payment_id for r in result) == sorted(unique)
    assert sum(r.cents for r in result) == sum(r.cents for r in unique.values())
```

### 5. Streaming consumer handles redelivery
Bad
```kotlin
test("consumer saves order") {
    consumer.handle(orderPlaced("o-1", cents = 1999))
    orders.find("o-1") shouldNotBe null
}
```
Good
```kotlin
test("the same event delivered twice books revenue once so at least once delivery never doubles sales") {
    val event = orderPlaced("o-1", cents = 1999, offset = 41)

    consumer.handle(event)
    consumer.handle(event)

    revenue.totalFor(LocalDate.parse("2026-03-01")) shouldBe 1999
}
```

### 6. Event schema compatibility
Bad
```rust
#[test]
fn decode_event() {
    let event: OrderPlaced = serde_json::from_str(r#"{"id":"o-1","cents":1999}"#).unwrap();
    assert_eq!(event.id, "o-1");
}
```
Good
```rust
#[test]
fn v1_reader_decodes_every_stored_v2_event_so_old_consumers_keep_running_during_the_rollout() {
    let payload = include_str!("golden/order_placed_v2.json");

    let event: OrderPlacedV1 = serde_json::from_str(payload).unwrap();

    assert_eq!(event, OrderPlacedV1 { id: "o-1".into(), cents: 1999, currency: "USD".into() });
}
```

### 7. Fuzz the file parser
Bad
```go
func TestParseRow(t *testing.T) {
	if _, err := ParseRow("o-1,1999,USD"); err != nil {
		t.Fatal(err)
	}
}
```
Good
```go
func FuzzParseRowRoundTripsSoNoImportedAmountIsEverAltered(f *testing.F) {
	f.Add("o-1,1999,USD")
	f.Add("\"o,2\",0,BRL")
	f.Fuzz(func(t *testing.T, line string) {
		row, err := ParseRow(line)
		if err != nil {
			return
		}
		again, err := ParseRow(FormatRow(row))
		if err != nil || again != row {
			t.Fatalf("round trip of %q gave %+v, want %+v", line, again, row)
		}
	})
}
```
