# snapshot tests

## What it is
A snapshot test saves a big output the first time it runs and compares every later run with the saved copy. The saved copy is a file in the repo that a person reviewed. When the output changes, the test fails and shows the diff, and a person decides if the change was meant.

Java, Kotlin, Scala, Go, C and C++ use golden files: a plain file under the test resources and a small helper that compares and, when asked, rewrites it. The other stacks use their snapshot tool.

It answers one question: did this big output change when I did not mean it to?

## When to write it
| Layer | Use | What to test |
|---|---|---|
| `frontend` | yes | output too big to assert field by field and read by a person: a generated email HTML, a CSV export, the text of a long legal notice. Not whole pages |
| `backend` | rare | a generated document (invoice PDF text, report CSV), an error catalog, the JSON of a public webhook payload |
| `devops` | yes | rendered config: the Kubernetes manifests a script or a module renders, a generated `Containerfile`, the plan JSON of a tofu module |
| `data` | rare | the output of a report query or a pipeline on a small fixed input, when the report is read as a whole |

## When not to write it
* The output is small. Assert the exact value instead, the test name then says what matters.
* To pin a whole page or a whole component tree. Nobody reads a 400 line diff, it gets approved blindly. Use Testing Library queries for behaviour and a css test for the look.
* The output has values that change every run (ids, timestamps, random order) and you cannot inject or redact them.
* As a way to skip thinking about the expected value. If you cannot say why the snapshot is right, it is not a test.

## Rules
* Small and readable: one snapshot per test, under about 100 lines, in a text format (JSON with sorted keys, CSV, YAML, plain text). No binary blobs.
* Deterministic: fix the clock, the ids and the seed, sort maps and sets, or redact the field with the tool (`insta` redactions, a syrupy matcher). A snapshot that changes every run is flaky.
* Read the snapshot before you commit it. The first run writes it, a person checks it line by line.
* Review every snapshot diff in the pull request like code. An update is a change in behaviour.
* Update only on purpose, with the update command, never in CI. CI fails on a missing or changed snapshot.
* Delete obsolete snapshots. The update commands that clean them up are in the table below.
* The test name says what the output is for, so a reviewer knows what to look at in the diff.
* Snapshots live with the unit tests, in a `__snapshots__`, `snapshots` or `testdata` folder, and run with `test-unit.sh`.

## Tools per stack
| Stack | Tool | Command |
|---|---|---|
| `java` | golden files in `src/test/resources/golden` with JUnit 6.1.x and AssertJ 3.x | `mvn test`, update with `mvn test -Dgolden.update=true` |
| `kotlin` | golden files in `src/test/resources/golden` with Kotest 6.1.x | `./gradlew test`, update with `./gradlew test -Dgolden.update=true` |
| `scala` | golden files in `src/test/resources/golden` with ScalaTest 3.2.20 | `sbt test`, update with `sbt -Dgolden.update=true test` |
| `ts` | Vitest snapshots (`toMatchFileSnapshot`, `toMatchInlineSnapshot`) | `bunx vitest run`, update with `bunx vitest run -u` |
| `nodejs` | `node:test` snapshot (`t.assert.snapshot`) | `node --test`, update with `node --test --test-update-snapshots` |
| `rust` | insta 1.x with cargo-insta | `cargo insta test`, review with `cargo insta review` |
| `go` | golden files in `testdata/` with an `-update` flag | `go test ./internal/report`, update with `go test ./internal/report -update` |
| `python` | syrupy | `uv run pytest`, update with `uv run pytest --snapshot-update` |
| `c` | golden files compared by the test executable | `ctest --preset release -L unit` |
| `cpp` | golden files with GoogleTest 1.17.x | `ctest --preset release -L unit` |
| `swift` | swift-snapshot-testing 1.x with `.dump` or `.json` strategies | `swift test`, record with the `.snapshots(record: .all)` trait |
| `blood` | `assert` against a literal string in the test | `blood test` |

The Java, Kotlin and Scala `golden.update` property is read by your own golden file helper, it is not a tool flag. Gradle and a forked sbt do not pass `-D` to the test JVM on their own: forward it with `systemProperty` in the Gradle `test` task and with `Test / javaOptions` in sbt. insta needs its `json` and `redactions` features for the Rust sample below.

## Bad vs Good

### Snapshot the output a person reads, not the whole page
Bad
```tsx
test("receipt", () => {
  const { container } = render(<ReceiptPage orderId="ord_1" />);
  expect(container).toMatchSnapshot();
});
```
Good
```ts
test("receipt email lists every line and the tax so the buyer can claim it back", async () => {
  const html = renderReceiptEmail(anOrder().withLines(2).withTax("0.10").paidAt("2026-03-01T10:00:00Z").build());
  await expect(html).toMatchFileSnapshot("./__snapshots__/receipt-email.html");
});
```

### Redact the values that change every run
Bad
```rust
#[test]
fn invoice() {
    let invoice = Invoice::issue(&order(), Utc::now(), Uuid::new_v4());
    insta::assert_json_snapshot!(invoice);
}
```
Good
```rust
#[test]
fn invoice_payload_keeps_the_fields_the_accounting_webhook_reads() {
    let invoice = Invoice::issue(&order(), fixed_time("2026-03-01T10:00:00Z"), Uuid::new_v4());
    insta::assert_json_snapshot!(invoice, { ".id" => "[invoice_id]" });
}
```

### Fix the clock and sort the rows
Bad
```python
def test_export(snapshot: SnapshotAssertion) -> None:
    rows = {c.id: c for c in load_customers()}
    assert export_csv(rows.values(), generated_at=datetime.now()) == snapshot
```
Good
```python
def test_churn_export_keeps_the_column_order_the_finance_sheet_imports(snapshot: SnapshotAssertion) -> None:
    customers = [a_customer("bob", churned="2026-02-10"), a_customer("ana", churned="2026-02-01")]

    csv = export_csv(customers, generated_at=datetime(2026, 3, 1, tzinfo=UTC))

    assert csv == snapshot
```

### Golden file with an explicit update flag
Bad
```go
func TestRender(t *testing.T) {
	got := Render(deployment("shop", 3))
	os.WriteFile("testdata/deployment.golden.yaml", got, 0o644)
}
```
Good
```go
var update = flag.Bool("update", false, "rewrite golden files")

func TestRenderedDeploymentKeepsThreeReplicasAndLimitsSoTheClusterNeverOvercommits(t *testing.T) {
	got := Render(deployment("shop", 3))

	assertGolden(t, "deployment.golden.yaml", got)
}

func assertGolden(t *testing.T, name string, got []byte) {
	t.Helper()
	path := filepath.Join("testdata", name)
	if *update {
		if err := os.WriteFile(path, got, 0o644); err != nil {
			t.Fatal(err)
		}
	}
	want, err := os.ReadFile(path)
	if err != nil {
		t.Fatal(err)
	}
	if !bytes.Equal(got, want) {
		t.Fatalf("rendered deployment differs from %s, run go test -update and review the diff\n%s", path, got)
	}
}
```

### node:test snapshot of a stable value
Bad
```ts
test("errors", (t) => {
  t.assert.snapshot(buildErrorCatalog());
  t.assert.snapshot(process.env);
});
```
Good
```ts
test("error catalog keeps every public code so client apps never get an unknown error", (t) => {
  t.assert.snapshot(buildErrorCatalog().map(({ code, status }) => ({ code, status })));
});
```
