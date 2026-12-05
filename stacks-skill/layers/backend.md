# backend layer

Load this file together with the stack file when the user builds a backend: a REST API, a service, a microservice or the server side of a fullstack app. It works the same for every stack. The stack file says how to write the code, this file says how the service behaves on the wire.

## Contract first
* Every HTTP contract is written up front in `openapi.yml` (OpenAPI 3.2) at the root of the service, before any handler code.
* The contract is the source of truth. When code and contract disagree, the code is wrong. To change the API, change `openapi.yml` first, then the code.
* Every endpoint, request body, response body, header, query parameter and error response is in the contract. Nothing ships that is not in the contract.
* Schemas live in `components/schemas` and are reused with `$ref`. No inline duplicate schemas.
* Every schema has `required` fields, types, formats (`uuid`, `date-time`, `email`), limits (`maxLength`, `minimum`, `maxItems`) and `additionalProperties: false` on request bodies.
* Every operation has an `operationId`, a summary, a tag, and at least one success response and its error responses.
* Contract objects are not database rows. Map between the API types and the domain types in the transport layer. A new column must never leak into the API by accident.
* A contract test runs in the build: it calls the running service and checks every response against `openapi.yml`. A response that does not match fails the build.

## Lint the contract
* `openapi.yml` is linted with Redocly CLI 2.87.0 on every build, before compiling. A lint error fails the build, the same as a failing test.
* The rules live in `redocly.yaml` next to `openapi.yml`. Copy the file below as is. Do not turn a rule off to make the build pass, fix the contract.
* Run it with `npx @redocly/cli@2.87.0 lint openapi.yml` when Node or Bun is present, or with `podman run --rm -v "$PWD":/spec:Z redocly/cli:2.87.0 lint /spec/openapi.yml` on any stack.
* Put the command in the build script (`build.sh`, `build-backend.sh` or the stack build) and in `test-all.sh`, so nobody can skip it.
* Health check operations have an `operationId` that starts with `health` (`healthLive`, `healthReady`). They are the only operations allowed to skip the 4xx response rule and the `/v1` prefix.

What the rules check:

| Rule | Checks |
|---|---|
| `recommended-strict` | Redocly's base rules as errors: valid spec, unique `operationId`, defined security, no ambiguous paths |
| `operation-operationId`, `operation-summary`, `operation-tag-defined` | Every operation has an `operationId`, a summary and a declared tag |
| `paths-kebab-case`, `path-segment-plural`, `no-path-trailing-slash`, `path-not-include-query` | Lowercase kebab-case plural nouns, no trailing slash, no query in the path |
| `rule/path-no-verbs` | No verbs such as `get`, `create` or `cancel` in a path segment |
| `rule/path-versioned` | Every path starts with `/v1` (or another major version), except `/health` |
| `rule/operation-error-response` | Every operation except health checks declares at least one 4xx response |
| `operation-4xx-problem-details-rfc7807` | 4xx responses use `application/problem+json` |
| `response-contains-header` | `201` has `Location`, `429` has `Retry-After` |
| `rule/properties-camel-case` | Every JSON field is camelCase |
| `rule/request-body-closed` | Request body schemas set `additionalProperties: false` |
| `no-unused-components` | No dead schemas, parameters or responses |

`redocly.yaml`:
```yaml
extends:
  - recommended-strict
rules:
  operation-operationId: error
  operation-summary: error
  operation-tag-defined: error
  tags-alphabetical: off
  info-license: off
  no-server-example.com: off
  paths-kebab-case: error
  path-segment-plural:
    severity: error
    ignoreLastPathSegment: false
    exceptions: [v1, v2, v3, health, live, ready]
  no-path-trailing-slash: error
  path-not-include-query: error
  operation-4xx-response: off
  operation-4xx-problem-details-rfc7807: error
  no-unused-components: error
  response-contains-header:
    severity: error
    names:
      "201": [Location]
      "429": [Retry-After]
  rule/path-versioned:
    subject:
      type: Paths
    message: "Paths start with a major version like /v1, only /health is unversioned"
    severity: error
    assertions:
      pattern: '/^\/(v[0-9]+|health)(\/|$)/'
  rule/path-no-verbs:
    subject:
      type: Paths
    message: "Paths are nouns, not verbs"
    severity: error
    assertions:
      notPattern: '/\/(get|create|update|delete|remove|add|list|fetch|cancel|do|make|set)([A-Z\/-]|$)/'
  rule/properties-camel-case:
    subject:
      type: SchemaProperties
    message: "JSON fields are camelCase"
    severity: error
    assertions:
      casing: camelCase
  rule/request-body-closed:
    subject:
      type: Schema
      property: additionalProperties
    where:
      - subject:
          type: RequestBody
        assertions:
          defined: true
    message: "Request bodies set additionalProperties: false"
    severity: error
    assertions:
      const: false
      defined: true
  rule/operation-error-response:
    subject:
      type: Responses
    where:
      - subject:
          type: Operation
          property: operationId
        assertions:
          notPattern: '/^health/'
    message: "Every operation except health checks declares at least one 4xx response"
    severity: error
    assertions:
      requireAny: ["400", "401", "403", "404", "409", "412", "422", "429"]
```

