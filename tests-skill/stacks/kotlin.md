# kotlin tests

## Stack
* Kotest 6.1.x (runner, assertions, property)
* Testcontainers 2.x with kotest-extensions-testcontainers
* Spring Boot Test 4.2.0 with kotest-extensions-spring
* Golden files (no snapshot library)
* Jazzer (jazzer-junit)
* PIT 1.x with kotest-extensions-pitest
* Kover 0.9.x
* arborist-cli 0.2.x

## Layout
* Unit, property-based and golden tests: `src/test/kotlin/<package>/<Thing>Test.kt`, one `FunSpec` per file.
* Integration and chaos tests: `src/test/kotlin/<package>/<Thing>IT.kt`, run by the `integrationTest` task. Chaos tests end in `ChaosIT`.
* Golden files: `src/test/resources/golden/`.
* Fuzz tests: `src/test/kotlin/<package>/<Thing>FuzzTest.kt`, a JUnit Jupiter class, because Jazzer runs on Jupiter, not on Kotest.
* Test data: `src/test/kotlin/<package>/TestData.kt` with factory functions that use default arguments.
* Shared tools outside Gradle: `e2e/`, `e2e/visual/`, `contract/`, `stress/`, `chaos/` at the repo root.

## Test types
| Type | Tool | Lives in | Command |
|---|---|---|---|
| unit | Kotest 6.1 `FunSpec` and assertions | `*Test.kt` | `./gradlew test` |
| integration | Testcontainers 2 Postgres through kotest-extensions-testcontainers | `*IT.kt` | `./gradlew integrationTest` |
| e2e | shared: Playwright 1.x | `e2e/` | `npx playwright test e2e` |
| contract | shared: Schemathesis 4.x in podman against `openapi.yml`, Pact only when other teams consume the API | `contract/` | `podman run --rm -v "$PWD:/work:ro" docker.io/schemathesis/schemathesis:stable run /work/openapi.yml --url http://host.containers.internal:8080 --checks all` |
| property-based | Kotest property (`checkAll`, `Arb`) | `*Test.kt` | `./gradlew test` |
| snapshot | golden files with Kotest `shouldBe` | `src/test/resources/golden` | `./gradlew test`, refresh with `UPDATE_GOLDEN=1 ./gradlew test` |
| css | shared: Playwright 1.x `toHaveScreenshot` | `e2e/visual/` | `npx playwright test e2e/visual` |
| fuzz | Jazzer `@FuzzTest` in a JUnit Jupiter class | `*FuzzTest.kt` | `JAZZER_FUZZ=1 ./gradlew test --tests "*OrderCsvFuzzTest"` |
| stress | shared: k6 1.x | `stress/` | `k6 run stress/orders.ts` |
| chaos | Toxiproxy 2.x through the Testcontainers Toxiproxy module, Chaos Mesh 2.x on Kubernetes | `*ChaosIT.kt`, `chaos/` | `./gradlew integrationTest --tests "*ChaosIT"` |
| mutation | PIT 1.x through `info.solidsoft.pitest` with kotest-extensions-pitest | `build.gradle.kts` | `./gradlew pitest` |

Test tasks and tools in `build.gradle.kts`. Kotest and the Jupiter engine both run on the JUnit Platform, so Jazzer tests run next to the specs. Pick the Jupiter engine version that matches the JUnit Platform Kotest brings, check with `./gradlew dependencies`.
```kotlin
val kotest = "6.1.0"

dependencies {
    testImplementation("io.kotest:kotest-runner-junit5:$kotest")
    testImplementation("io.kotest:kotest-assertions-core:$kotest")
    testImplementation("io.kotest:kotest-property:$kotest")
    testImplementation("io.kotest:kotest-extensions-testcontainers:$kotest")
    testImplementation("org.testcontainers:testcontainers-postgresql:2.0.5")
    testImplementation("com.code-intelligence:jazzer-junit:0.30.0")
    pitest("io.kotest:kotest-extensions-pitest:$kotest")
}

tasks.test {
    useJUnitPlatform()
    exclude("**/*IT.class")
}

val integrationTest by tasks.registering(Test::class) {
    useJUnitPlatform()
    testClassesDirs = sourceSets.test.get().output.classesDirs
    classpath = sourceSets.test.get().runtimeClasspath
    include("**/*IT.class")
    shouldRunAfter(tasks.test)
}

pitest {
    targetClasses.set(listOf("shop.acme.*"))
    excludedTestClasses.set(listOf("*IT"))
    mutationThreshold.set(70)
}
```

