---
name: tests-skill
description: Test rules for every layer, test type and stack. Picks the layer (frontend, backend, devops, data), the test types (unit, integration, e2e, contract, property-based, snapshot, css, fuzz, stress, chaos, mutation) and the stack (java, scala, kotlin, ts, nodejs, rust, go, python, c, cpp, swift, blood), then writes tests that prove real logic and never test the language or the framework. Use when the user asks to write, add, plan, review or fix tests, names a test type such as "unit test", "integration test", "e2e", "contract test", "property based", "snapshot", "css test", "fuzz", "stress test", "chaos test" or "mutation test", or says "tests skill", "tests-skill" or "test skill".
allowed-tools: [Bash, Read, Write, Edit, AskUserQuestion]
---

## How to pick
Every test has three coordinates. Find all three before writing a test.

1. Layer: the part of the system the code under test lives in. `frontend`, `backend`, `devops` or `data`.
2. Type: the question the test answers. `unit`, `integration`, `e2e`, `contract`, `property-based`, `snapshot`, `css`, `fuzz`, `stress`, `chaos` or `mutation`.
3. Stack: the language and its tools. `java`, `scala`, `kotlin`, `ts`, `nodejs`, `rust`, `go`, `python`, `c`, `cpp`, `swift` or `blood`. The names and aliases are the same as in `stacks-skill`: `typescript`, `react`, `bun` mean `ts`. `node`, `express` mean `nodejs`. `golang` means `go`. `py` means `python`. `kt` means `kotlin`. `rs` means `rust`. `c++`, `cxx` mean `cpp`. `ios`, `swiftui` mean `swift`. `blood-lang`, `bloodlang` mean `blood`.

* Read the stack from the build files when the project exists (`pom.xml`, `build.sbt`, `build.gradle.kts`, `package.json`, `Cargo.toml`, `go.mod`, `pyproject.toml`, `CMakeLists.txt`, `Package.swift`, `package.blood`). Ask only when the code does not tell you.
* When the user asks for "tests" with no type, pick the types from the matrix below for the layer, cheapest first.
* If the layer, the type or the stack is unclear, ask the user with AskUserQuestion and show the options. Never guess.
* Use the test tools listed in the stack file. Do not add a test library outside that list unless the user asks.
* Prefer the faster Rust based tool when one does the job: `uv` over `pip`, `ty` over `mypy`, `ruff` over `flake8` and `pylint`, `oxlint` over `ESLint`, `cargo-nextest` over the plain `cargo test` runner.
* If a version listed in a stack file is not available, stop and tell the user, then use the latest stable version only after the user agrees.

## Progressive disclosure
Read this file first, then [principles.md](principles.md) for the bad vs good code of every principle, do and don't below. Then read only the layer, type and stack files that match the work. Do not load the others.

### Layers
| Layer | Load when the code under test is | File |
|---|---|---|
| `frontend` | a web, mobile or desktop UI, components, client state, styles | [layers/frontend.md](layers/frontend.md) |
| `backend` | a REST API, a service, domain logic, a worker, a CLI | [layers/backend.md](layers/backend.md) |
| `devops` | infrastructure as code, containers, pipelines, scripts, deploys, Kubernetes | [layers/devops.md](layers/devops.md) |
| `data` | schemas, migrations, queries, ETL and streaming pipelines, data quality | [layers/data.md](layers/data.md) |

### Types
| Type | Question it answers | File |
|---|---|---|
| `unit` | Does this rule give the right answer for this input? | [types/unit.md](types/unit.md) |
| `integration` | Does my code work with the real database, queue or HTTP server it talks to? | [types/integration.md](types/integration.md) |
| `e2e` | Can a user finish this journey through the whole running system? | [types/e2e.md](types/e2e.md) |
| `contract` | Do the provider and its consumers still agree on the wire format? | [types/contract.md](types/contract.md) |
| `property-based` | Does this rule hold for every input, not only the ones I thought of? | [types/property-based.md](types/property-based.md) |
| `snapshot` | Did this big output change when I did not mean it to? | [types/snapshot.md](types/snapshot.md) |
| `css` | Does the page still look right at every size, theme and state? | [types/css.md](types/css.md) |
| `fuzz` | Can any input crash, hang or corrupt this parser or decoder? | [types/fuzz.md](types/fuzz.md) |
| `stress` | How much load until it breaks, and how does it break? | [types/stress.md](types/stress.md) |
| `chaos` | What happens when a dependency is slow, down or wrong? | [types/chaos.md](types/chaos.md) |
| `mutation` | Would my tests notice if the code was wrong? | [types/mutation.md](types/mutation.md) |

