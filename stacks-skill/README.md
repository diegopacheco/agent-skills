# stacks-skill

A skill with a fixed set of technology stacks. Name one, such as `java stack` or `java-stack`, and the agent builds with exactly that stack and its versions. If the stack is unclear, the agent asks you to pick one from the list.

## How it Works

1. You ask for something like `create a todo api with the rust stack`.
2. The agent matches `rust stack`, `rust-stack` or an alias such as `golang` to one stack in `SKILL.md`.
3. If no stack matches, or more than one fits, it asks you to choose.
4. It reads only that stack's file in `stacks/` (progressive disclosure), with the idiomatic way to write the language, the principles, the centralization rules and bad vs good code samples.
5. It builds with only that stack's tools and versions, keeping the code modular and typed, with no comments and with tests.
6. If a listed version is not available, it stops and asks before using another one.
7. If you are building a backend, it also reads `layers/backend.md`: contract first with `openapi.yml` linted by Redocly, SOA principles and REST design rules. If you are building a UI, it also reads `layers/frontend.md` with the frontend UX principles.

## Stacks

| Stack | What it uses |
|---|---|
| `java` | Java 25, Maven, Spring Boot 4.2.0, Spring Data JDBC, Postgres, HikariCP, modular code |
| `scala` | Scala 3.10.1, sbt, Netty, Spring Boot 4.2.0, Postgres, HikariCP, proper types, modular code |
| `kotlin` | Kotlin 2.x, Java 25, Gradle wrapper, Spring Boot 4.2.0, Postgres, HikariCP, proper types, modular code |
| `ts` | TypeScript 7.x, Bun 1.5.x, Vite, React 19.3.x, TanStack 1.x (Router, Query, Table, Form), proper types, modular code |
| `nodejs` | Node.js 26, npm, TypeScript 7.x, Express.js, proper types, modular code |
| `rust` (`rs`) | Rust 1.100.1 edition 2024, Tokio, async functions that return `Result`, traits, modular code, release mode for the finished app and all scripts, no debug leftovers |
| `go` | Go 1.26.x, proper types, modular packages |
| `python` | Python 3.15.x, uv, ty, Granian, type hints, modular code, tests |
| `c` | C23, Clang 23.x or GCC 16.x, CMake 4.4.x presets, Ninja, libcurl, libpq, CTest, sanitizers, release builds |
| `cpp` (`c++`) | C++26, Clang 23.x or GCC 16.x, CMake 4.4.x presets, Ninja, cpp-httplib, nlohmann/json, libpqxx, GoogleTest, `std::expected`, RAII, release builds |
| `swift` | Swift 6.4, Swift 6 language mode, Xcode 27.x, SwiftUI, Observation, SwiftData, URLSession async/await, os Logger, Swift Testing, release builds |
| `blood` | Blood 0.0.26 pinned, `http`, `sql` with SQLite, `log`, `verify`, services and layers, `blood check` and `blood lint`, release builds. Pre-alpha: breaks between releases |

## Features

* Fixed stacks: every project made with a stack gets the same tools and versions.
* Flexible names: `java stack`, `java-stack`, `java_stack` and aliases like `typescript`, `golang` or `rs` all match.
* Asks when unsure: if the stack is unclear, the agent shows the list instead of guessing.
* Shared rules: modular code, proper types, no comments, few libraries and tests for every stack.
* Principles: separation of concerns, DRY and interfaces at the boundaries.
* Centralization rules: one logger, one REST client, one config, one error mapper, one DB pool, one clock. If the codebase has one, every call site must use it.
* Bad vs good samples: 13 to 16 per language, showing idiomatic code.
* Backend layer: for any stack, contracts are written first in `openapi.yml`, follow SOA principles and REST design (resources, status codes, Problem Details errors, cursor pagination, idempotency keys, ETags, additive versioning), plus security, reliability, persistence, operations and backend test rules. `openapi.yml` is linted on every build with Redocly CLI and a `redocly.yaml` that turns those rules into lint errors.
* Frontend layer: for any UI stack (`ts`, `swift` or others), perceived latency with skeleton screens, optimistic UI, progressive disclosure, information scent and vacuously true, plus 11 visual design principles (visual hierarchy, whitespace, 8-point grid, type scale, one accent colour, contrast ratio, optical alignment, empty state, micro-interaction, affordance and restraint), with 8 bad vs good samples.

## Install

```bash
./install.sh          # asks: claude, codex or both
./install.sh claude
./install.sh codex
./install.sh both
```

## Uninstall

```bash
./uninstall.sh        # asks: claude, codex or both
./uninstall.sh claude
./uninstall.sh codex
./uninstall.sh both
```

Installs to and removes from `~/.claude/skills/stacks-skill` and `~/.codex/skills/stacks-skill`.

## Layout

- `SKILL.md`: how to pick a stack, shared rules, principles, centralization rules
- `stacks/<lang>.md`: one file per stack with versions, idioms and bad vs good samples
- `layers/backend.md`: backend rules loaded with any stack when building a service
- `layers/frontend.md`: frontend UX rules loaded with any stack when building a UI
- `install.sh`: installs the skill for Claude Code, Codex or both
- `uninstall.sh`: removes the skill from Claude Code, Codex or both
- `stack-site/`: local catalog site to browse and search the stacks, not installed with the skill (see `stack-site/README.md`)
