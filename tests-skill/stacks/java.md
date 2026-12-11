# java tests

## Stack
* JUnit 6.1.x
* AssertJ 3.x
* Testcontainers 2.x
* Spring Boot Test 4.2.0
* jqwik 1.10.x
* Golden files (no snapshot library)
* Jazzer (jazzer-junit)
* PIT 1.x with pitest-junit5-plugin
* JaCoCo 0.8.x
* arborist-cli 0.2.x

## Layout
* Unit, property-based and golden tests: `src/test/java/<package>/<Class>Test.java`, run by Surefire. Builders: `<Thing>Builder.java` with a static `a<Thing>()`.
* Integration and chaos tests: `src/test/java/<package>/<Class>IT.java`, run by Failsafe. Chaos tests end in `ChaosIT`.
* Golden files: `src/test/resources/golden/<name>.txt` or `.json`.
* Fuzz tests: `src/test/java/<package>/<Class>FuzzTest.java`, seeds in `src/test/resources/<package path>/<Class>FuzzTestInputs/<method>/`.
* Shared tools outside Maven: `e2e/`, `e2e/visual/`, `contract/`, `stress/`, `chaos/` at the repo root.

## Test types
| Type | Tool | Lives in | Command |
|---|---|---|---|
| unit | JUnit 6.1 and AssertJ | `src/test/java`, `*Test` | `mvn test` |
| integration | Testcontainers 2 Postgres with Spring Boot Test 4.2.0 | `src/test/java`, `*IT` | `mvn verify` |
| e2e | shared: Playwright 1.x | `e2e/` | `npx playwright test e2e` |
| contract | shared: Schemathesis 4.x in podman against `openapi.yml`, Pact only when other teams consume the API | `contract/` | `podman run --rm -v "$PWD:/work:ro" docker.io/schemathesis/schemathesis:stable run /work/openapi.yml --url http://host.containers.internal:8080 --checks all` |
| property-based | jqwik 1.10.x | `src/test/java`, `*Test` | `mvn test` |
| snapshot | golden files with AssertJ | `src/test/resources/golden` | `mvn test`, refresh with `UPDATE_GOLDEN=1 mvn test` |
| css | shared: Playwright 1.x `toHaveScreenshot` | `e2e/visual/` | `npx playwright test e2e/visual` |
| fuzz | Jazzer `@FuzzTest` | `src/test/java`, `*FuzzTest` | `JAZZER_FUZZ=1 mvn test -Dtest=OrderCsvFuzzTest` |
| stress | shared: k6 1.x | `stress/` | `k6 run stress/orders.ts` |
| chaos | Toxiproxy 2.x through the Testcontainers Toxiproxy module, Chaos Mesh 2.x on Kubernetes | `*ChaosIT`, `chaos/` | `mvn verify -Dit.test=*ChaosIT` |
| mutation | PIT 1.x | `pom.xml` only | `mvn test-compile org.pitest:pitest-maven:mutationCoverage` |

* jqwik 1.10.x and Jazzer do not state JUnit 6 support yet. Next to JUnit 6.1, check that the Surefire report lists the jqwik and Jazzer tests. 0 of them is a failure. Without `JAZZER_FUZZ=1`, `mvn test` replays each `@FuzzTest` seed as a regression test.

PIT in `pom.xml`, the build fails when fewer than 70% of mutants are killed:
```xml
<plugin>
  <groupId>org.pitest</groupId>
  <artifactId>pitest-maven</artifactId>
  <version>1.30.2</version>
  <dependencies>
    <dependency><groupId>org.pitest</groupId><artifactId>pitest-junit5-plugin</artifactId><version>1.2.3</version></dependency>
  </dependencies>
  <configuration>
    <targetClasses><param>shop.acme.*</param></targetClasses>
    <mutationThreshold>70</mutationThreshold>
  </configuration>
</plugin>
```