### Stacks
| Stack | File |
|---|---|
| `java` | [stacks/java.md](stacks/java.md) |
| `scala` | [stacks/scala.md](stacks/scala.md) |
| `kotlin` | [stacks/kotlin.md](stacks/kotlin.md) |
| `ts` | [stacks/ts.md](stacks/ts.md) |
| `nodejs` | [stacks/nodejs.md](stacks/nodejs.md) |
| `rust` | [stacks/rust.md](stacks/rust.md) |
| `go` | [stacks/go.md](stacks/go.md) |
| `python` | [stacks/python.md](stacks/python.md) |
| `c` | [stacks/c.md](stacks/c.md) |
| `cpp` | [stacks/cpp.md](stacks/cpp.md) |
| `swift` | [stacks/swift.md](stacks/swift.md) |
| `blood` | [stacks/blood.md](stacks/blood.md) |

Each stack file has the test tools and versions, the tool for every test type, how to run each type, what not to test in that language and bad vs good test samples. Write tests that look like the good samples.

## Layer and type matrix
`core` means every project in that layer needs it. `yes` means add it when the code has that risk. `rare` means only with a clear reason. `no` means do not write it.

| Type | frontend | backend | devops | data |
|---|---|---|---|---|
| `unit` | core | core | yes | core |
| `integration` | yes | core | yes | core |
| `e2e` | core | yes | yes | yes |
| `contract` | yes | core | no | yes |
| `property-based` | yes | core | rare | core |
| `snapshot` | yes | rare | yes | rare |
| `css` | core | no | no | no |
| `fuzz` | rare | yes | rare | yes |
| `stress` | rare | core | yes | yes |
| `chaos` | yes | yes | core | yes |
| `mutation` | yes | yes | rare | yes |

## Test principles
* Test behaviour, not implementation: call the public API of the module and check what comes out. A refactor that keeps the behaviour must keep every test green.
* A test must be able to fail: before you trust a new test, break the line it covers and watch it go red. A test that stays green when the logic is wrong is worse than no test.
* Name the rule, not the method: the test name says what the business needs and why (`order over 100 gets free shipping so carts above the threshold never pay twice`), never `testCalculate` or `test1`.
* One reason to fail: one behaviour per test. Several asserts are fine when they check the same outcome.
* Arrange, act, assert: three visible blocks. No logic, loops or ifs in the test body, except table driven and property-based tests.
* Deterministic: inject the clock, the ID generator and the random seed. No `sleep`, no wall clock, no dependence on test order, no shared mutable state between tests.
* The cheapest test that can catch the bug: a rule goes in a unit test, a SQL query goes in an integration test against the real database, a user journey goes in an e2e test. Many unit tests, fewer integration tests, few e2e tests.
* Real dependencies for what you own, fakes for what you do not: run your own Postgres, Kafka or Redis in a container. Fake third party APIs at the HTTP level with a local stub server.
* Hermetic: each test creates the data it needs and leaves nothing behind. Tests run in parallel and in any order.
* Containers stop when the tests end: the test script that starts a container stops it in a `trap '...' EXIT` set right after the start, so it stops on pass, fail and Ctrl-C. Never start a test container with `--restart always` or `unless-stopped` and leave it running. After the run, `podman ps` shows no test container.
* Exact asserts: assert the exact value, the exact error type and the exact status. `isNotNull()`, `toBeTruthy()` and `assert result` prove almost nothing.
* Small, named test data: build data with a builder or a factory function that sets only the fields that matter for the test.
* A bug fix starts with a failing test that reproduces the bug, then the fix turns it green.
* Flaky is broken: a test that fails sometimes is a bug. Find the cause and fix it, or delete the test. Never add retries to get green.
* Coverage is a signal, not a goal: low coverage shows what is untested. High coverage does not show that anything is tested well. Use mutation testing for that.
* Vacuously true is false: a run that executed 0 tests did not pass. Every test script prints how many tests ran and fails when it is 0.

## Do
* Test the edges, not only the happy path: empty, one, many, the limit, the limit plus one, null or missing, negative, unicode, time zones and money rounding.
* Test the code you wrote at the boundary: your SQL against the real database, your HTTP handler through a real HTTP call, your serializer config with the real JSON.
* Test that errors come out right: the error type, the status code and the message the caller sees.
* Use hand written fakes for the ports you own (`OrderRepository`, `Clock`, `PaymentGateway`). A fake is a small class with real behaviour in memory.
* Keep test code to the same standard as production code: typed, modular, no duplication, no comments.
* Give each test type its own script (`test-unit.sh`, `test-integration.sh`, `test-e2e.sh`), all called by `test-all.sh`.
* Gate line and branch coverage on every build, see Coverage below.
* Gate cyclomatic complexity on every build, see Cyclomatic complexity below.
* Write property-based tests for invariants: round trips, totals that must add up, orderings, idempotency.
* Keep unit tests fast: the whole unit suite under 10 seconds, each test under 100ms, no containers and no network in a unit test.

