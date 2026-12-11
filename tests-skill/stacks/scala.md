# scala tests

## Stack
* ScalaTest 3.2.20
* scalatestplus-scalacheck 3.2.20.0 (`scalacheck-1-18`, ScalaCheck 1.18.x)
* testcontainers-scala (on Testcontainers 2.x)
* Golden files (no snapshot library)
* Jazzer (standalone runner)
* Stryker4s (sbt-stryker4s 1.x)
* sbt-scoverage 2.x
* lizard

## Layout
* Unit, property-based and golden tests: `src/test/scala/<package>/<Thing>Spec.scala`.
* Integration and chaos tests: a separate sbt project, `integration/src/test/scala/<package>/<Thing>IT.scala`. Chaos tests end in `ChaosIT`. sbt deprecated the `IntegrationTest` configuration, so do not use `It/test`.
* Golden files: `src/test/resources/golden/`.
* Fuzz targets: `src/test/scala/<package>/fuzz/<Thing>Fuzz.scala`, corpus in `fuzz/corpus/<target>/`.
* Test data: `src/test/scala/<package>/TestData.scala` with one default instance per case class.
* Shared tools outside sbt: `e2e/`, `e2e/visual/`, `contract/`, `stress/`, `chaos/` at the repo root.

## Test types
| Type | Tool | Lives in | Command |
|---|---|---|---|
| unit | ScalaTest 3.2.20 `AnyFlatSpec` with `Matchers` | `src/test/scala`, `*Spec` | `sbt test` |
| integration | testcontainers-scala Postgres | `integration/src/test/scala`, `*IT` | `sbt integration/test` |
| e2e | shared: Playwright 1.x | `e2e/` | `npx playwright test e2e` |
| contract | shared: Schemathesis 4.x in podman against `openapi.yml`, Pact only when other teams consume the API | `contract/` | `podman run --rm -v "$PWD:/work:ro" docker.io/schemathesis/schemathesis:stable run /work/openapi.yml --url http://host.containers.internal:8080 --checks all` |
| property-based | `ScalaCheckPropertyChecks` from scalatestplus-scalacheck | `src/test/scala`, `*Spec` | `sbt test` |
| snapshot | golden files with ScalaTest `shouldBe` | `src/test/resources/golden` | `sbt test`, refresh with `UPDATE_GOLDEN=1 sbt test` |
| css | shared: Playwright 1.x `toHaveScreenshot` | `e2e/visual/` | `npx playwright test e2e/visual` |
| fuzz | Jazzer standalone with a `fuzzerTestOneInput` object | `src/test/scala/<package>/fuzz`, `fuzz/corpus` | `./test-fuzz.sh` |
| stress | shared: k6 1.x | `stress/` | `k6 run stress/orders.ts` |
| chaos | Toxiproxy 2.x container from the Testcontainers Toxiproxy module, Chaos Mesh 2.x on Kubernetes | `*ChaosIT`, `chaos/` | `sbt "integration/testOnly *ChaosIT"` |
| mutation | Stryker4s | `stryker4s.conf` | `sbt stryker` |

Test libraries and projects in `build.sbt`. Set `tcScala` to the testcontainers-scala release built on Testcontainers 2.x, check its releases page.
```scala
val tcScala = "<testcontainers-scala release on Testcontainers 2.x>"

lazy val core = (project in file("."))
  .settings(
    libraryDependencies ++= Seq(
      "org.scalatest" %% "scalatest" % "3.2.20" % Test,
      "org.scalatestplus" %% "scalacheck-1-18" % "3.2.20.0" % Test,
      "com.code-intelligence" % "jazzer-api" % "0.30.0" % Test
    )
  )

lazy val integration = (project in file("integration"))
  .dependsOn(core % "compile->compile;test->test")
  .settings(
    publish / skip := true,
    libraryDependencies ++= Seq(
      "com.dimafeng" %% "testcontainers-scala-scalatest" % tcScala % Test,
      "com.dimafeng" %% "testcontainers-scala-postgresql" % tcScala % Test
    )
  )
```

`test-fuzz.sh` runs one target for 60 seconds. A finding is a thrown exception, so the target throws when a rule breaks.
```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

cp="$(sbt -error Test/compile "export Test/fullClasspath" | tail -1)"
mkdir -p fuzz/corpus/order-csv
jazzer --cp="$cp" --target_class=shop.acme.orders.fuzz.OrderCsvFuzz -max_total_time=60 fuzz/corpus/order-csv
```

