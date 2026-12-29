# stress tests

## What it is
A stress test sends real HTTP traffic at a running release build and measures latency, error rate and throughput as load grows. It answers two questions: how much load until it breaks, and how does it break?

There are four runs, all with the same script and different load shapes:
* Load: the expected peak for 5 to 10 minutes. It must pass the thresholds.
* Stress: ramp above the peak until a threshold fails. The number where it fails is the breaking point.
* Spike: jump from normal to 5 times normal in seconds, then back. The service must recover without a restart.
* Soak: normal load for 1 to 4 hours. Memory, connections and queue depth must stay flat.

## When to write it
| Layer | Use | What to test |
|---|---|---|
| `frontend` | rare | the API calls one page view makes at peak, the static asset server. Not the React render, that is a browser profile |
| `backend` | core | every endpoint on the hot path (search, cart, checkout), the worker throughput, connection pool and thread pool sizes, the 429 or 503 when overloaded |
| `devops` | yes | autoscaling triggers, ingress and gateway rate limits, the pod limits under load, a rolling deploy while traffic runs |
| `data` | yes | pipeline rows per second, consumer lag under a burst, a query under many concurrent readers, the batch window |

## When not to write it
* There is no number to compare with. Write the target first (`p95 under 300ms at 200 requests per second`), then the test.
* The code is a pure function. Measure it with the stack benchmark tool, not with HTTP load.
* The only target is production or a shared environment. Get a dedicated environment, or the owner's written approval and a time window.
* The app runs a debug build. The numbers mean nothing.

## Rules
* Every script has thresholds. k6 exits with code 99 when a threshold fails, and the build fails. A script without thresholds only prints numbers.
* Gate on p95 and p99 latency, the error rate (`http_req_failed`) and the `checks` rate. The average hides the slow tail.
* Check the body, not only the status: a 200 with an empty list is a failure.
* Use an open model (`constant-arrival-rate` or `ramping-arrival-rate`) for public APIs. A fixed number of VUs waits for slow answers and sends less load exactly when the server is slow, which hides the problem.
* Use varied data (many users, many SKUs) from a `SharedArray`. One hard coded ID tests the cache, not the service.
* Run against the release build, on a machine or namespace of its own, with the same pool sizes and limits as production. Warm up for one minute before the measured stage.
* Default `BASE_URL` to `http://localhost:8080`. The script refuses other hosts unless the run is approved.
* Watch the server while it runs: CPU, memory, GC, pool usage, queue depth. Write down what ran out first.
* Overload must fail fast and clean: 429 or 503 in milliseconds, no timeouts, no crash, no lost writes. Little's law says in flight work equals arrival rate times latency, so a slow dependency fills every pool.
* Write the result in `performance.md`: date, commit, load, p95, p99, error rate, the breaking point and what broke.
* `test-stress.sh` starts nothing it cannot stop, runs one scenario and fails when 0 requests were made.

## Tools per stack
k6 1.x for every stack. k6 runs TypeScript scripts as they are, with no build step. Scripts live in `stress/`.

| Stack | Tool | Command |
|---|---|---|
| `java` | k6 1.x | `java -jar target/app.jar`, then `k6 run -e BASE_URL=http://localhost:8080 stress/checkout.ts` |
| `kotlin` | k6 1.x | `java -jar build/libs/app.jar`, then `k6 run -e BASE_URL=http://localhost:8080 stress/checkout.ts` |
| `scala` | k6 1.x | `./start-all.sh` (release build), then `k6 run -e BASE_URL=http://localhost:8080 stress/checkout.ts` |
| `ts` | k6 1.x | `bunx vite build` and `bunx vite preview` for assets, the API from its own stack, then `k6 run stress/page-load.ts` |
| `nodejs` | k6 1.x | `node dist/server.js`, then `k6 run -e BASE_URL=http://localhost:8080 stress/checkout.ts` |
| `rust` | k6 1.x | `cargo run --release`, then `k6 run -e BASE_URL=http://localhost:8080 stress/checkout.ts` |
| `go` | k6 1.x | `go build -o bin/app ./cmd/app` and `./bin/app`, then `k6 run -e BASE_URL=http://localhost:8080 stress/checkout.ts` |
| `python` | k6 1.x | `uv run granian --interface asgi shop.api:app`, then `k6 run -e BASE_URL=http://localhost:8000 stress/checkout.ts` |
| `c` | k6 1.x | `./build/release/app`, then `k6 run -e BASE_URL=http://localhost:8080 stress/checkout.ts` |
| `cpp` | k6 1.x | `./build/release/app`, then `k6 run -e BASE_URL=http://localhost:8080 stress/checkout.ts` |
| `swift` | k6 1.x against the backend the app calls | `swift run -c release` for a Swift server, then `k6 run -e BASE_URL=http://localhost:8080 stress/checkout.ts` |
| `blood` | k6 1.x | `./bin/app`, then `k6 run -e BASE_URL=http://localhost:8080 stress/checkout.ts` |