## Coverage
Kover 0.9.x measures every `Test` task. `./gradlew koverVerify` fails the build under either bound.
```kotlin
import kotlinx.kover.gradle.plugin.dsl.CoverageUnit

kover {
    reports {
        filters {
            excludes {
                classes("shop.acme.ApplicationKt", "*Request", "*Response")
            }
        }
        verify {
            rule {
                minBound(80, CoverageUnit.LINE)
                minBound(70, CoverageUnit.BRANCH)
            }
        }
    }
}
```

`test-coverage.sh` reads the report level counters of the Kover XML report (JaCoCo format) and gates line and branch on their own:
```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

./gradlew --quiet koverXmlReport
xml=build/reports/kover/report.xml
[ -s "$xml" ] || { echo "ERROR: no Kover report at $xml" >&2; exit 1; }

counter() {
  grep -o "<counter type=\"$1\" missed=\"[0-9]*\" covered=\"[0-9]*\"/>" "$xml" | tail -1 | grep -oE '[0-9]+' | tr '\n' ' '
}

gate() {
  local name="$1" covered="$2" total="$3" min="$4"
  [ "$total" -gt 0 ] || { echo "ERROR: 0 $name measured" >&2; exit 1; }
  local pct=$(( covered * 100 / total ))
  echo "$name coverage: $pct% ($covered of $total), gate $min%"
  [ "$pct" -ge "$min" ] || { echo "ERROR: $name coverage $pct% is under $min%" >&2; exit 1; }
}

read -r line_missed line_covered <<< "$(counter LINE)"
read -r branch_missed branch_covered <<< "$(counter BRANCH)"
gate line "$line_covered" "$(( line_missed + line_covered ))" 80
gate branch "$branch_covered" "$(( branch_missed + branch_covered ))" 70
```

## Cyclomatic complexity
arborist-cli reads Kotlin with no config. Its `--threshold` flag is cognitive complexity, so the script reads the JSON. Target 10, fail above 15, specs included.
```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

report="$(arborist src --gitignore --format json)"
count="$(jq '[.[] | .functions[]] | length' <<< "$report")"
[ "$count" -gt 0 ] || { echo "ERROR: arborist found 0 functions" >&2; exit 1; }

echo "top 10 of $count functions by cyclomatic complexity:"
jq -r '[.[] | .path as $p | .functions[] | {c: .cyclomatic, at: "\($p):\(.start_line)", n: .name}]
  | sort_by(-.c) | .[:10][] | "\(.c) \(.at) \(.n)"' <<< "$report"

jq -r '.[] | .path as $p | .functions[] | select(.cyclomatic > 15) | "\($p):\(.start_line) \(.name) \(.cyclomatic)"' <<< "$report" > over.txt
[ ! -s over.txt ] || { cat over.txt; echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }
echo "OK: no function over cyclomatic 15"
```

## Idiomatic tests in kotlin
* One spec style per project: `FunSpec` with `test("the rule and why")`. The name is a plain sentence.
* Use Kotest matchers: `shouldBe`, `shouldContainExactly`, `shouldHaveSize`. `shouldThrow<T> { }` returns the exception, so assert its fields.
* Test bodies are already `suspend`. Call suspend functions directly. No `runBlocking` in a spec.
* Edge tables use `withTests(...)` in a `FunSpec` (Kotest 6.1 data tests, built into the framework). Rows are data classes or `Pair`s.
* Property tests use `checkAll(Arb...)` with assertions inside. `forAll` needs a `Boolean` result. A failure prints the seed. Replay it with `checkAll(PropTestConfig(seed = ...), ...)` while you fix the bug, then remove the seed.
* Wait for async results with `eventually(5.seconds) { }` from `io.kotest.assertions.nondeterministic`. No `Thread.sleep`, no `delay`.
* Fakes are classes that implement your port interface over a `mutableListOf`. MockK is not in the stack.
* Build test data with factory functions that have default arguments, `anOrder(country = "BR")`, and `copy` for one more change.
* Vals declared at spec level are shared by every test in the spec. Create fakes and mutable state inside the test, or in a function the test calls.
* `install(JdbcDatabaseContainerSpecExtension(postgres))` starts Postgres once per spec and hands back a HikariCP `DataSource`.
* Spring slices (`@WebMvcTest`, `@DataJdbcTest`) need the Kotest Spring extension from `kotest-extensions-spring`. Prefer plain constructors, load Spring only for controllers, advice and repositories.
* Jazzer `@FuzzTest` methods use camelCase names, since Jazzer turns the name into the seed folder.

