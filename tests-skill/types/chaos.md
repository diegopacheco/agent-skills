# chaos tests

## What it is
A chaos test breaks a dependency on purpose while the system runs, then checks what the user or the caller sees. The dependency gets slow, drops connections, goes down or comes back. The test proves the timeouts, retries, circuit breakers, fallbacks and error messages you wrote.

Locally, Toxiproxy 2.x sits between your service and its dependency (Postgres, Redis, a payment API) and injects faults through its HTTP API on port 8474. In Kubernetes, Chaos Mesh 2.x kills pods, adds network delay and splits the network with a YAML file.

## When to write it
| Layer | Use | What to test |
|---|---|---|
| `frontend` | yes | the page when the API is slow or down: a loading state, a clear error, a retry button, no blank screen, no double submit |
| `backend` | yes | timeouts on every outbound call, retries with backoff only for safe calls, the circuit breaker opening and closing, the 503 with `Retry-After`, no lost writes when the database drops mid transaction |
| `devops` | core | a pod killed during traffic, a node drained, a zone cut off, readiness probes taking a pod out, a rolling deploy with one broken pod |
| `data` | yes | a consumer that loses the broker and resumes from the right offset, a pipeline that restarts mid batch without duplicates, a replica that lags |

## When not to write it
* The code has no timeout, retry or fallback yet. Write those first, the chaos test proves them.
* You want to check one error branch. A unit test with a fake port that returns the error is cheaper.
* The fault is in a dependency you do not run (a third party API). Put a local stub behind Toxiproxy, never break the real one.
* The target is production or a shared cluster and the owner did not approve it.

## Rules
* Write the hypothesis first: "when payments answer in 3 seconds, checkout answers 503 in under 1 second and the order stays unpaid". Then inject the fault and assert it.
* Assert what the caller sees: the status, the error body, the time to answer, the state in the database. "No exception" is not an assert.
* Every fault has a duration or is removed in the test cleanup. A toxic left behind breaks the next test.
* Test the recovery too: remove the fault and assert the service answers 200 again without a restart.
* One fault per test. Two faults at once give a failure you cannot explain.
* Wait for conditions with a timeout, never `sleep`. Measure time to answer with a fixed bound.
* Use these faults: `latency` (slow), `timeout` (hangs then drops), `down` (proxy disabled), `reset_peer` (connection reset), `bandwidth` (slow body), `limit_data` (cut mid response).
* Chaos Mesh experiments set `mode: one` or `fixed-percent`, a label selector, a namespace that is not production and a `duration`. Never `mode: all` in a shared namespace.
* Chaos tests live in `chaos/` and run in `test-chaos.sh`, after the integration tests and never in the unit run.

## Tools per stack
Toxiproxy 2.x for every stack locally, run in podman. Chaos Mesh 2.x for Kubernetes: `kubectl apply -f chaos/<experiment>.yaml`.

| Stack | Tool | Command |
|---|---|---|
| `java` | Toxiproxy 2.x through Testcontainers `org.testcontainers.toxiproxy.ToxiproxyContainer` and the toxiproxy-java client | `mvn verify -Dit.test='*ChaosIT'` |
| `kotlin` | Toxiproxy 2.x through Testcontainers `ToxiproxyContainer` and the toxiproxy-java client, Kotest 6.1.x | `./gradlew test --tests '*ChaosTest'` |
| `scala` | Toxiproxy 2.x in testcontainers-scala `GenericContainer`, toxiproxy-java client | `sbt "testOnly *ChaosSpec"` |
| `ts` | Toxiproxy 2.x in front of the API, Playwright 1.x drives the page | `bunx playwright test chaos/` |
| `nodejs` | Toxiproxy 2.x through Testcontainers for Node, HTTP API on 8474 | `node --test chaos/` |
| `rust` | Toxiproxy 2.x through the testcontainers crate, HTTP API on 8474 | `cargo nextest run --release -E 'test(chaos)'` |
| `go` | Toxiproxy 2.x through the testcontainers-go toxiproxy module and `github.com/Shopify/toxiproxy/v2/client` | `go test ./chaos/...` |
| `python` | Toxiproxy 2.x through testcontainers-python 4.x, HTTP API on 8474 | `uv run pytest chaos` |
| `c` | Toxiproxy 2.x in podman, `toxiproxy-cli` from the test | `ctest --preset release -L chaos` |
| `cpp` | Toxiproxy 2.x in podman, `toxiproxy-cli` from the test | `ctest --preset release -L chaos` |
| `swift` | Toxiproxy 2.x in front of the backend, XCUITest drives the app | `xcodebuild test -scheme ShopUITests -configuration Release -only-testing:ShopUITests/ChaosTests` |
| `blood` | `std.sim` for disk faults and `http.Client.Stub` for partner faults, Toxiproxy 2.x in podman for the running service | `blood test --tag chaos` |