## Bad vs Good

### No thresholds means it can never fail
Bad
```ts
import http from "k6/http";

export const options = { vus: 100, duration: "5m" };

export default function () {
  http.get("http://localhost:8080/v1/products");
}
```
Good
```ts
import http from "k6/http";
import { check } from "k6";

const BASE_URL = __ENV.BASE_URL ?? "http://localhost:8080";

export const options = {
  scenarios: {
    product_search_at_peak: { executor: "constant-arrival-rate", rate: 200, timeUnit: "1s", duration: "5m", preAllocatedVUs: 50, maxVUs: 400 },
  },
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<300", "p(99)<800"],
    checks: ["rate>0.99"],
  },
};

export default function () {
  const res = http.get(`${BASE_URL}/v1/products?q=pen`);
  check(res, { "search returns products so the page is never empty at peak": (r) => r.status === 200 && r.json("items.#") > 0 });
}
```

### One hard coded ID tests the cache
Bad
```ts
export default function () {
  http.get(`${BASE_URL}/v1/orders/o-1`);
}
```
Good
```ts
import { SharedArray } from "k6/data";

const orders = new SharedArray("order ids", () => JSON.parse(open("./data/order-ids.json")));

export default function () {
  const id = orders[Math.floor(Math.random() * orders.length)];
  const res = http.get(`${BASE_URL}/v1/orders/${id}`);
  check(res, { "order lookup hits the database for any order so the cache does not hide a slow query": (r) => r.status === 200 });
}
```

### Closed load hides a slow server
Bad
```ts
export const options = { vus: 50, duration: "10m" };
```
Good
```ts
export const options = {
  scenarios: {
    checkout_open_model: { executor: "constant-arrival-rate", rate: 100, timeUnit: "1s", duration: "10m", preAllocatedVUs: 100, maxVUs: 1000 },
  },
  thresholds: { http_req_duration: ["p(95)<500"], dropped_iterations: ["count<10"] },
};
```

### Find the breaking point and stop there
Bad
```ts
export const options = {
  stages: [{ duration: "30s", target: 5000 }, { duration: "1h", target: 5000 }],
};
```
Good
```ts
export const options = {
  scenarios: {
    find_breaking_point: {
      executor: "ramping-arrival-rate",
      startRate: 50,
      timeUnit: "1s",
      preAllocatedVUs: 100,
      maxVUs: 2000,
      stages: [{ duration: "2m", target: 200 }, { duration: "5m", target: 1000 }, { duration: "5m", target: 2000 }],
    },
  },
  thresholds: {
    http_req_failed: [{ threshold: "rate<0.05", abortOnFail: true }],
    http_req_duration: [{ threshold: "p(99)<2000", abortOnFail: true }],
  },
};
```

### The script guards the target and the request count
Bad
```bash
#!/usr/bin/env bash
k6 run -e BASE_URL=https://shop.acme.io stress/checkout.ts || true
echo "stress done"
```
Good
```bash
#!/usr/bin/env bash
set -euo pipefail
base_url="${BASE_URL:-http://localhost:8080}"
case "$base_url" in
  http://localhost:*|http://127.0.0.1:*) ;;
  *) echo "ERROR: stress runs only against localhost, got $base_url" >&2; exit 1 ;;
esac
k6 run -e BASE_URL="$base_url" --summary-export stress/summary.json stress/checkout.ts
requests="$(jq '.metrics.http_reqs.count // 0' stress/summary.json)"
[ "$requests" -gt 0 ] || { echo "ERROR: 0 requests were sent" >&2; exit 1; }
echo "stress passed: $requests requests"
```
