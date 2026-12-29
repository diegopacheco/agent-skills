# contract tests

## What it is
A contract test checks that a provider and its consumers still agree on the wire format. For an HTTP service the contract is `openapi.yml` at the root of the service. Schemathesis reads it, generates valid and invalid requests for every operation, calls the running service and fails when a response does not match the contract: wrong status, wrong content type, missing field, extra field, a 500, an invalid input that was accepted.

It answers one question: do the provider and its consumers still agree on the wire format?

## When to write it
| Layer | Use | What to test |
|---|---|---|
| `frontend` | yes | when another team owns the API the frontend calls: a Pact consumer test per call, with matchers for only the fields the UI reads. When your team owns both, the Schemathesis run on the backend covers it |
| `backend` | core | every operation in `openapi.yml`, success and error responses, run by Schemathesis against the running service on every build |
| `devops` | no | infrastructure has no wire contract. Policy and plan checks are conftest and `tofu test` |
| `data` | yes | an event or file schema shared with another team: the producer validates every message against the shared schema, a consumer test reads a sample message stored in the repo |

## When not to write it
* The provider and the only consumer live in the same repo and ship together. The integration test of the handler is enough, and Schemathesis still runs on the API.
* To check business rules. Schemathesis checks the shape and the status, not that the price is right. Business rules are unit tests.
* Against a shared or production environment. Run the provider locally.
* As a hand written test that repeats the schema field by field. It drifts from `openapi.yml` on the first change.

## Rules
* `openapi.yml` is the source of truth and is written before the handler. When the code and the contract disagree, the code is wrong.
* Every operation lists every response it can send: the success, `400`, `401`, `404`, `409`, `422` and `500` as `application/problem+json`.
* Schemas are strict: `required` on every field the provider always sends and `additionalProperties: false`, so a leaked column fails the run.
* Lint `openapi.yml` with Redocly CLI before the contract run. A lint error fails the build.
* Run Schemathesis 4.x from its container image with podman, against the service started locally with its real database. Use `--checks all`.
* Seed the data the operations need (a known customer, a known product) before the run, so path parameters hit real rows and not only `404`.
* Pass auth with `-H "Authorization: Bearer ..."` using a token minted for the local run. Never a real token.
* Pact only when other teams consume the API. The consumer writes the pact with matchers for the fields it reads. The provider verifies every pact in its build.
* Breaking changes (a removed field, a new required request field, a changed type) need a new API version. The contract run on the old version must still pass.
* Contract tests live in `contract/` next to `openapi.yml` and run with `test-contract.sh`. Schemathesis exits with `1` when a check fails and `2` when it tested nothing, and the script fails on both.

## Tools per stack
Schemathesis is the same for every stack, the service is started the stack way first. The Pact library is for consumers in other teams only.

| Stack | Tool | Command |
|---|---|---|
| `java` | Schemathesis 4.x in podman, Pact JVM for other team consumers | `mvn spring-boot:run`, then `./test-contract.sh` |
| `kotlin` | Schemathesis 4.x in podman, Pact JVM for other team consumers | `./gradlew bootRun`, then `./test-contract.sh` |
| `scala` | Schemathesis 4.x in podman, pact4s for other team consumers | `sbt run`, then `./test-contract.sh` |
| `ts` | Pact JS (`@pact-foundation/pact`) with Vitest 4.x as the consumer | `bunx vitest run contract` |
| `nodejs` | Schemathesis 4.x in podman, Pact JS for other team consumers | `npm start`, then `./test-contract.sh` |
| `rust` | Schemathesis 4.x in podman, pact_consumer for other team consumers | `cargo run --release`, then `./test-contract.sh` |
| `go` | Schemathesis 4.x in podman, pact-go v2 for other team consumers | `go run ./cmd/app`, then `./test-contract.sh` |
| `python` | Schemathesis 4.x in podman, pact-python for other team consumers | `uv run granian --interface asgi shop.api:app`, then `./test-contract.sh` |
| `c` | Schemathesis 4.x in podman | `./build/release/app`, then `./test-contract.sh` |
| `cpp` | Schemathesis 4.x in podman | `./build/release/app`, then `./test-contract.sh` |
| `swift` | the app is a consumer: Pact only when another team owns the API, check with the PactSwift README for the current version | `swift test --filter ContractTests` |
| `blood` | Schemathesis 4.x in podman | `./bin/app`, then `./test-contract.sh` |