## Coverage
JaCoCo runs on `mvn verify`. `prepare-agent` sets `argLine` for Surefire and Failsafe, so unit and integration tests write to one `jacoco.exec`. If Surefire sets its own `argLine`, start it with `@{argLine}`. `test-coverage.sh` lets the check report instead of halting, reads `jacoco.csv` and gates line and branch on their own.
```xml
<plugin>
  <groupId>org.jacoco</groupId>
  <artifactId>jacoco-maven-plugin</artifactId>
  <version>0.8.14</version>
  <configuration>
    <excludes><exclude>**/Application.class</exclude><exclude>**/*Request.class</exclude><exclude>**/*Response.class</exclude></excludes>
  </configuration>
  <executions>
    <execution><id>prepare</id><goals><goal>prepare-agent</goal></goals></execution>
    <execution><id>report</id><phase>verify</phase><goals><goal>report</goal></goals></execution>
    <execution>
      <id>check</id>
      <phase>verify</phase>
      <goals><goal>check</goal></goals>
      <configuration>
        <rules>
          <rule>
            <element>BUNDLE</element>
            <limits>
              <limit><counter>LINE</counter><value>COVEREDRATIO</value><minimum>0.80</minimum></limit>
              <limit><counter>BRANCH</counter><value>COVEREDRATIO</value><minimum>0.70</minimum></limit>
            </limits>
          </rule>
        </rules>
      </configuration>
    </execution>
  </executions>
</plugin>
```
```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

mvn -q verify -Djacoco.haltOnFailure=false
csv=target/site/jacoco/jacoco.csv
[ -s "$csv" ] || { echo "ERROR: no JaCoCo report at $csv" >&2; exit 1; }

read -r lines_covered lines_total branches_covered branches_total < <(
  awk -F, 'NR > 1 { lc += $9; lt += $8 + $9; bc += $7; bt += $6 + $7 } END { print lc, lt, bc, bt }' "$csv")

gate() {
  local name="$1" covered="$2" total="$3" min="$4"
  [ "$total" -gt 0 ] || { echo "ERROR: 0 $name measured" >&2; exit 1; }
  local pct=$(( covered * 100 / total ))
  echo "$name coverage: $pct% ($covered of $total), gate $min%"
  [ "$pct" -ge "$min" ] || { echo "ERROR: $name coverage $pct% is under $min%" >&2; exit 1; }
}

gate line "$lines_covered" "$lines_total" 80
gate branch "$branches_covered" "$branches_total" 70
```

## Cyclomatic complexity
arborist-cli reads Java with no config. Its `--threshold` flag is cognitive complexity, so the script reads the JSON. Target 10, fail above 15, test code included.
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

## Idiomatic tests in java
* Name test methods as a sentence in camelCase that says the rule and why: `expiredCouponIsRejectedSoOldPromotionsCannotBeReused`. No `@DisplayName` needed.
* Use AssertJ only. `assertThat(x).isEqualTo(y)` reads in the right order and prints both values. No JUnit `assertEquals`, no Hamcrest.
* Compare `BigDecimal` with `isEqualByComparingTo("45.00")`. `isEqualTo` also compares the scale, so `45.0` and `45.00` differ.
* Check errors with `assertThatThrownBy(...).isInstanceOf(X.class).hasMessage(...)` or `assertThatExceptionOfType(X.class)`.
* Wait for async results with AssertJ `succeedsWithin(Duration)` on a `CompletableFuture`. No `Thread.sleep`.
* Pass `java.time.Clock` into the class. In tests use `Clock.fixed` at a literal instant, or a small `TestClock` subclass with an `advance(Duration)` method when one test needs time to move.
* Fakes are plain classes that implement your port interface with a `List` or `Map` inside. Mockito is not in the stack.
* A domain rule gets `new` and a plain JUnit test. Load Spring only for code that needs it: `@WebMvcTest` for a controller and its advice, `@DataJdbcTest` for a repository, `@SpringBootTest` for one wiring smoke test.
* In Boot 4, `@DataJdbcTest` lives in `spring-boot-data-jdbc-test` (`org.springframework.boot.data.jdbc.test.autoconfigure`) and `@WebMvcTest` in `spring-boot-webmvc-test`. Add the module, not only `spring-boot-starter-test`.
* Testcontainers 2 renamed the modules: `org.testcontainers:testcontainers-postgresql` with `org.testcontainers.postgresql.PostgreSQLContainer`, no generic type. Add `@ServiceConnection` so Spring reads the URL, user and password, and make the container `static` with the production tag, such as `postgres:18`. Seed data with `@Sql` or a builder, never a shared dump.
* Use `@ParameterizedTest` with `@CsvSource` for edge tables: empty, one, limit, limit plus one.
* jqwik `@Property` methods use `@ForAll` with `@IntRange`, `@BigRange` or `@StringLength` so the inputs match the domain. A failing run prints the seed. Put it in `@Property(seed = "...")` while you fix the bug, then remove it.

## Do not test in java
* `java.util` collections (`List.of`, `Map.of`, `ArrayList.add`, `Collections.sort`), `Optional`, `Stream` operations, `String.format`, `BigDecimal.setScale`, `LocalDate.parse`. Test the rule that uses them, such as the split that keeps every cent.
* `record` accessors, `equals`, `hashCode` and `toString`, `enum.valueOf`, getters, setters, `main` and DTOs. Test a compact constructor only when it rejects bad input. Leave the rest out of JaCoCo.
* Spring injection: a test that `@Autowired` a bean and asserts `isNotNull()`. One `@SpringBootTest` that starts the context covers wiring for the whole app.
* Spring Data JDBC derived methods such as `findById`, `save` and `deleteAll`. Test your own `@Query` SQL against real Postgres.
* `@Transactional` rollback, `@Valid` with `@NotNull` on a field, Jackson mapping a plain field, `@ConfigurationProperties` binding a plain value. Test your custom `ConstraintValidator`, your `@RestControllerAdvice` mapping and your Jackson customizations.
* HikariCP pool settings and Postgres constraints you did not write.