## Do not test in kotlin
* `data class` `equals`, `hashCode`, `toString`, `copy` and `componentN`. `@JvmInline value class` wrapping. Default and named arguments.
* Null safety (`?.`, `?:`), `lazy`, `sealed` `when` exhaustiveness (the compiler checks it), `require` and `check` themselves. Test the rule that calls them, such as a paid order that cannot be cancelled.
* `kotlin.collections` (`filter`, `map`, `sortedBy`, `groupBy`, `sum`) and `kotlinx.coroutines` (`launch`, `delay`, `withTimeout`).
* Spring injection, Spring Data derived methods (`findById`, `save`), `@ConfigurationProperties` binding a plain value, `@Transactional` rollback. Test your own `@Query` SQL against real Postgres and your `@RestControllerAdvice` mapping.
* Jackson with the Kotlin module reading a plain data class. Test your own serializers and naming rules.
* `main`, DTOs and generated code. Leave them out of Kover with `filters`.

## Bad vs Good

### 1. Name the rule and why
Bad
```kotlin
test("fee") {
    shipping.fee(Money("100.00")) shouldBe Money("0.00")
}
```
Good
```kotlin
test("orders of 100 or more ship free so the banner promise is kept") {
    shipping.fee(Money("100.00")) shouldBe Money("0.00")
}
```

### 2. Hand written fake for the port you own
Bad
```kotlin
test("pay") {
    val gateway = mockk<PaymentGateway>()
    every { gateway.charge(any()) } returns Receipt("r-1")
    Checkout(gateway).pay(cart)
    verify { gateway.charge(any()) }
}
```
Good
```kotlin
class InMemoryPaymentGateway : PaymentGateway {
    val charges = mutableListOf<Payment>()

    override fun charge(payment: Payment): Receipt {
        charges += payment
        return Receipt("r-${charges.size}")
    }
}

test("paying a cart charges its total once so the buyer is never billed twice") {
    val gateway = InMemoryPaymentGateway()

    Checkout(gateway).pay(aCart(total = "45.00"))

    gateway.charges.map { it.amount } shouldContainExactly listOf(Money("45.00"))
}
```

### 3. Real Postgres with Testcontainers
Bad
```kotlin
val dataSource = JdbcDataSource().apply { setURL("jdbc:h2:mem:test;MODE=PostgreSQL") }
val invoices = JdbcInvoiceRepository(dataSource)
```
Good
```kotlin
class InvoiceRepositoryIT : FunSpec({
    val postgres = PostgreSQLContainer("postgres:18").withInitScript("schema.sql")
    val invoices = JdbcInvoiceRepository(install(JdbcDatabaseContainerSpecExtension(postgres)))

    test("overdue skips paid invoices so paid customers get no reminder") {
        invoices.save(anInvoice(id = "paid", due = LocalDate.parse("2026-01-01"), paid = true))
        invoices.save(anInvoice(id = "late", due = LocalDate.parse("2026-01-01"), paid = false))

        invoices.findOverdue(LocalDate.parse("2026-02-01")).map { it.id } shouldContainExactly listOf("late")
    }
})
```

### 4. Inject the clock
Bad
```kotlin
test("token expires") {
    val token = tokens.issue("ana")
    Thread.sleep(61_000)
    tokens.isExpired(token) shouldBe true
}
```
Good
```kotlin
test("a token expires sixty seconds after issue so a stolen token stops working") {
    val issued = Instant.parse("2026-01-01T12:00:00Z")
    val token = Token(user = "ana", issuedAt = issued)
    val tokens = Tokens(Clock.fixed(issued.plusSeconds(61), ZoneOffset.UTC))

    tokens.isExpired(token) shouldBe true
}
```

### 5. Assert the exact error
Bad
```kotlin
test("reserve too many") {
    shouldThrowAny { stock.reserve("pen", 11) }
}
```
Good
```kotlin
test("reserving more than on hand reports the missing count so the UI can offer the rest") {
    val stock = Stock(mapOf("pen" to 10))

    val error = shouldThrow<InsufficientStock> { stock.reserve("pen", 11) }

    error.sku shouldBe "pen"
    error.missing shouldBe 1
}
```

### 6. Property-based test with Kotest
Bad
```kotlin
test("split") {
    Bill.split(100, 3) shouldBe listOf(34L, 33L, 33L)
}
```
Good
```kotlin
test("splitting a bill keeps every cent so the shares always add up to the total") {
    checkAll(Arb.long(0L..1_000_000L), Arb.int(1..50)) { cents, people ->
        Bill.split(cents, people).sum() shouldBe cents
    }
}
```