`stryker4s.conf` in JSON form, which HOCON reads. The build fails when the mutation score is under 70.
```json
{
  "stryker4s": {
    "mutate": ["src/main/scala/**/*.scala"],
    "thresholds": { "high": 80, "low": 60, "break": 70 }
  }
}
```

## Coverage
sbt-scoverage 2.x. Add `addSbtPlugin("org.scoverage" % "sbt-scoverage" % "2.3.1")` to `project/plugins.sbt`, then in `build.sbt`:
```scala
ThisBuild / coverageMinimumStmtTotal := 80
ThisBuild / coverageMinimumBranchTotal := 70
ThisBuild / coverageFailOnMinimum := true
ThisBuild / coverageExcludedPackages := "shop\\.acme\\.Main;shop\\.acme\\.generated\\..*"
```

Scala 3 writes coverage from the compiler itself. Scoverage counts statements, so the statement rate is the line gate. Check that the branch rate looks sane on your Scala version before you trust it. `test-coverage.sh` turns the halt off, reads the root of `scoverage.xml` and gates both rates:
```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

sbt "set ThisBuild / coverageFailOnMinimum := false" clean coverage test integration/test coverageReport coverageAggregate
xml="$(ls target/scala-*/scoverage-report/scoverage.xml | head -1)"
[ -s "$xml" ] || { echo "ERROR: no scoverage report" >&2; exit 1; }

attr() { grep -o "$1=\"[0-9.]*\"" "$xml" | head -1 | grep -oE '[0-9.]+'; }

statements="$(attr statement-count)"
[ "${statements:-0}" -gt 0 ] || { echo "ERROR: 0 statements measured" >&2; exit 1; }

gate() {
  local name="$1" rate="$2" min="$3"
  echo "$name coverage: $rate% of $statements statements, gate $min%"
  awk -v r="$rate" -v m="$min" 'BEGIN { exit !(r >= m) }' || { echo "ERROR: $name coverage $rate% is under $min%" >&2; exit 1; }
}

gate statement "$(attr statement-rate)" 80
gate branch "$(attr branch-rate)" 70
```

## Cyclomatic complexity
lizard (Python, run with `uvx`). No Rust based tool reads Scala. lizard has no config file, the flags are the config: `-l scala` for the language and `-C 15` for the gate. `uvx lizard -l scala -C 15 -w src integration` prints only the functions over the gate. The script reads the CSV (column 2 is CCN, 7 the file, 8 the function) so it can print the top 10 too.
```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

uvx lizard -l scala --csv src integration > lizard.csv
count="$(wc -l < lizard.csv | tr -d ' ')"
[ "$count" -gt 0 ] || { echo "ERROR: lizard found 0 functions" >&2; exit 1; }

echo "top 10 of $count functions by cyclomatic complexity:"
awk -F, '{ print $2, $7, $8 }' lizard.csv | sort -nr | head -10

awk -F, '$2 > 15 { print $2, $7, $8 }' lizard.csv > over.txt
[ ! -s over.txt ] || { cat over.txt; echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }
echo "OK: no function over cyclomatic 15"
```

## Idiomatic tests in scala
* One style per project: `AnyFlatSpec with Matchers`, `"the subject" should "follow the rule so the reason holds" in { }`.
* Domain code returns `Either`. Assert the whole value: `shouldBe Left(AppError.NotFound("o-404"))`. Use `EitherValues` and `.left.value` only when you check one field.
* Property tests use `ScalaCheckPropertyChecks` with explicit `Gen` ranges: `forAll(Gen.choose(1, 50)) { ... }`. `whenever` throws away inputs, and too many discards make ScalaCheck give up.
* Futures: mix in `ScalaFutures` and call `futureValue` with a `PatienceConfig`, or use `AsyncFlatSpec`. Never `Await.result` with `Duration.Inf`.
* Async side effects: mix in `Eventually` and wait with `eventually(timeout(5.seconds), interval(50.millis)) { }` from `SpanSugar`. No `Thread.sleep`.
* Fakes are `final class` instances of your port `trait` with a `ListBuffer` or `Map` inside. mockito-scala is not in the stack.
* Test data is one default instance per case class in `TestData`, changed with `copy(country = "BR")`.
* Pass `java.time.Clock` with `using` and give the test a `Clock.fixed`.
* `TestContainerForAll` starts one Postgres per suite. `TestContainersForEach` only when a test must start clean.
* sbt runs suites in parallel by default. No `var` in a companion object and no shared mutable fixture between suites.
* Compile tests with the same `-Werror` flags as main code, so a non exhaustive `match` in a test fails the build.

