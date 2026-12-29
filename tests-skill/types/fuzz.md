# fuzz tests

## What it is
A fuzz test feeds a parser or decoder millions of random and mutated byte strings, guided by code coverage, and watches for a crash, a hang, a sanitizer error or a broken assert. Every input that finds new code is saved to a corpus. Every input that fails is saved as a crash file you can replay.

A fuzz test answers one question: can any input from outside crash, hang or corrupt this code?

## When to write it
| Layer | Use | What to test |
|---|---|---|
| `frontend` | rare | a hand written parser in the client: a markdown renderer, a CSV import, a query string decoder |
| `backend` | yes | every decoder of untrusted bytes: request body parsers, file uploads, binary protocols, custom date and money parsers, template engines, URL and header parsing you wrote |
| `devops` | rare | a tool you wrote that reads config or log files from users |
| `data` | yes | file importers (CSV, JSON lines, fixed width), schema decoders, the code that turns a raw event into a row |

## When not to write it
* The code only calls a well fuzzed library (`JSON.parse`, `serde_json`, `encoding/json`, Jackson). Fuzz your code around it, not the library.
* The input is trusted and comes from your own code.
* The function talks to a database, a file system or the network on every call. A fuzz target must run thousands of times per second in memory.
* You want to check a business rule over many inputs. That is a property-based test, see [property-based.md](property-based.md).

## Rules
* One fuzz target per decoder. The target takes bytes or a string and calls one public entry point.
* Catch only the errors the decoder documents (`InvalidOrder`, `ParseError`). Any other exception, panic or sanitizer report is a bug. Never catch everything.
* Add a check when you can: a round trip (`parse(encode(x)) == x`) or an invariant (`qty >= 0`) finds logic bugs, not only crashes.
* Seed the corpus with real valid inputs in `fuzz/corpus/<target>/`: a small order, a big order, an order with unicode. Fuzzing from nothing wastes hours.
* Build C, C++, Swift and Rust targets with AddressSanitizer and UndefinedBehaviorSanitizer. A memory bug that does not crash is still a bug.
* The harness itself must not have bugs: pass the pointer and the length, never `strlen` on fuzz input, never copy into a fixed buffer, free what you allocate.
* No global mutable state in the target. Each run starts from a clean state, or a crash will not replay.
* Every crash becomes a regression test: commit the crash file to the corpus, or copy it into a unit test, before you fix the bug.
* Two modes: in CI the corpus replays as a fast regression run (seconds). The long fuzz run (minutes to hours) runs nightly or before a release, with a time limit.
* `test-fuzz.sh` runs the regression mode on every build and fails when any corpus input fails or the corpus is empty.

## Tools per stack
| Stack | Tool | Command |
|---|---|---|
| `java` | Jazzer `@FuzzTest` on JUnit | `JAZZER_FUZZ=1 mvn test -Dtest=OrderParserFuzzTest` |
| `kotlin` | Jazzer `@FuzzTest` on JUnit | `JAZZER_FUZZ=1 ./gradlew test --tests '*FuzzTest'` |
| `scala` | Jazzer standalone with a `fuzzerTestOneInput` object | `jazzer --cp=<test classpath> --target_class=shop.OrderParserFuzz -max_total_time=300` |
| `ts` | Jazzer.js | `bunx jazzer fuzz/parse-order -- -max_total_time=300` |
| `nodejs` | Jazzer.js | `npx jazzer fuzz/parse-order -- -max_total_time=300` |
| `rust` | cargo-fuzz (libFuzzer, nightly only for the fuzz run) | `cargo +nightly fuzz run parse_order -- -max_total_time=300` |
| `go` | native fuzzing (`func FuzzX(f *testing.F)`) | `go test ./internal/order -run=^$ -fuzz=^FuzzParseOrder$ -fuzztime=5m` |
| `python` | Atheris | `uv run --python 3.14 python fuzz/parse_order.py -max_total_time=300` |
| `c` | libFuzzer (`-fsanitize=fuzzer,address,undefined`) | `./build/fuzz/parse_order_fuzz -max_total_time=300 fuzz/corpus/parse_order` |
| `cpp` | Google FuzzTest `FUZZ_TEST` | `./build/fuzz/order_fuzz_test --fuzz=OrderFuzz.ParseNeverCrashes` |
| `swift` | libFuzzer through `swiftc -sanitize=fuzzer,address` | `./build/parse-order-fuzz -max_total_time=300 fuzz/corpus/parse_order` |
| `blood` | `blood test --fuzz` on a test that takes `(seed: u64, mut random: std.Tape)` | `blood test --fuzz 300s line_tests.blood` |