### 7. Golden file for a big output
Bad
```kotlin
test("statement") {
    Statement.render(account, YearMonth.of(2026, 1)) shouldContain "Total"
}
```
Good
```kotlin
object Golden {
    private val dir = Path("src/test/resources/golden")

    fun assertMatches(name: String, actual: String) {
        val file = dir.resolve(name)
        if (System.getenv("UPDATE_GOLDEN") != null) file.writeText(actual)
        actual shouldBe file.readText()
    }
}

test("the monthly statement layout stays stable so the bank import keeps reading it") {
    val account = anAccount(payments = listOf(payment("2026-01-05", "120.00"), payment("2026-01-20", "80.00")))
    Golden.assertMatches("statement-2026-01.txt", Statement.render(account, YearMonth.of(2026, 1)))
}
```

### 8. Fuzz target that checks something
Bad
```kotlin
@FuzzTest
fun fuzz(data: FuzzedDataProvider) {
    runCatching { OrderCsv.parse(data.consumeRemainingAsString()) }
}
```
Good
```kotlin
class OrderCsvFuzzTest {
    @FuzzTest(maxDuration = "60s")
    fun anyUploadIsParsedOrRejectedWithALineNumberSoBadFilesNeverCrashTheImport(data: FuzzedDataProvider) {
        when (val result = OrderCsv.parse(data.consumeRemainingAsString())) {
            is Parsed -> OrderCsv.parse(OrderCsv.write(result.orders)) shouldBe result
            is Rejected -> result.line shouldBeGreaterThan 0
        }
    }
}
```

### 9. Test your JSON rules, not Jackson
Bad
```kotlin
test("jackson reads data class") {
    val request = jacksonObjectMapper().readValue<OrderRequest>("""{"sku":"pen","qty":2}""")
    request shouldBe OrderRequest("pen", 2)
}
```
Good
```kotlin
test("money is written as a string with two decimals so browser clients never lose a cent") {
    AppJson.mapper.writeValueAsString(Money("10.1")) shouldBe "\"10.10\""
}
```

### 10. Test your rule, not the data class
Bad
```kotlin
test("copy changes status") {
    val order = Order(id = OrderId("o-1"), status = Status.NEW)
    order.copy(status = Status.PAID).status shouldBe Status.PAID
}
```
Good
```kotlin
test("a paid order cannot be cancelled so the warehouse never ships a refunded box") {
    val error = shouldThrow<IllegalStateException> { anOrder(status = Status.PAID).cancel() }

    error.message shouldBe "order o-1 is PAID and cannot be cancelled"
}
```

### 11. Wait for the result, do not sleep
Bad
```kotlin
test("publishes") {
    outbox.enqueue(OrderPlaced("o-1"))
    runBlocking { delay(2000) }
    bus.events.size shouldBe 1
}
```
Good
```kotlin
test("the outbox publishes each placed order so the warehouse sees every order") {
    outbox.enqueue(OrderPlaced("o-1"))

    eventually(5.seconds) {
        bus.events shouldContainExactly listOf(OrderPlaced("o-1"))
    }
}
```

### 12. Test data with default arguments
Bad
```kotlin
val order = Order(
    OrderId("o-1"), CustomerId("c-1"), listOf(Line("book", 1, Money("10.00"))),
    Address("Main St", "1", "Porto Alegre", "RS", "90000-000", "BR"), Status.NEW, Instant.parse("2026-01-01T00:00:00Z"),
)
```
Good
```kotlin
fun anOrder(country: String = "US", status: Status = Status.NEW) = Order(
    OrderId("o-1"), CustomerId("c-1"), listOf(Line("book", 1, Money("10.00"))),
    Address.inCountry(country), status, Instant.parse("2026-01-01T00:00:00Z"),
)

test("orders to Brazil pay import duty so the landed cost is shown before payment") {
    duties.of(anOrder(country = "BR")) shouldBe Money("6.00")
}
```

### 13. State shared across tests in a spec
Bad
```kotlin
class CheckoutTest : FunSpec({
    val gateway = InMemoryPaymentGateway()
    val checkout = Checkout(gateway)

    test("pays") {
        checkout.pay(aCart(total = "45.00"))
        gateway.charges shouldHaveSize 1
    }

    test("empty cart") {
        checkout.pay(aCart(total = "0.00"))
        gateway.charges shouldHaveSize 0
    }
})
```
Good
```kotlin
class CheckoutTest : FunSpec({
    test("an empty cart is never charged so nobody pays for nothing") {
        val gateway = InMemoryPaymentGateway()

        Checkout(gateway).pay(aCart(total = "0.00"))

        gateway.charges.shouldBeEmpty()
    }
})
```