## SOA principles
* One service owns one business capability and its data. No other service reads or writes its tables. The contract is the only way in.
* No shared database between services. Share data through the API or through events.
* Loose coupling: a caller depends on the contract, never on the internals, the database or the language of the service.
* Autonomy: a service builds, tests, deploys and scales on its own. Deploying one service never requires deploying another at the same time.
* Abstraction: the contract hides how the work is done. No table names, internal ids, stack traces or framework names in the API.
* Statelessness: no user session in memory. Any instance can serve any request. State lives in the database or in the token.
* Standardized contracts: every service uses the same rules from this file, so a caller who knows one service knows them all.
* Composability: services are small enough to be combined. When a service needs data from another, it calls its API through the centralized HTTP client, with a timeout.

## REST design
* Resources are plural nouns: `/orders`, `/orders/{orderId}`. No verbs in paths. Use lowercase and kebab-case: `/payment-methods`.
* Nest at most one level: `/orders/{orderId}/items`. Deeper relations get their own top level resource.
* Methods keep their meaning: `GET` reads and never changes state, `POST` creates, `PUT` replaces, `PATCH` updates part, `DELETE` removes.
* `GET`, `PUT` and `DELETE` are idempotent. `POST` that creates money movements or orders accepts an `Idempotency-Key` header and returns the first result on a retry.
* An action that is not CRUD becomes a resource: `POST /orders/{orderId}/cancellations`, not `POST /cancelOrder`.
* Status codes are exact: `200` read or update, `201` created with a `Location` header, `202` accepted for async work, `204` no body, `400` malformed, `401` not authenticated, `403` not allowed, `404` not found, `409` conflict, `412` precondition failed, `422` valid JSON but breaks a rule, `429` rate limited with `Retry-After`, `500` bug, `503` dependency down. Never `200` with an error in the body.
* Errors use one shape for the whole service: RFC 9457 Problem Details with `application/problem+json` (`type`, `title`, `status`, `detail`, `instance`), plus the correlation id. Validation errors list each bad field.
* Collections are always paginated. Use cursor pagination (`limit`, `cursor`, response `nextCursor`) with a default and a maximum `limit`. Never return an unbounded list.
* Filter, sort and search with query parameters: `/orders?status=paid&sort=-createdAt`.
* JSON fields are camelCase. Dates are ISO 8601 in UTC (`2026-12-04T17:02:05Z`). Money is an integer in minor units plus a currency code, never a float. Ids are strings.
* Concurrent updates use optimistic locking: return an `ETag`, require `If-Match` on `PUT`, `PATCH` and `DELETE`, and answer `412` when it does not match.
* Version in the path with the major version only: `/v1/orders`.
* Inside a version, changes are additive only: new optional fields, new endpoints. Never remove, rename or retype a field, and never make an optional field required. A breaking change is a new major version.
* Deprecate with the `Deprecation` and `Sunset` headers and a note in the contract before removing anything.

## Security
* Authentication happens at the edge with a bearer token. Authorization is checked in the service layer on every call, per resource, not only per route.
* Validate every input against the contract at the boundary. Reject unknown fields. Limit body size.
* Never put secrets, tokens or personal data in logs, URLs or error messages.
* CORS lists exact origins. Never `*` with credentials.
* Rate limit per client and answer `429` with `Retry-After`.

## Reliability
* Every outbound call has a timeout. No call waits forever.
* Retry only idempotent calls, with exponential backoff and jitter, and a maximum number of tries.
* When a dependency keeps failing, stop calling it for a while (circuit breaker) and answer `503` fast.
* Graceful shutdown: on `SIGTERM` stop taking new requests, finish the ones in flight, close the pool, then exit.
* Database writes that also publish an event use the outbox pattern: write the event in the same transaction, publish it after commit.
* Little's Law: slow means full. Requests in flight equal arrival rate times latency (200 req/s at 500 ms is 100 in flight). Size connection pools and worker queues from that number, and keep every queue bounded. A full queue rejects fast with `503`, it does not grow.
* Metastable failure: retries can keep an outage going after its cause is gone. Each client has a retry budget (at most 10% extra calls), only one layer retries, and a service over capacity sheds load with `503` and `Retry-After` before it falls over.
* Graceful degradation: lose a feature, not the whole call. When a non-essential dependency is down, the response leaves that part out and still returns `200`. Only a required dependency being down returns `503`.
* Linearizability: once a write is confirmed, every reader sees it. Money, stock and seat bookings read and write the primary database in a transaction. Counters, feeds and search can lag, and the contract says which fields can be stale.
* Deadlock freedom: if waiting can form a circle, one day it will. Lock rows in a fixed order (by id), keep transactions short, and set a lock timeout on every database transaction.
* Invariants: say what must never break. The service layer checks business rules, such as the order total equals the sum of its items, after every change, and rejects the change with `422` when a rule breaks.