## Don't
* Don't test the language or its standard library: no tests for `java.util`, `List.add`, Kotlin `data class` `equals`, Scala collections, JavaScript `Array.map`, `JSON.parse`, Rust `Vec` or `Option`, Go `strings` or `sort`, Python `dict` or `dataclass`, C `strlen`, C++ `std::vector`, Swift `Codable` defaults.
* Don't test the framework: no tests that Hibernate saves an entity, that Spring injects a bean, that Jackson maps a field, that React renders a prop, that Express routes a path, that serde derives work, that Tokio runs a task, that SwiftUI shows a `Text`, or that Postgres enforces a `NOT NULL` you did not write.
* Don't test trivial code: getters, setters, records, data classes, constructors, generated code, constants and enums with no logic.
* Don't mock what you don't own: no mocks of `HttpClient`, `ResultSet`, `fetch`, `requests` or the ORM. Wrap it behind a port you own and fake the port, or run the real thing.
* Don't mock the class under test, value objects or data. Build them for real.
* Don't verify call counts on fakes unless the call itself is the behaviour (an email sent once, a payment charged once).
* Don't test private methods. Test them through the public API, or move them to their own module when they deserve their own tests.
* Don't use `sleep` to wait. Wait for the condition with a timeout.
* Don't swap the real database for an in-memory one (H2 for Postgres, SQLite for MySQL). It tests a different SQL dialect.
* Don't write a test with no assert, and don't catch an exception in a test to make it pass.
* Don't skip or disable a test to get a green build. A skipped test needs an issue link and an owner.
* Don't copy the production formula into the test to compute the expected value. Write the expected value as a literal.
* Don't snapshot everything. A snapshot nobody reads gets approved blindly.
* Don't call real third party services, shared environments or production from a test.
* Don't run stress or chaos tests against production or a shared environment without the owner's approval.
* Don't chase 100% coverage with tests that assert nothing.

## Coverage
Every stack except `blood` measures line and branch coverage on every build, in every layer. Coverage shows what is untested, it does not show what is tested well.

* Gate: line coverage at least 80% and branch coverage at least 70%. Below the gate the build fails, the same as a failing test.
* Measure the code you wrote: leave out generated code, `main` and bootstrap, migrations and records or DTOs with no logic. Write each exclusion in the coverage config with the reason in the commit message.
* Never lower the gate to get a green build. Add the missing tests, or tell the user why the code cannot be tested.
* Line and branch are two separate gates. When a tool prints only one combined number, the coverage script reads the JSON or summary output and checks both.
* `test-coverage.sh` runs the coverage, prints the line and branch numbers and fails under the gate.
* Mutation score gate: at least 70% of mutants killed on the core modules, run before a release or on a schedule by `test-mutation.sh`. See [types/mutation.md](types/mutation.md).

| Stack | Tool | How |
|---|---|---|
| `java` | JaCoCo 0.8.x | `mvn verify` with a `jacoco:check` rule: `LINE` 0.80 and `BRANCH` 0.70 |
| `kotlin` | Kover 0.9.x | `./gradlew koverVerify` with bounds `LINE` 80 and `BRANCH` 70 |
| `scala` | sbt-scoverage 2.x | `sbt coverage test coverageReport` with `coverageMinimumStmtTotal := 80` and `coverageMinimumBranchTotal := 70` |
| `ts` | Vitest 4.x with `@vitest/coverage-v8` | `bunx vitest run --coverage` with thresholds `lines: 80` and `branches: 70`. Bun stays the package manager. `bun test --coverage` has no branch coverage, so ts tests run on Vitest |
| `nodejs` | `node:test` built in coverage | `node --test --experimental-test-coverage --test-coverage-lines=80 --test-coverage-branches=70` |
| `rust` | cargo-llvm-cov with cargo-nextest | `cargo +nightly llvm-cov nextest --branch --fail-under-lines 80 --json --summary-only`, then the script reads `branches.percent` and fails under 70. Branch coverage needs nightly, the build and the app stay on stable |
| `go` | `go test -coverprofile` and gobco | lines from `go tool cover -func`, branches from the `gobco` summary. The script checks 80 and 70 |
| `python` | coverage.py 7.x with pytest-cov | `uv run pytest --cov --cov-branch`, then `uv run coverage json`. The script checks lines 80 and branches 70 from the JSON |
| `c` | gcovr 8.x | build with `--coverage`, run CTest, then `gcovr --fail-under-line 80 --fail-under-branch 70` |
| `cpp` | gcovr 8.x | build with `--coverage`, run CTest, then `gcovr --fail-under-line 80 --fail-under-branch 70` |
| `swift` | llvm-cov from the toolchain | `swift test --enable-code-coverage`, then `llvm-cov report`. Swift reports branch coverage as 0, so region coverage at 70% is the branch gate and lines at 80% |
| `blood` | none in Blood 0.0.26 | no coverage gate. Tell the user, and use the three checks in [stacks/blood.md](stacks/blood.md) in its place |

