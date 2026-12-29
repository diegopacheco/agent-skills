# backend layer

Load this file with the stack file when the code under test is a REST API, a service with domain logic, a background worker or a CLI. The contract is `openapi.yml` at the root of the service, written first and linted with Redocly as stacks-skill `layers/backend.md` requires. These tests prove the service keeps that contract and the rules that cost money when broken.

## What to test
* Domain rules in the service layer: prices, limits, state changes, invariants such as the order total equals the sum of its items. Unit tests with hand written fakes for the ports.
* Handlers through a real HTTP call: status code, `Location` on `201`, `application/problem+json` on every 4xx, the field errors in the body, and the correlation id.
* Every operation in `openapi.yml` against the running service, error responses included.
* The rules from the backend layer: `Idempotency-Key` returns the first result on a retry, `If-Match` answers `412` on a stale `ETag`, cursor pagination never returns more than the maximum `limit`, and authorization is checked per resource.
* Repositories and SQL against a real Postgres in a container.
* Outbound calls: timeout, retry only on idempotent calls, circuit breaker opening, and `503` fast when a required dependency is down.
* Workers: one message processed once even when delivered twice, a poison message goes to the dead letter queue, graceful shutdown finishes the job in flight.
* CLIs: exit code, stdout, stderr and the files written, by running the real binary.
* Load: the latency and error rate at the expected rate, and load shedding with `503` and `Retry-After` past capacity.

## Test types for backend
| Type | Level | What to test |
|---|---|---|
| `unit` | core | domain rules and services with fakes for repositories, clocks and gateways |
| `integration` | core | handlers over real HTTP, repositories on real Postgres, the outbox, the HTTP client against a local stub |
| `e2e` | yes | one journey across services in containers, such as order placed then paid then shipped |
| `contract` | core | Schemathesis 4.x in podman against `openapi.yml`; Pact when other teams consume the API |
| `property-based` | core | invariants: totals add up, money never loses a cent, state machines never reach a forbidden state |
| `snapshot` | rare | a large generated document such as an invoice PDF text or a CLI help page, as a golden file |
| `css` | no | a backend has no styles |
| `fuzz` | yes | parsers and decoders of untrusted input: request bodies, headers, uploaded files, CLI arguments |
| `stress` | core | k6 1.x at the expected rate and past it: p95 latency, error rate, load shedding |
| `chaos` | yes | Toxiproxy 2.x for a slow or down Postgres or payment API; Chaos Mesh 2.x on Kubernetes |
| `mutation` | yes | the stack mutation tool over the domain and service packages |

## Coverage in backend
* The stack tool over handlers, services, domain and repositories. Line 80% and branch 70% are two gates.
* Leave out `main`, bootstrap wiring, generated API types and DTOs with no logic. Each exclusion is written in the coverage config.
* Integration tests count toward coverage. Run unit and integration in the coverage run, so repositories are not reported as untested.
* Error paths are branches. A handler with no test for its `404`, `409` and `422` paths fails the branch gate before it fails a user.

## Cyclomatic complexity in backend
* Target 10, the build fails above 15, for every function and method, tests included.
* python uses ruff C901, ts uses oxlint, nodejs uses oxlint, scala uses lizard, the rest use the arborist jq gate from SKILL.md.
* A handler over the gate mixes validation, rules and mapping. Split it into parse, decide and respond. A long `switch` on status becomes a lookup table.

## Tools
* Unit, integration, property-based, fuzz and mutation: the tools in the stack file (JUnit 6.1.x, Kotest 6.1.x, ScalaTest 3.2.20, Vitest 4.x, node:test, cargo-nextest, Go `testing`, pytest 9.x, CTest, GoogleTest 1.17.x, Swift Testing, `blood test`).
* Real dependencies: Testcontainers for the stack, with the same Postgres major version as production.
* Contract: Schemathesis 4.x in podman, reading the same `openapi.yml` that Redocly lints:

```bash
#!/usr/bin/env bash
set -euo pipefail
podman run --rm --network host -v "$PWD/openapi.yml":/spec/openapi.yml:Z \
  ghcr.io/schemathesis/schemathesis:stable \
  run /spec/openapi.yml --url "${API_URL:-http://localhost:8080}" --checks all
```

Check the check names with `st run --help` when you pin a new 4.x release.
* Pact only when another team consumes the API and wants its own expectations checked in your build.
* Stress: k6 1.x with TypeScript scripts in `stress/`, against the service and its Postgres in containers.
* Chaos: Toxiproxy 2.x between the service and Postgres or a stubbed third party, Chaos Mesh 2.x for pods on Kubernetes.
* Third party APIs: a local HTTP stub server. Never the real provider.

## Do
* Test a handler with a real HTTP request to a real port, and assert the status, the content type and the body.
* Assert the Problem Details body exactly: `type`, `status` and the bad field names.
* Test each money rule with literal expected values in minor units.
* Test the outbox: one committed write gives exactly one published event, and a rolled back write gives none.
* Test that a timeout is set: a stub that never answers makes the call fail within the configured time.
* Test authorization per resource with two users: the second one gets `404` on the first one's order.
* Give k6 thresholds so a stress run can fail: `http_req_failed` and `http_req_duration` p95.
* Run the contract test against the service started from the same image you ship.

## Don't
* Don't call a controller method directly to test status codes. The framework mapping is part of what can break.
* Don't test that Spring injects a bean, that Express routes a path or that Jackson maps a field. Test what the client gets.
* Don't mock the repository in a repository test. Use the real Postgres.
* Don't hand write JSON checks for every endpoint when Schemathesis checks every response against the contract.
* Don't stress a shared environment or production without the owner's approval.
* Don't add `sleep` to wait for a worker. Wait for the event or the row with a timeout.
* Don't retry flaky integration tests. A flaky test against a container is a race in your code or your setup.