Regression mode for CI, which replays the corpus and stops:
* Jazzer: `mvn test` or `./gradlew test` without `JAZZER_FUZZ` runs every `@FuzzTest` over its saved inputs.
* Go: `go test ./...` runs the `f.Add` seeds and every file in `testdata/fuzz/`.
* libFuzzer based tools (cargo-fuzz, Atheris, Jazzer.js, C, Swift): add `-runs=0` with the corpus folder, so each saved input runs once.
* FuzzTest: `ctest --preset release` runs each `FUZZ_TEST` for a short time as a normal test. For the time limit of a long run, check with `--help`.

Version notes:
* Atheris ships wheels up to Python 3.14 and does not install on 3.15. The app stays on 3.15. The fuzz run uses `uv run --python 3.14`.
* Jazzer `@FuzzTest` is a JUnit Jupiter extension. Check that the run count includes the fuzz tests on JUnit 6.1.x before you trust a green build.

## Bad vs Good

### Catching everything hides the crash
Bad
```java
@FuzzTest
void parse(FuzzedDataProvider data) {
    try {
        OrderParser.parse(data.consumeRemainingAsString());
    } catch (Exception ignored) {
    }
}
```
Good
```java
@FuzzTest
void orderParserRejectsBadInputWithInvalidOrderSoTheApiAnswers400Not500(FuzzedDataProvider data) {
    try {
        OrderParser.parse(data.consumeRemainingAsString());
    } catch (InvalidOrderException expected) {
        assertThat(expected.getMessage()).isNotBlank();
    }
}
```

### A crash only fuzz target misses the logic bug
Bad
```go
func FuzzParseOrder(f *testing.F) {
	f.Fuzz(func(t *testing.T, data []byte) {
		_, _ = ParseOrder(data)
	})
}
```
Good
```go
func FuzzParsedOrderEncodesBackToTheSameOrderSoNoFieldIsLostOnTheWire(f *testing.F) {
	f.Add([]byte(`{"sku":"pen","qty":1}`))
	f.Add([]byte(`{"sku":"café","qty":9999}`))
	f.Fuzz(func(t *testing.T, data []byte) {
		order, err := ParseOrder(data)
		if err != nil {
			return
		}
		again, err := ParseOrder(order.Encode())
		if err != nil {
			t.Fatalf("encoded order %q does not parse: %v", order.Encode(), err)
		}
		if again != order {
			t.Fatalf("round trip = %+v, want %+v", again, order)
		}
	})
}
```

### The harness must not crash before the code does
Bad
```rust
fuzz_target!(|data: &[u8]| {
    let text = std::str::from_utf8(data).unwrap();
    let _ = Order::parse(text);
});
```
Good
```rust
fuzz_target!(|data: &[u8]| {
    let Ok(text) = std::str::from_utf8(data) else { return };
    if let Ok(order) = Order::parse(text) {
        assert_eq!(Order::parse(&order.to_wire()), Ok(order));
    }
});
```

### Fuzz input has a length, not a terminator
Bad
```c
int LLVMFuzzerTestOneInput(const uint8_t *data, size_t size) {
    char line[256];
    memcpy(line, data, size);
    Order *order = nullptr;
    order_parse(line, strlen(line), &order);
    return 0;
}
```
Good
```c
int LLVMFuzzerTestOneInput(const uint8_t *data, size_t size) {
    Order *order = nullptr;
    if (order_parse((const char *)data, size, &order) == ORDER_OK) {
        order_destroy(order);
    }
    return 0;
}
```

### Only the documented error is allowed
Bad
```python
def fuzz(data: bytes) -> None:
    try:
        parse_csv_import(data)
    except Exception:
        pass


atheris.Setup(sys.argv, fuzz)
atheris.Fuzz()
```
Good
```python
with atheris.instrument_imports():
    from shop.imports import CsvImportError, parse_csv_import


def csv_import_rejects_bad_files_with_csv_import_error_so_one_bad_upload_never_stops_the_worker(data: bytes) -> None:
    try:
        rows = parse_csv_import(data)
    except CsvImportError:
        return
    assert all(row.qty >= 0 for row in rows)


atheris.Setup(sys.argv, csv_import_rejects_bad_files_with_csv_import_error_so_one_bad_upload_never_stops_the_worker)
atheris.Fuzz()
```
