# tests-skill

A skill with the rules for writing tests in any stack and any layer. Ask for tests and the agent finds the layer (frontend, backend, devops or data), the test types and the stack, reads only the files that match, and writes tests that prove real logic. It never tests the language or the framework.

Catalog site: https://diegopacheco.github.io/agent-skills/tests-skill/catalog/

## How it Works

1. You ask for something like `add tests to the orders service` or `write a chaos test for the payment client`.
2. The agent reads `SKILL.md` and finds three things: the layer, the test types and the stack. It reads the stack from the build files (`pom.xml`, `Cargo.toml`, `package.json` and others). It asks when the code does not tell it.
3. When no type is named, it picks the types from the layer and type matrix, cheapest first.
4. It reads `principles.md` with the 41 rules, each with a bad and a good test, then only the matching `layers/`, `types/` and `stacks/` files (progressive disclosure).
5. It writes the tests with the tools of that stack, gates line coverage at 80%, branch coverage at 70% and cyclomatic complexity at 15 per function.
6. It is done only when the new tests fail on broken logic, the suite passes, and the output shows how many tests ran per type. 0 tests is a failure.

## Layers

| Layer | Code under test |
|---|---|
| `frontend` | web, mobile and desktop UI, components, client state, styles |
| `backend` | REST APIs, services, domain logic, workers, CLIs |
| `devops` | infrastructure as code, containers, pipelines, scripts, deploys, Kubernetes |
| `data` | schemas, migrations, queries, ETL and streaming pipelines, data quality |

## Test types

`unit`, `integration`, `e2e`, `contract`, `property-based`, `snapshot`, `css`, `fuzz`, `stress`, `chaos` and `mutation`. Each has its own file in `types/` with when to write it per layer, when not to, rules, the tool per stack and bad vs good samples.

## Stacks

The same stacks as `stacks-skill`.

| Stack | Test tools | Coverage | Complexity |
|---|---|---|---|
| `java` | JUnit 6.1.x, AssertJ, Testcontainers 2.x, jqwik 1.10.x, Jazzer, PIT | JaCoCo | arborist |
| `kotlin` | Kotest 6.1.x, Testcontainers 2.x, Jazzer, PIT | Kover | arborist |
| `scala` | ScalaTest 3.2.20, ScalaCheck, testcontainers-scala, Jazzer, Stryker4s | sbt-scoverage | lizard |
| `ts` | Vitest 4.x, Testing Library, fast-check, Playwright, StrykerJS | Vitest V8 coverage | oxlint |
| `nodejs` | node:test, Testcontainers, fast-check, Jazzer.js, StrykerJS | node:test coverage | oxlint |
| `rust` | cargo-nextest, proptest, insta, testcontainers, cargo-fuzz, cargo-mutants | cargo-llvm-cov | arborist |
| `go` | testing, rapid, testcontainers-go, native fuzzing, gremlins | go cover and gobco | arborist |
| `python` | uv, pytest 9.x, Hypothesis, syrupy, testcontainers, Atheris, mutmut | coverage.py | ruff C901 |
| `c` | CTest, libFuzzer, Mull | gcovr | arborist |
| `cpp` | GoogleTest 1.17.x, FuzzTest, Mull | gcovr | arborist |
| `swift` | Swift Testing, XCUITest, swift-snapshot-testing, Muter | llvm-cov | arborist |
| `blood` | `blood test`, `verify`, `std.sim`, `blood test --fuzz` | none yet | `blood map --hotspots` |

Shared by every stack: Schemathesis for contract tests against `openapi.yml`, k6 for stress, Toxiproxy and Chaos Mesh for chaos, Playwright for web e2e and css visual tests.

## Features

* Three coordinates: every test has a layer, a type and a stack, and the agent finds all three before writing.
* Layer and type matrix: which types are core, worth adding, rare or never for frontend, backend, devops and data.
* 15 principles, 10 dos and 16 don'ts, each with a bad and a good test in one of the 11 languages.
* Don't test the language or the framework: no tests for `java.util`, Hibernate, Spring wiring, Jackson, React props, serde, Tokio, Python `dict` or Go `strings`.
* Coverage gates: line 80% and branch 70% as two separate gates in every stack except `blood`, which has no coverage tool yet. Where a tool prints one number, the script reads its JSON.
* Complexity gate: cyclomatic complexity 15 per function, test code included. Rust based tools first: ruff, oxlint and arborist.
* One script per test type, all called by `test-all.sh`, and a run with 0 tests fails.
* Rust based tools when one does the job: uv, ty, ruff, oxlint, cargo-nextest, arborist.

## Install

```bash
./install.sh          # asks: claude, codex, agy or all
./install.sh claude
./install.sh codex
./install.sh agy
./install.sh all
```

## Uninstall

```bash
./uninstall.sh        # asks: claude, codex, agy or all
./uninstall.sh claude
./uninstall.sh codex
./uninstall.sh agy
./uninstall.sh all
```

Installs to and removes from `~/.claude/skills/tests-skill`, `~/.codex/skills/tests-skill` and `~/.gemini/antigravity/skills/tests-skill`.

## Layout

- `SKILL.md`: how to pick the layer, the type and the stack, the matrix, principles, dos, don'ts, coverage and complexity
- `principles.md`: the 41 rules with bad vs good tests
- `layers/<layer>.md`: what to test in frontend, backend, devops and data
- `types/<type>.md`: one file per test type
- `stacks/<lang>.md`: test tools, commands, coverage, complexity and bad vs good tests per language
- `install.sh`, `uninstall.sh`: install for Claude Code, Codex, Antigravity or all
- `tests-site/`: catalog site to browse and search the skill, published at https://diegopacheco.github.io/agent-skills/tests-skill/catalog/, not installed with it (see `tests-site/README.md`)