## Bad vs Good

### 1. Handlers through real HTTP
Bad
```go
func TestCreateOrder(t *testing.T) {
	h := NewOrderHandler(nil)
	h.Create(httptest.NewRecorder(), httptest.NewRequest("POST", "/v1/orders", nil))
}
```
Good
```go
func TestOrderWithZeroQuantityIsRejectedWithProblemDetailsSoClientsCanShowTheBadField(t *testing.T) {
	srv := httptest.NewServer(NewRouter(NewOrderService(NewInMemoryOrders(), FixedClock("2026-01-01T00:00:00Z"))))
	t.Cleanup(srv.Close)

	res, err := http.Post(srv.URL+"/v1/orders", "application/json", strings.NewReader(`{"sku":"book-1","qty":0}`))
	if err != nil {
		t.Fatal(err)
	}
	defer res.Body.Close()

	if res.StatusCode != http.StatusUnprocessableEntity {
		t.Fatalf("status = %d, want 422", res.StatusCode)
	}
	if got := res.Header.Get("Content-Type"); got != "application/problem+json" {
		t.Fatalf("content type = %q, want application/problem+json", got)
	}
}
```

### 2. Contract test from openapi.yml
Bad
```ts
test("get order", async () => {
  const res = await fetch("http://localhost:8080/v1/orders/42");
  expect(Object.keys(await res.json())).toContain("id");
});
```
Good
```bash
#!/usr/bin/env bash
set -euo pipefail
./scripts/start-all.sh
podman run --rm --network host -v "$PWD/openapi.yml":/spec/openapi.yml:Z \
  ghcr.io/schemathesis/schemathesis:stable \
  run /spec/openapi.yml --url http://localhost:8080 --checks all
```

### 3. Idempotency key
Bad
```kotlin
test("create payment") {
    client.post("/v1/payments", aPayment()).status shouldBe 201
}
```
Good
```kotlin
test("a retried payment with the same idempotency key charges once so a network retry never bills twice") {
    val first = client.post("/v1/payments", aPayment(), idempotencyKey = "k-42")
    val retry = client.post("/v1/payments", aPayment(), idempotencyKey = "k-42")

    retry.body.id shouldBe first.body.id
    gateway.charges shouldHaveSize 1
}
```

### 4. Authorization per resource
Bad
```python
def test_get_order(client: TestClient) -> None:
    response = client.get("/v1/orders/o-1", headers=auth("ana"))
    assert response.status_code == 200
```
Good
```python
def test_another_users_order_is_not_found_so_order_ids_cannot_be_guessed(client: TestClient) -> None:
    order_id = create_order(client, owner="ana")

    response = client.get(f"/v1/orders/{order_id}", headers=auth("bob"))

    assert response.status_code == 404
    assert response.headers["content-type"] == "application/problem+json"
```

### 5. Stress with thresholds and load shedding
Bad
```ts
export default () => http.get("http://localhost:8080/v1/orders");
```
Good
```ts
import http from "k6/http";
import { check } from "k6";

export const options = {
  scenarios: {
    pastCapacity: { executor: "constant-arrival-rate", rate: 400, timeUnit: "1s", duration: "3m", preAllocatedVUs: 200 },
  },
  thresholds: {
    "http_req_duration{expected_response:true}": ["p(95)<300"],
    checks: ["rate>0.99"],
  },
};

export default () => {
  const res = http.get(`${__ENV.BASE_URL ?? "http://localhost:8080"}/v1/orders?limit=50`);
  check(res, {
    "served or shed with Retry-After": (r) => r.status === 200 || (r.status === 503 && r.headers["Retry-After"] !== undefined),
  });
};
```

### 6. Chaos with Toxiproxy
Bad
```java
@Test
void paymentWorks() {
    assertThat(checkout.pay(anOrder().build()).status()).isEqualTo(PAID);
}
```
Good
```java
@Test
void slowPaymentProviderTimesOutWithin2SecondsSoCheckoutThreadsAreNeverExhausted() throws IOException {
    paymentProxy.toxics().latency("slow-provider", ToxicDirection.DOWNSTREAM, 10_000);

    var started = System.nanoTime();
    var response = api.post("/v1/orders/o-1/payments", aPaymentRequest());

    assertThat(response.statusCode()).isEqualTo(503);
    assertThat(Duration.ofNanos(System.nanoTime() - started)).isLessThan(Duration.ofSeconds(3));
}
```

### 7. CLI through the real binary
Bad
```rust
#[test]
fn import_runs() {
    assert!(run_import(&["orders.csv"]).is_ok());
}
```
Good
```rust
#[test]
fn missing_input_file_exits_with_code_2_so_scripts_can_tell_usage_errors_from_failures() {
    let out = Command::new(env!("CARGO_BIN_EXE_orders-cli"))
        .args(["import", "does-not-exist.csv"])
        .output()
        .unwrap();

    assert_eq!(out.status.code(), Some(2));
    assert_eq!(String::from_utf8_lossy(&out.stderr).trim(), "error: file not found: does-not-exist.csv");
}
```

### 8. Property-based invariant in the domain
Bad
```scala
"split" should "work" in {
  splitRefund(Money(1000), parts = 2) shouldBe List(Money(500), Money(500))
}
```
Good
```scala
"a refund split across payments" should "add up to the refund so no cent is lost or invented" in {
  forAll(Gen.choose(0L, 10_000_000L), Gen.choose(1, 20)) { (cents: Long, parts: Int) =>
    splitRefund(Money(cents), parts).map(_.cents).sum shouldBe cents
  }
}
```
