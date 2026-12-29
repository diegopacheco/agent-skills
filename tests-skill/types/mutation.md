# mutation tests

## What it is
A mutation tool makes small changes to your code, one at a time: `>=` becomes `>`, `+` becomes `-`, `true` becomes `false`, a call is removed, a return value is replaced. Each changed copy is a mutant. The tool runs your tests against every mutant. A mutant that makes a test fail is killed. A mutant that leaves every test green survived, and shows a line your tests run but do not check.

The mutation score is killed mutants divided by all mutants. Coverage says a line ran. The mutation score says a test noticed when the line was wrong.

## When to write it
| Layer | Use | What to test |
|---|---|---|
| `frontend` | yes | reducers, hooks with logic, formatters, validation rules. Not components that only lay out other components |
| `backend` | yes | domain rules and services: pricing, limits, state transitions, permission checks, money rounding |
| `devops` | rare | a policy with real rules. No tool mutates bash or Rego, so flip one condition by hand and check that a bats or conftest test fails |
| `data` | yes | transform and pipeline code: filters, joins in code, dedup, aggregation, date bucketing |

## When not to write it
* Unit tests are missing or red. Mutation testing measures tests you already have.
* The code is generated, a DTO, a record, config wiring, logging or `main`. Exclude it in the config.
* On every commit for the whole repository. A full run takes minutes to hours. Run it on the changed modules in the pull request and on everything nightly.
* To chase a 100% score. Some mutants are equivalent: the change does not change behaviour. Mark them and move on.

## Rules
* Gate: mutation score at least 70% on the modules you changed. The tool fails the build under the gate. Never lower it to get green. `blood` has no tool yet, so it has no gate.
* Read every surviving mutant. For each one, add a test that kills it, or write down why it is equivalent.
* A test that kills a mutant asserts the exact value at the edge: the limit, the limit plus one, zero, the rounding cent.
* Mutate production code only. Never mutate the tests, the test fixtures or generated code.
* Run mutation tests on top of a green suite. A red suite makes every mutant look killed.
* Timeouts count as killed: the mutant made an infinite loop and the test noticed.
* Keep the unit suite fast. Mutation runs the suite once per mutant, so a 10 second suite and 2000 mutants is hours.
* Use incremental mode where the tool has it (PIT history, Stryker `incremental`, cargo-mutants `--in-diff`) for pull requests.
* Mutation testing is config only. It lives in the build config and runs in `test-mutation.sh`, which prints killed, survived and total, and fails when total is 0.

## Tools per stack
| Stack | Tool | Command |
|---|---|---|
| `java` | PIT 1.x with pitest-junit5-plugin 1.2.x, `mutationThreshold` 70 | `mvn test-compile org.pitest:pitest-maven:mutationCoverage` |
| `kotlin` | PIT 1.x through the Gradle plugin `info.solidsoft.pitest`, `mutationThreshold` 70 | `./gradlew pitest` |
| `scala` | Stryker4s with `thresholds.break = 70` in `stryker4s.conf` | `sbt stryker` |
| `ts` | StrykerJS 9.x with `@stryker-mutator/vitest-runner` | `bunx stryker run` |
| `nodejs` | StrykerJS 9.x with the `command` runner set to `node --test` | `npx stryker run` |
| `rust` | cargo-mutants with nextest | `cargo mutants --test-tool=nextest` |
| `go` | gremlins with `unleash.threshold.efficacy` in `.gremlins.yaml` | `gremlins unleash --config .gremlins.yaml` |
| `python` | mutmut 3.x | `uv run mutmut run`, then `uv run mutmut export-cicd-stats` |
| `c` | Mull (compiler plugin plus `mull-runner`) | build with `-fpass-plugin=<mull-ir-frontend for your LLVM>`, then `mull-runner build/release/tests/order_test` |
| `cpp` | Mull with the GoogleTest binary | build with `-fpass-plugin=<mull-ir-frontend for your LLVM>`, then `mull-runner build/release/tests/order_test` |
| `swift` | Muter with `muter.conf.yml` (`muter init` writes it) | `muter`, check the flags with `--help` |
| `blood` | none reads Blood 0.0.26 | break the changed line by hand and run `blood test`, see [stacks/blood.md](../stacks/blood.md) |