| Layer | What coverage means there |
|---|---|
| `frontend` | the stack tool over components, hooks, state and view models. Pages that only compose components are covered by e2e tests, not unit coverage |
| `backend` | the stack tool over handlers, services, domain and repositories |
| `data` | the stack tool over pipeline and transform code. SQL has no line coverage: every query, view, function, constraint and migration (up and down) you wrote has an integration test on the real database |
| `devops` | bash scripts get bats tests and line coverage with kcov. No tool gives branch coverage for bash, so every `if` and `case` arm has a bats test. Infrastructure has no line coverage: every module has a `tofu test` and every policy rule has a conftest test with one passing and one failing input |

## Cyclomatic complexity
Cyclomatic complexity counts the paths through a function. More paths need more tests and hide more bugs.

* Target: 10 or less per function. Gate: the build fails above 15.
* Test code has the same gate. A test with branches is a test that needs its own test.
* Fix a function over the gate by splitting it into named steps, replacing nested `if` with early returns, or replacing a long `switch` with a lookup table. Never raise the gate and never add an ignore.
* `test-complexity.sh` runs the tool, prints the top 10 functions by complexity and fails above the gate.

| Stack | Tool | How |
|---|---|---|
| `python` | ruff (Rust) | `uv run ruff check --select C901` with `lint.mccabe.max-complexity = 15` |
| `ts` | oxlint (Rust) | `bunx oxlint -c .oxlintrc.json` with `"complexity": ["error", { "max": 15 }]` in the config |
| `nodejs` | oxlint (Rust) | `npx oxlint -c .oxlintrc.json` with `"complexity": ["error", { "max": 15 }]` in the config |
| `java`, `kotlin`, `go`, `rust`, `c`, `cpp`, `swift` | arborist-cli 0.2.x (Rust, binary `arborist`) | the command below prints every function over the gate, and the script fails when it prints anything |
| `blood` | `blood map --hotspots` | the script in [stacks/blood.md](stacks/blood.md) reads its JSON and fails above 15. arborist does not read Blood |
| `scala` | lizard | `uvx lizard -C 15 -w src/main/scala`. No Rust based tool reads Scala |

The arborist gate. Its `--threshold` flag gates cognitive complexity, not cyclomatic, so read the JSON instead:
```bash
arborist src --gitignore --format json \
  | jq -r '.[] | .path as $p | .functions[] | select(.cyclomatic > 15) | "\($p):\(.start_line) \(.name) \(.cyclomatic)"' > over.txt
[ ! -s over.txt ] || { cat over.txt; echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }
```

| Layer | What complexity means there |
|---|---|
| `frontend` | the stack tool over components, hooks and state. A component over the gate is split into smaller components |
| `backend` | the stack tool over every function and method |
| `data` | the stack tool over pipeline code. SQL is linted with sqruff (Rust), and one query answers one question |
| `devops` | no cyclomatic tool reads bash or HCL. shellcheck and tflint run on every build, bash functions stay under 40 lines with at most 2 levels of nesting |

## Where the tests live
Each stack file gives the exact folders and commands. The shared rule:

| Type | Lives in | Runs with |
|---|---|---|
| `unit` | next to the code or in the stack's unit test folder | `test-unit.sh` |
| `integration` | its own folder or name pattern, such as `*IT`, `tests/integration` | `test-integration.sh` |
| `e2e` | `e2e/` at the root of the app | `test-e2e.sh` |
| `contract` | `contract/` next to `openapi.yml` | `test-contract.sh` |
| `property-based` | with the unit tests | `test-unit.sh` |
| `snapshot` | with the unit tests, snapshots in a `__snapshots__` or `snapshots` folder | `test-unit.sh` |
| `css` | `e2e/visual/` | `test-css.sh` |
| `fuzz` | `fuzz/` | `test-fuzz.sh` |
| `stress` | `stress/` | `test-stress.sh` |
| `chaos` | `chaos/` | `test-chaos.sh` |
| `mutation` | config only | `test-mutation.sh` |

## Done
* The new tests fail when the logic they cover is broken. Check it by breaking the line, or by running mutation testing on the module.
* The whole suite passes, and the output shows how many tests ran per type. 0 tests is a failure.
* No test was skipped, disabled or retried to get green. If one was, say so.
* Tell the user which types were added, which were left out and why.