## Do not test in scala
* `case class` `equals`, `hashCode`, `copy`, `unapply` and `toString`. `enum` `values`, `ordinal` and `valueOf`. `opaque type` `apply` with no checks.
* `Option`, `Either` and `Try` combinators, `for` comprehensions, collections (`sortBy`, `groupBy`, `foldLeft`), `BigDecimal` arithmetic. Test the rule that uses them.
* `given` and `using` resolution, `extension` methods that only forward, `match` exhaustiveness (the compiler warns).
* Netty pipelines, HikariCP pool settings, Spring injection, `java.net.http.HttpClient`. Test your handler through a real HTTP call, your SQL on real Postgres and your `AppError` to status mapping.
* `main` and config case classes with no logic. `AppConfig.load` rejecting a missing variable is logic, test it.

## Bad vs Good

### 1. Name the rule and why
Bad
```scala
"Shipping" should "work" in {
  shipping.fee(Money("100.00")) shouldBe Money("0.00")
}
```
Good
```scala
"shipping" should "be free from 100 so the banner promise is kept" in {
  shipping.fee(Money("100.00")) shouldBe Money("0.00")
}
```

### 2. Hand written fake for the port you own
Bad
```scala
"checkout" should "pay" in {
  val gateway = mock[PaymentGateway]
  when(gateway.charge(any[Payment])).thenReturn(Right(Receipt("r-1")))
  Checkout(gateway).pay(cart)
  verify(gateway).charge(any[Payment])
}
```
Good
```scala
final class InMemoryPaymentGateway extends PaymentGateway:
  private val charged = ListBuffer.empty[Payment]
  def charges: List[Payment] = charged.toList
  def charge(payment: Payment): Either[AppError, Receipt] =
    charged += payment
    Right(Receipt(s"r-${charged.size}"))

"checkout" should "charge the cart total once so the buyer is never billed twice" in {
  val gateway = InMemoryPaymentGateway()

  Checkout(gateway).pay(aCart.copy(total = Money("45.00")))

  gateway.charges.map(_.amount) shouldBe List(Money("45.00"))
}
```

### 3. Real Postgres with testcontainers-scala
Bad
```scala
val invoices = JdbcInvoiceRepository(Db.migrated("jdbc:h2:mem:test;MODE=PostgreSQL", "sa", ""))
```
Good
```scala
class InvoiceRepositoryIT extends AnyFlatSpec with Matchers with TestContainerForAll:
  override val containerDef: PostgreSQLContainer.Def = PostgreSQLContainer.Def(DockerImageName.parse("postgres:18"))

  "findOverdue" should "skip paid invoices so paid customers get no reminder" in withContainers { pg =>
    val invoices = JdbcInvoiceRepository(Db.migrated(pg.jdbcUrl, pg.username, pg.password))
    invoices.save(anInvoice.copy(id = InvoiceId("paid"), paid = true))
    invoices.save(anInvoice.copy(id = InvoiceId("late"), paid = false))

    invoices.findOverdue(LocalDate.parse("2026-02-01")).map(_.map(_.id)) shouldBe Right(List(InvoiceId("late")))
  }
```

### 4. Inject the clock
Bad
```scala
"a token" should "expire" in {
  val token = tokens.issue("ana")
  Thread.sleep(61000)
  tokens.isExpired(token) shouldBe true
}
```
Good
```scala
"a token" should "expire sixty seconds after issue so a stolen token stops working" in {
  val issued = Instant.parse("2026-01-01T12:00:00Z")
  given Clock = Clock.fixed(issued.plusSeconds(61), ZoneOffset.UTC)

  Tokens().isExpired(Token("ana", issued)) shouldBe true
}
```

### 5. Assert the exact error
Bad
```scala
"reserve" should "fail" in {
  stock.reserve("pen", 11).isLeft shouldBe true
}
```
Good
```scala
"reserving more than on hand" should "report the missing count so the UI can offer the rest" in {
  val stock = Stock(Map(Sku("pen") -> 10))

  stock.reserve(Sku("pen"), 11) shouldBe Left(AppError.InsufficientStock(Sku("pen"), missing = 1))
}
```

### 6. Property-based test with generators, not whenever
Bad
```scala
"split" should "add up" in {
  forAll { (cents: Long, people: Int) =>
    whenever(cents >= 0 && people > 0 && people <= 50) {
      Bill.split(cents, people).sum shouldBe cents
    }
  }
}
```
Good
```scala
"splitting a bill" should "keep every cent so the shares always add up to the total" in {
  forAll(Gen.choose(0L, 1_000_000L), Gen.choose(1, 50)) { (cents, people) =>
    Bill.split(cents, people).sum shouldBe cents
  }
}
```