The shared run:
```bash
podman run --rm --network host -v "$PWD":/spec:Z schemathesis/schemathesis:stable \
  run /spec/openapi.yml --url http://localhost:8080 --checks all -n 50
```
Pin the image to the 4.x tag the team uses instead of `stable` once it is chosen.

## Bad vs Good

### List every response the operation can send
Bad
```yaml
paths:
  /v1/orders/{orderId}:
    get:
      operationId: getOrder
      responses:
        "200":
          description: The order
```
Good
```yaml
paths:
  /v1/orders/{orderId}:
    get:
      operationId: getOrder
      parameters:
        - name: orderId
          in: path
          required: true
          schema: { type: string, pattern: "^ord_[a-z0-9]{12}$" }
      responses:
        "200":
          description: The order
          content:
            application/json:
              schema: { $ref: "#/components/schemas/Order" }
        "400":
          $ref: "#/components/responses/Problem"
        "404":
          $ref: "#/components/responses/Problem"
```

### Strict schemas, so a leaked column fails the run
Bad
```yaml
components:
  schemas:
    Order:
      type: object
      properties:
        id: { type: string }
        total: { type: number }
```
Good
```yaml
components:
  schemas:
    Order:
      type: object
      additionalProperties: false
      required: [id, status, totalCents, currency]
      properties:
        id: { type: string }
        status: { type: string, enum: [OPEN, PAID, SHIPPED, REFUNDED] }
        totalCents: { type: integer, minimum: 0 }
        currency: { type: string, pattern: "^[A-Z]{3}$" }
```

### Run the provider locally and fail on every check
Bad
```bash
#!/usr/bin/env bash
podman run --rm schemathesis/schemathesis:stable \
  run https://staging.shop.acme.io/openapi.yml --checks not_a_server_error || true
```
Good
```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
npx @redocly/cli@2.87.0 lint openapi.yml
./scripts/seed-contract-data.sh
podman run --rm --network host -v "$PWD":/spec:Z schemathesis/schemathesis:stable \
  run /spec/openapi.yml --url http://localhost:8080 --checks all \
  -H "Authorization: Bearer $(./scripts/local-token.sh)"
echo "contract run passed"
```

### Pact consumer: match only what the UI reads
Bad
```ts
test("order", async () => {
  await provider
    .addInteraction()
    .uponReceiving("get order")
    .withRequest("GET", "/v1/orders/ord_a1b2c3d4e5f6")
    .willRespondWith(200, (b) => b.jsonBody(fullOrderFromProductionDump))
    .executeTest(async (server) => {
      expect(await createOrdersClient(server.url).find("ord_a1b2c3d4e5f6")).toEqual(fullOrderFromProductionDump);
    });
});
```
Good
```ts
const provider = new PactV4({ consumer: "checkout-web", provider: "orders-api" });

test("order page reads status and total so the buyer sees what they paid", async () => {
  await provider
    .addInteraction()
    .given("order ord_a1b2c3d4e5f6 is paid")
    .uponReceiving("a request for one order")
    .withRequest("GET", "/v1/orders/ord_a1b2c3d4e5f6")
    .willRespondWith(200, (b) =>
      b.jsonBody({ status: like("PAID"), totalCents: integer(4500), currency: like("USD") }),
    )
    .executeTest(async (server) => {
      const order = await createOrdersClient(server.url).find("ord_a1b2c3d4e5f6");
      expect(order).toEqual({ status: "PAID", total: "$45.00" });
    });
});
```