## Persistence
* Schema changes go through versioned migrations in the repository. No manual changes to the database.
* Migrations are backward compatible with the running version: add, backfill, switch, then remove in a later release.
* Transactions start and end in the service layer, never in the handler.
* Pagination, filters and sorting run in SQL, not in memory. No queries inside loops.
* Every column used in a `WHERE`, `JOIN` or `ORDER BY` on a hot path has an index.

## Operations
* `GET /health/live` (`healthLive`) answers if the process runs. `GET /health/ready` (`healthReady`) answers only when the database and required dependencies are reachable. Both are in the contract.
* Expose request count, error count and latency per endpoint as metrics.
* Port, database URL and every external URL come from the config module. Nothing is hardcoded.
* The service starts with one command and runs in a container next to its database for tests.

## Tests for a backend
* Unit tests for the service layer with fakes at the boundaries.
* Integration tests against a real Postgres in a container, not an in-memory substitute.
* Contract tests against `openapi.yml` for every endpoint, including error responses.
* `redocly lint` on `openapi.yml` with the rules in `redocly.yaml`, run by `test-all.sh`.
* Tests for the rules that cost money when broken: idempotency keys, optimistic locking, pagination limits and authorization per resource.

## Bad vs Good

### 1. Verbs in paths
Bad
```
POST /getOrders
POST /createOrder
GET  /deleteOrder?id=42
```
Good
```
GET    /v1/orders
POST   /v1/orders
DELETE /v1/orders/42
```

### 2. Actions as resources
Bad
```
POST /v1/orders/42/cancel
```
Good
```
POST /v1/orders/42/cancellations
```

### 3. Errors
Bad
```
HTTP/1.1 200 OK
{ "success": false, "error": "something went wrong" }
```
Good
```
HTTP/1.1 422 Unprocessable Content
Content-Type: application/problem+json

{
  "type": "https://api.acme.dev/problems/insufficient-stock",
  "title": "Insufficient stock",
  "status": 422,
  "detail": "Item sku-17 has 2 units, 5 were requested",
  "instance": "/v1/orders",
  "correlationId": "c0a8012e-7d1f-4b5e-9f3a-2b1c4d5e6f70"
}
```

### 4. Pagination
Bad
```
GET /v1/orders
[ ...50000 orders... ]
```
Good
```
GET /v1/orders?limit=50&cursor=b3JkZXItNDI

{ "items": [ ... ], "nextCursor": "b3JkZXItOTI" }
```

### 5. Money and dates
Bad
```json
{ "total": 19.99, "created": "12/04/2026 5:02 PM" }
```
Good
```json
{ "total": { "amount": 1999, "currency": "USD" }, "createdAt": "2026-12-04T17:02:05Z" }
```

### 6. Contract schema
Bad
```yaml
paths:
  /orders:
    post:
      requestBody:
        content:
          application/json:
            schema:
              type: object
      responses:
        "200":
          description: ok
```
Good
```yaml
paths:
  /v1/orders:
    post:
      operationId: createOrder
      summary: Create an order
      tags: [orders]
      parameters:
        - $ref: "#/components/parameters/IdempotencyKey"
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: "#/components/schemas/CreateOrderRequest"
      responses:
        "201":
          description: Order created
          headers:
            Location:
              schema: { type: string }
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/Order"
        "422":
          $ref: "#/components/responses/Problem"
components:
  schemas:
    CreateOrderRequest:
      type: object
      additionalProperties: false
      required: [customerId, items]
      properties:
        customerId: { type: string, format: uuid }
        items:
          type: array
          minItems: 1
          maxItems: 100
          items:
            $ref: "#/components/schemas/OrderItem"
```

### 7. Breaking change inside a version
Bad
```
v1 Order: { "customerName": "Ana" }  becomes  { "customer": { "name": "Ana" } }
```
Good
```
v1 Order: { "customerName": "Ana", "customer": { "name": "Ana" } }
v2 Order: { "customer": { "name": "Ana" } }
```

### 8. Shared database
Bad
```
billing-service runs: SELECT * FROM orders_service.orders WHERE id = $1
```
Good
```
billing-service calls: GET /v1/orders/{orderId} on orders-service through the centralized HTTP client
```