### 7. Golden file for a big output
Bad
```scala
"statement" should "render" in {
  Statement.render(account, YearMonth.of(2026, 1)) should include("Total")
}
```
Good
```scala
object Golden extends Matchers:
  private val dir = Paths.get("src/test/resources/golden")

  def assertMatches(name: String, actual: String): Assertion =
    val file = dir.resolve(name)
    if sys.env.contains("UPDATE_GOLDEN") then Files.writeString(file, actual)
    actual shouldBe Files.readString(file)

"the monthly statement" should "keep its layout so the bank import keeps reading it" in {
  val account = anAccount.copy(payments = List(payment("2026-01-05", "120.00"), payment("2026-01-20", "80.00")))
  Golden.assertMatches("statement-2026-01.txt", Statement.render(account, YearMonth.of(2026, 1)))
}
```

### 8. Fuzz target that checks something
Bad
```scala
object OrderCsvFuzz:
  def fuzzerTestOneInput(data: FuzzedDataProvider): Unit =
    Try(OrderCsv.parse(data.consumeRemainingAsString()))
```
Good
```scala
object OrderCsvFuzz:
  def fuzzerTestOneInput(data: FuzzedDataProvider): Unit =
    OrderCsv.parse(data.consumeRemainingAsString()) match
      case Right(orders) => require(OrderCsv.parse(OrderCsv.write(orders)) == Right(orders), "round trip changed the orders")
      case Left(error)   => require(error.line > 0, s"rejected without a line number: $error")
```

### 9. Test your mapping, not the library
Bad
```scala
"the pool" should "keep its size" in {
  val ds = HikariDataSource(hikariConfig)
  ds.getMaximumPoolSize shouldBe 10
}
```
Good
```scala
"a missing order" should "answer 404 so clients can tell it from a server bug" in {
  AppError.status(AppError.NotFound("o-404")) shouldBe 404
}
```

### 10. Test your rule, not Option
Bad
```scala
"Option" should "fall back" in {
  None.getOrElse("guest") shouldBe "guest"
}
```
Good
```scala
"a visitor with no account" should "see the list price so member discounts stay for members" in {
  Pricing.price(Sku("pen"), customer = None) shouldBe Money("12.00")
}
```

### 11. Wait for the result, do not sleep
Bad
```scala
"the outbox" should "publish" in {
  outbox.enqueue(OrderPlaced(OrderId("o-1")))
  Thread.sleep(2000)
  bus.events should have size 1
}
```
Good
```scala
"the outbox" should "publish each placed order so the warehouse sees every order" in {
  outbox.enqueue(OrderPlaced(OrderId("o-1")))

  eventually(timeout(5.seconds), interval(50.millis)) {
    bus.events shouldBe List(OrderPlaced(OrderId("o-1")))
  }
}
```

### 12. Test data with copy
Bad
```scala
val order = Order(OrderId("o-1"), CustomerId("c-1"), List(Line(Sku("book"), 1, Money("10.00"))),
  Address("Main St", "1", "Porto Alegre", "RS", "90000-000", "BR"), Status.Pending, Instant.parse("2026-01-01T00:00:00Z"))
```
Good
```scala
object TestData:
  val anOrder: Order = Order(OrderId("o-1"), CustomerId("c-1"), List(Line(Sku("book"), 1, Money("10.00"))),
    Address.in("US"), Status.Pending, Instant.parse("2026-01-01T00:00:00Z"))

"orders to Brazil" should "pay import duty so the landed cost is shown before payment" in {
  duties.of(anOrder.copy(address = Address.in("BR"))) shouldBe Money("6.00")
}
```

### 13. Await a Future with a timeout
Bad
```scala
"a quote" should "convert" in {
  Await.result(quotes.quote(Money("10.00"), "BRL"), Duration.Inf) shouldBe Money("51.00")
}
```
Good
```scala
class QuoteServiceSpec extends AnyFlatSpec with Matchers with ScalaFutures:
  override implicit val patienceConfig: PatienceConfig = PatienceConfig(timeout = 2.seconds, interval = 20.millis)

  "a quote" should "use the rate of the day so prices match the bank" in {
    QuoteService(FixedRates(Rate("5.10"))).quote(Money("10.00"), "BRL").futureValue shouldBe Money("51.00")
  }
```