## Bad vs Good

### A chaos test asserts what the caller sees
Bad
```java
@Test
void paymentsSlow() throws Exception {
    payments.toxics().latency("slow", ToxicDirection.DOWNSTREAM, 3_000);
    Thread.sleep(5_000);
    assertThatCode(() -> api.checkout(order)).doesNotThrowAnyException();
}
```
Good
```java
@Test
void slowPaymentsMakeCheckoutAnswer503FastSoBuyersAreNeverLeftWaiting() throws IOException {
    payments.toxics().latency("payments-slow", ToxicDirection.DOWNSTREAM, 3_000);

    var started = Instant.now();
    var response = api.post("/v1/checkout", anOrder().build());

    assertThat(response.statusCode()).isEqualTo(503);
    assertThat(Duration.between(started, Instant.now())).isLessThan(Duration.ofSeconds(1));
    assertThat(orders.find(response.orderId()).status()).isEqualTo(OrderStatus.UNPAID);
}
```

### Prove the recovery, not only the outage
Bad
```go
func TestDatabaseDown(t *testing.T) {
	postgres.Disable()
	resp, _ := http.Get(baseURL + "/ready")
	if resp.StatusCode == 200 {
		t.Fatal("still ready")
	}
}
```
Good
```go
func TestServiceLeavesAndRejoinsTheLoadBalancerWhenPostgresDropsSoTrafficNeverHitsABrokenPod(t *testing.T) {
	if err := postgres.Disable(); err != nil {
		t.Fatal(err)
	}
	waitForStatus(t, baseURL+"/ready", http.StatusServiceUnavailable, 10*time.Second)

	if err := postgres.Enable(); err != nil {
		t.Fatal(err)
	}
	waitForStatus(t, baseURL+"/ready", http.StatusOK, 10*time.Second)
}
```

### A mock is not a broken network
Bad
```python
def test_rates_down(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(RatesClient, "rate", lambda *_: (_ for _ in ()).throw(TimeoutError()))
    assert quote(Money(10, "USD"), "BRL").stale
```
Good
```python
def test_a_hanging_rates_service_falls_back_to_the_last_rate_so_prices_still_show(toxiproxy: Toxiproxy, api: Client) -> None:
    toxiproxy.add_toxic("rates", name="rates-hang", type="timeout", attributes={"timeout": 0})

    response = api.get("/v1/quotes", params={"amount": "10.00", "from": "USD", "to": "BRL"})

    assert response.status_code == 200
    assert response.json() == {"amount": "51.00", "currency": "BRL", "stale": True}
```

### The page tells the user, it does not go blank
Bad
```ts
test("api down", async ({ page }) => {
  await toxiproxy.disable("api");
  await page.goto("/orders");
  await page.waitForTimeout(5000);
});
```
Good
```ts
test("orders page shows a retry message when the api is down so the user is never stuck on a blank page", async ({ page }) => {
  await toxiproxy.disable("api");
  await page.goto("/orders");
  await expect(page.getByRole("alert")).toHaveText("We could not load your orders. Try again.");

  await toxiproxy.enable("api");
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(page.getByRole("table", { name: "Orders" })).toBeVisible();
});
```

### A Chaos Mesh experiment has a blast radius and an end
Bad
```yaml
apiVersion: chaos-mesh.org/v1alpha1
kind: PodChaos
metadata:
  name: kill-everything
  namespace: shop
spec:
  action: pod-kill
  mode: all
  selector:
    namespaces:
      - shop
```
Good
```yaml
apiVersion: chaos-mesh.org/v1alpha1
kind: NetworkChaos
metadata:
  name: payments-delay-checkout-stays-under-one-second
  namespace: shop-staging
spec:
  action: delay
  mode: one
  selector:
    namespaces:
      - shop-staging
    labelSelectors:
      app: payments
  delay:
    latency: "2000ms"
    jitter: "200ms"
  duration: "5m"
```