## Bad vs Good

### 1. Name the rule and why
Bad
```java
@Test
void test1() {
    assertThat(shipping.fee(new BigDecimal("100.00"))).isEqualByComparingTo("0.00");
}
```
Good
```java
@Test
void ordersOfOneHundredOrMoreShipFreeSoTheBannerPromiseIsKept() {
    assertThat(shipping.fee(new BigDecimal("100.00"))).isEqualByComparingTo("0.00");
}
```

### 2. Hand written fake, no Spring context for a domain rule
Bad
```java
@SpringBootTest
class CheckoutTest {
    @MockitoBean
    PaymentGateway gateway;
    @Autowired
    Checkout checkout;

    @Test
    void pay() {
        when(gateway.charge(any())).thenReturn(new Receipt("r-1"));
        checkout.pay(cart);
        verify(gateway).charge(any());
    }
}
```
Good
```java
final class InMemoryPaymentGateway implements PaymentGateway {
    final List<Payment> charges = new ArrayList<>();

    @Override
    public Receipt charge(Payment payment) {
        charges.add(payment);
        return new Receipt("r-" + charges.size());
    }
}

@Test
void payingACartChargesItsTotalOnceSoTheBuyerIsNeverBilledTwice() {
    var gateway = new InMemoryPaymentGateway();

    new Checkout(gateway).pay(aCart().withItem("book", "45.00").build());

    assertThat(gateway.charges).extracting(Payment::amount).containsExactly(new BigDecimal("45.00"));
}
```

### 3. Real Postgres with Testcontainers
Bad
```java
@DataJdbcTest
@AutoConfigureTestDatabase(replace = Replace.ANY)
class InvoiceRepositoryTest {
}
```
Good
```java
@DataJdbcTest
@Testcontainers
@AutoConfigureTestDatabase(replace = Replace.NONE)
class InvoiceRepositoryIT {
    @Container
    @ServiceConnection
    static PostgreSQLContainer postgres = new PostgreSQLContainer("postgres:18");
    @Autowired
    InvoiceRepository invoices;

    @Test
    @Sql(statements = "insert into invoice(id, due, paid) values ('paid', '2026-01-01', true), ('late', '2026-01-01', false)")
    void overdueSkipsPaidInvoicesSoPaidCustomersGetNoReminder() {
        var overdue = invoices.findOverdue(LocalDate.parse("2026-02-01"));

        assertThat(overdue).extracting(Invoice::id).containsExactly("late");
    }
}
```

### 4. Inject the clock
Bad
```java
@Test
void tokenExpires() throws InterruptedException {
    var token = tokens.issue("ana");
    Thread.sleep(61_000);
    assertThat(tokens.isExpired(token)).isTrue();
}
```
Good
```java
@Test
void tokenExpiresSixtySecondsAfterIssueSoAStolenTokenStopsWorking() {
    var issued = Instant.parse("2026-01-01T12:00:00Z");
    var token = new Token("ana", issued);
    var tokens = new Tokens(Clock.fixed(issued.plusSeconds(61), ZoneOffset.UTC));

    assertThat(tokens.isExpired(token)).isTrue();
}
```

### 5. Assert the exact error
Bad
```java
@Test
void reserveTooMany() {
    assertThrows(Exception.class, () -> stock.reserve("pen", 11));
}
```
Good
```java
@Test
void reservingMoreThanOnHandFailsWithTheMissingCountSoTheUiCanOfferTheRest() {
    var stock = new Stock(Map.of("pen", 10));

    assertThatThrownBy(() -> stock.reserve("pen", 11))
            .isInstanceOf(InsufficientStock.class)
            .hasMessage("pen: asked 11, on hand 10");
}
```

### 6. Property-based test with jqwik
Bad
```java
@Test
void split() {
    assertThat(Bill.split(100, 3)).containsExactly(34, 33, 33);
}
```
Good
```java
@Property
void splittingABillKeepsEveryCentSoTheSharesAlwaysAddUpToTheTotal(
        @ForAll @IntRange(min = 0, max = 1_000_000) int cents,
        @ForAll @IntRange(min = 1, max = 50) int people) {
    var shares = Bill.split(cents, people);

    assertThat(shares.stream().mapToInt(Integer::intValue).sum()).isEqualTo(cents);
}
```