Tool notes:
* The Stryker `command` runner has no per test coverage, so it runs the whole `node --test` suite for every mutant. Keep `mutate` to the changed folders.
* mutmut and Muter have no score gate of their own. `test-mutation.sh` reads their output and fails under 70.
* gremlins: set the threshold in `.gremlins.yaml`. The `--threshold-efficacy` flag is reported to be ignored in 0.6.0. Check the gate fails once with a weak test before you trust it.
* Mull ships one compiler plugin per LLVM version. Check that a Mull build exists for your Clang version before you pick the compiler.

## Bad vs Good

### A test that runs the line but does not check it
Bad
```ts
test("shipping", () => {
  expect(shipping(cents(10000))).toBeDefined();
});
```
Good
```ts
test("shipping is free from exactly 100 dollars so the banner promise holds at the threshold", () => {
  expect(shipping(cents(9999))).toEqual(cents(990));
  expect(shipping(cents(10000))).toEqual(cents(0));
});
```

### Kill the boundary mutant with the boundary value
Bad
```go
func TestCanRefund(t *testing.T) {
	if !CanRefund(day(1), day(5)) {
		t.Fatal("want refundable")
	}
}
```
Good
```go
func TestRefundsCloseAfterThirtyDaysSoTheReturnPolicyIsEnforcedToTheDay(t *testing.T) {
	tests := []struct {
		name    string
		elapsed int
		want    bool
	}{
		{"same day", 0, true},
		{"last refundable day", 30, true},
		{"one day late", 31, false},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := CanRefund(day(1), day(1+tt.elapsed)); got != tt.want {
				t.Fatalf("CanRefund after %d days = %v, want %v", tt.elapsed, got, tt.want)
			}
		})
	}
}
```

### PIT needs a target, a gate and the JUnit plugin
Bad
```xml
<plugin>
    <groupId>org.pitest</groupId>
    <artifactId>pitest-maven</artifactId>
    <version>${pitest.version}</version>
</plugin>
```
Good
```xml
<plugin>
    <groupId>org.pitest</groupId>
    <artifactId>pitest-maven</artifactId>
    <version>${pitest.version}</version>
    <dependencies>
        <dependency>
            <groupId>org.pitest</groupId>
            <artifactId>pitest-junit5-plugin</artifactId>
            <version>1.2.3</version>
        </dependency>
    </dependencies>
    <configuration>
        <targetClasses>
            <param>shop.order.*</param>
        </targetClasses>
        <excludedClasses>
            <param>shop.order.*Dto</param>
        </excludedClasses>
        <mutationThreshold>70</mutationThreshold>
        <timestampedReports>false</timestampedReports>
    </configuration>
</plugin>
```

### Stryker mutates the code, never the tests, and breaks the build
Bad
```json
{
  "mutate": ["src/**/*"],
  "testRunner": "vitest"
}
```
Good
```json
{
  "testRunner": "vitest",
  "mutate": ["src/**/*.ts", "src/**/*.tsx", "!src/**/*.test.ts", "!src/**/*.test.tsx", "!src/routeTree.gen.ts"],
  "thresholds": { "high": 85, "low": 70, "break": 70 },
  "reporters": ["clear-text", "progress", "html"]
}
```

### The gate must be read from where the tool reads it
Bad
```yaml
unleash:
  threshold-efficacy: 70
```
Good
```yaml
unleash:
  threshold:
    efficacy: 70
```

### A tool with no gate gets one in the script
Bad
```bash
#!/usr/bin/env bash
uv run mutmut run || true
echo "mutation done"
```
Good
```bash
#!/usr/bin/env bash
set -euo pipefail
uv run mutmut run
uv run mutmut export-cicd-stats
stats=mutants/mutmut-cicd-stats.json
total="$(jq '.total' "$stats")"
killed="$(jq '.killed + .timeout' "$stats")"
survived="$(jq '.survived' "$stats")"
[ "$total" -gt 0 ] || { echo "ERROR: 0 mutants were made" >&2; exit 1; }
score=$(( killed * 100 / total ))
echo "mutants: $total killed: $killed survived: $survived score: $score%"
[ "$score" -ge 70 ] || { echo "ERROR: mutation score $score% is under 70%" >&2; exit 1; }
```