### 7. Golden file for a big output
Bad
```java
@Test
void statement() {
    var text = Statement.render(account, YearMonth.of(2026, 1));
    assertThat(text).contains("Total");
}
```
Good
```java
final class Golden {
    private static final Path DIR = Path.of("src/test/resources/golden");

    static void assertMatches(String name, String actual) throws IOException {
        var file = DIR.resolve(name);
        if (System.getenv("UPDATE_GOLDEN") != null) {
            Files.writeString(file, actual);
        }
        assertThat(actual).isEqualTo(Files.readString(file));
    }
}

@Test
void monthlyStatementLayoutStaysStableSoTheBankImportKeepsReadingIt() throws IOException {
    var account = anAccount().withPayment("2026-01-05", "120.00").withPayment("2026-01-20", "80.00").build();
    Golden.assertMatches("statement-2026-01.txt", Statement.render(account, YearMonth.of(2026, 1)));
}
```

### 8. Fuzz target that checks something
Bad
```java
@FuzzTest
void fuzz(FuzzedDataProvider data) {
    try {
        OrderCsv.parse(data.consumeRemainingAsString());
    } catch (Exception e) {
    }
}
```
Good
```java
@FuzzTest(maxDuration = "60s")
void anyUploadIsParsedOrRejectedWithALineNumberSoBadFilesNeverCrashTheImport(FuzzedDataProvider data) {
    switch (OrderCsv.parse(data.consumeRemainingAsString())) {
        case Parsed parsed -> assertThat(OrderCsv.parse(OrderCsv.write(parsed.orders()))).isEqualTo(parsed);
        case Rejected rejected -> assertThat(rejected.line()).isPositive();
    }
}
```

### 9. Test your code, not Spring
Bad
```java
@SpringBootTest
class OrderServiceWiringTest {
    @Autowired
    OrderService service;
    @Test
    void serviceIsInjected() {
        assertThat(service).isNotNull();
    }
}
```
Good
```java
@WebMvcTest(OrderController.class)
@Import({OrderService.class, InMemoryOrderRepository.class, ApiErrors.class})
class OrderControllerTest {
    @Autowired
    MockMvcTester mvc;

    @Test
    void unknownOrderAnswers404WithProblemDetailSoClientsCanTellItFromAServerBug() {
        assertThat(mvc.get().uri("/orders/{id}", "o-404"))
                .hasStatus(HttpStatus.NOT_FOUND)
                .bodyJson().extractingPath("$.detail").isEqualTo("order o-404 not found");
    }
}
```

### 10. Test your rule, not the JDK
Bad
```java
@Test
void rounding() {
    assertThat(new BigDecimal("10.005").setScale(2, RoundingMode.HALF_EVEN)).isEqualByComparingTo("10.00");
}
```
Good
```java
@Test
void tenDollarsSplitThreeWaysGivesTheExtraCentToTheFirstShareSoNoCentIsLost() {
    assertThat(Money.of("10.00").splitInto(3)).containsExactly(Money.of("3.34"), Money.of("3.33"), Money.of("3.33"));
}
```

### 11. Wait for the result, do not sleep
Bad
```java
@Test
void publishes() throws InterruptedException {
    outbox.enqueue(new OrderPlaced("o-1"));
    Thread.sleep(2000);
    assertThat(bus.events()).hasSize(1);
}
```
Good
```java
@Test
void outboxPublishesEachPlacedOrderSoTheWarehouseSeesEveryOrder() {
    CompletableFuture<Event> published = bus.next();
    outbox.enqueue(new OrderPlaced("o-1"));
    assertThat(published).succeedsWithin(Duration.ofSeconds(5)).isEqualTo(new OrderPlaced("o-1"));
}
```

### 12. Test data builder
Bad
```java
var order = new Order("o-1", "c-1", List.of(new Line("book", 1, new BigDecimal("10.00"))),
        new Address("Main St", "1", "Porto Alegre", "RS", "90000-000", "BR"), Status.NEW, Instant.parse("2026-01-01T00:00:00Z"), null);
```
Good
```java
final class OrderBuilder {
    private String country = "US";

    static OrderBuilder anOrder() {
        return new OrderBuilder();
    }
    OrderBuilder withCountry(String country) {
        this.country = country;
        return this;
    }
    Order build() {
        return new Order("o-1", "c-1", List.of(Line.of("book", "10.00")), Address.in(country), Status.NEW, Instant.parse("2026-01-01T00:00:00Z"), null);
    }
}

@Test
void ordersToBrazilPayImportDutySoTheLandedCostIsShownBeforePayment() {
    assertThat(duties.of(anOrder().withCountry("BR").build())).isEqualByComparingTo("6.00");
}
```
