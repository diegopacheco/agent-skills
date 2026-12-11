# go tests

## Stack
* Go 1.26 `testing` with table tests, no assert library
* rapid 1.3.x for property-based tests
* testcontainers-go 0.45.x with the `modules/postgres` module
* golden files in `testdata/` with an `-update` flag
* go native fuzzing with `testing.F`
* gremlins 0.8.x for mutation tests
* `go test -coverprofile` for lines and gobco 1.3.x for branches
* arborist-cli 0.2.x for cyclomatic complexity
* Schemathesis 4.x, k6 1.x, Toxiproxy 2.x and Playwright 1.x from the shared tools

## Layout
* Unit tests: `<file>_test.go` next to the code, same package (`package order`) for internals, `package order_test` when the test should only see the public API.
* Integration tests: `<feature>_integration_test.go` with `//go:build integration` on the first line, so `go test ./...` stays fast.
* Fakes and builders other packages import: `internal/<feature>/<feature>test/`, like `net/http/httptest`.
* Golden files: `testdata/<test name>.golden` next to the test. The `go` tool ignores `testdata`.
* Fuzz corpus: `testdata/fuzz/<FuzzName>/`. Commit the files a failing fuzz run writes there, they become regression tests.
* `e2e/`, `contract/`, `stress/` and `chaos/` at the root of the module.
* Test names are `Test` plus the rule in camel case, subtests in a table get a sentence: `"one cent below the threshold pays shipping"`.

## Test types
| Type | Tool | Lives in | Command |
|---|---|---|---|
| unit | `testing` table tests | `*_test.go` next to the code | `go test -race -count=1 ./...` |
| integration | `testing` with testcontainers-go | `*_integration_test.go` with the `integration` build tag | `go test -race -count=1 -tags integration ./...` |
| e2e | Playwright 1.x (shared) against the running binary | `e2e/` | `bunx playwright test e2e` |
| contract | Schemathesis 4.x in podman against `openapi.yml`, Pact only when other teams consume the API | `contract/` | `./test-contract.sh` |
| property-based | rapid 1.3.x | `*_test.go` next to the code | `go test -rapid.checks=1000 ./internal/order` |
| snapshot | golden files | `testdata/*.golden` | `go test ./...`, rewrite with `go test ./internal/report -update` |
| css | not run by Go. Playwright `toHaveScreenshot` from the frontend stack | `e2e/visual/` | `bunx playwright test e2e/visual` |
| fuzz | go native fuzzing | `Fuzz*` in `*_test.go`, corpus in `testdata/fuzz/` | `go test -run='^$' -fuzz='^FuzzParseOrder$' -fuzztime=60s ./internal/order` |
| stress | k6 1.x (shared) | `stress/` | `k6 run stress/orders.ts` |
| chaos | Toxiproxy 2.x locally, Chaos Mesh 2.x on Kubernetes (shared) | `chaos/` | `./test-chaos.sh` |
| mutation | gremlins 0.8.x | `.gremlins.yaml` | `go run github.com/go-gremlins/gremlins/cmd/gremlins@v0.8.0 unleash ./internal/...` |

* `-fuzz` runs one fuzz target in one package per call. Without `-fuzz`, `go test` runs every seed and every corpus file as a normal test.
* `go test` prints `no test files` and exits 0 for a package with no tests. The test scripts count what ran: `go test -json ./... > target/unit.json`, then `jq -s '[.[] | select(.Test != null and .Action == "pass")] | length' target/unit.json` must be over 0.
* gremlins 0.8.0 needs Go 1.27 to build. `go run` downloads that toolchain for gremlins only, the module stays on 1.26. Do not add it as a `tool` in `go.mod`, that raises the module's Go version.

The mutation gate goes in the config file. Reports say `--threshold-efficacy` on the command line was ignored in older releases, and the config file works. Gremlins exits with code 10 under the gate:
```yaml
unleash:
  threshold:
    efficacy: 80
```

## Coverage
* Lines: `go test -coverprofile`. Go counts statements, the script reports them as lines.
* Branches: gobco 1.3.x with `-branch`. It prints `Branch coverage: covered/total` per package directory. The script sums them.
* Leave out `cmd/` (bootstrap) and generated files (`*.pb.go`, `*_gen.go`) by filtering the profile. With `-coverpkg=./...` a block can show up once per test binary, so the script counts each block once.

test-coverage.sh:
```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
mkdir -p target
go test -race -count=1 -covermode=atomic -coverpkg=./... -coverprofile=target/cover.out ./...
read -r lc lt < <(grep -v -E '^mode:|/cmd/|\.pb\.go:|_gen\.go:' target/cover.out \
  | awk '{ s[$1] = $2; if ($3 > 0) hit[$1] = 1 } END { for (b in s) { t += s[b]; if (hit[b]) c += s[b] } print c + 0, t + 0 }')
bc=0
bt=0
for dir in $(go list -f '{{.Dir}}' ./internal/...); do
  line="$(go run github.com/rillig/gobco@v1.3.4 -branch "$dir" | grep '^Branch coverage:' || true)"
  [ -n "$line" ] || continue
  pair="${line#Branch coverage: }"
  bc=$((bc + ${pair%/*}))
  bt=$((bt + ${pair#*/}))
done
lp="$(awk -v c="$lc" -v t="$lt" 'BEGIN { printf "%.1f", t ? 100 * c / t : 0 }')"
bp="$(awk -v c="$bc" -v t="$bt" 'BEGIN { printf "%.1f", t ? 100 * c / t : 0 }')"
echo "lines: $lc of $lt statements covered, $lp%"
echo "branches: $bc of $bt covered, $bp%"
awk -v p="$lp" 'BEGIN { exit !(p >= 80) }' || { echo "ERROR: line coverage $lp% is under 80%" >&2; exit 1; }
awk -v p="$bp" 'BEGIN { exit !(p >= 70) }' || { echo "ERROR: branch coverage $bp% is under 70%" >&2; exit 1; }
```

## Cyclomatic complexity
* Tool: arborist-cli 0.2.x, binary `arborist`. Install with `cargo install arborist-cli --locked`.
* Never use `--threshold`: it gates cognitive complexity. Read `cyclomatic` from the JSON.
* Scan the module with `--gitignore`. `_test.go` files are in: a table test with branches in its loop body counts too.

test-complexity.sh:
```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
mkdir -p target
arborist . --gitignore --format json > target/complexity.json
echo "top 10 functions by cyclomatic complexity:"
jq -r '[.[] | .path as $p | .functions[] | {c: .cyclomatic, at: "\($p):\(.start_line) \(.name)"}]
  | sort_by(-.c) | .[:10][] | "\(.c) \(.at)"' target/complexity.json
jq -r '.[] | .path as $p | .functions[] | select(.cyclomatic > 15) | "\($p):\(.start_line) \(.name) \(.cyclomatic)"' \
  target/complexity.json > target/over.txt
[ ! -s target/over.txt ] || { cat target/over.txt; echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }
echo "complexity gate passed: no function over 15"
```

## Idiomatic tests in go
* Table tests: a slice of structs with `name`, input and `want`, one `t.Run(tt.name, ...)` per row. The row name is the rule.
* No assert library. `if got != want { t.Errorf("Fee(%v) = %d, want %d", in, got, want) }`. Use `t.Fatalf` when the next line cannot run. Compare slices with `slices.Equal`, structs with `==` or `reflect.DeepEqual`.
* Errors: `errors.Is(err, ErrNotFound)` for sentinels, `errors.As(err, &target)` for typed errors. Never compare `err.Error()` strings.
* Small interfaces defined by the consumer, faked by a hand written struct. No gomock, no mockery.
* Time: inject `func() time.Time` or a `Clock`. For code with timers and goroutines, wrap the test in `synctest.Test` from `testing/synctest`: time is fake inside the bubble and `synctest.Wait()` waits until every goroutine is blocked.
* `t.Context()` for a context that is cancelled when the test ends, `t.Cleanup` to stop containers and servers, `t.TempDir()` for files.
* `t.Helper()` in every helper that calls `t.Fatal`, such as `insertInvoices` and `writeGolden`, so the failure points at the test line. Call `t.Fatal` only from the test goroutine.
* `t.Parallel()` in tests that own their data. Every run uses `-race`.
* Golden files: a package level `var update = flag.Bool("update", false, "rewrite golden files")`. Review the diff of every rewritten file before commit.
* `-count=1` in scripts so cached results never count as a run.

## Do not test in go
* `strings`, `strconv`, `sort`, `slices`, `maps`, `time.Parse` layouts and `encoding/json` on plain structs. Test your function that uses them, with your edge inputs.
* `net/http` `ServeMux` routing (`"GET /orders/{id}"` matching, 405 on a wrong method). Test your handler with `httptest` and assert the status and body your code writes.
* `database/sql` and the driver: that `Open` works, that `Scan` fills a struct. Test your query against real Postgres.
* `context` cancellation, goroutine scheduling, `sync.WaitGroup` and channels. Test that your worker returns `context.Canceled` and the result it produces.
* `log/slog` output format, struct tags, zero values, constructors that only assign fields, `String()` on an enum with no logic.

## Bad vs Good

### 1. Name the rule in the table row
Bad
```go
func TestFee(t *testing.T) {
	if Fee(9999) != 990 {
		t.Fail()
	}
}
```
Good
```go
func TestShippingFeeIsFreeFromOneHundredDollarsSoTheBannerPromiseHolds(t *testing.T) {
	tests := []struct {
		name  string
		total Cents
		want  Cents
	}{
		{"one cent below the threshold pays shipping", 9999, 990},
		{"exactly the threshold ships free", 10000, 0},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := Fee(tt.total); got != tt.want {
				t.Errorf("Fee(%d) = %d, want %d", tt.total, got, tt.want)
			}
		})
	}
}
```

### 2. Hand written fake for a port you own
Bad
```go
func TestPlace(t *testing.T) {
	ctrl := gomock.NewController(t)
	repo := mocks.NewMockOrderRepository(ctrl)
	repo.EXPECT().Save(gomock.Any(), gomock.Any()).Return(nil).Times(1)
	NewService(repo).Place(t.Context(), anOrder())
}
```
Good
```go
type memOrders struct {
	saved []Order
}

func (m *memOrders) Save(_ context.Context, o Order) error {
	m.saved = append(m.saved, o)
	return nil
}

func TestPlacedOrderIsStoredAsPendingSoTheWarehouseCanPickIt(t *testing.T) {
	orders := &memOrders{}

	if err := NewService(orders).Place(t.Context(), anOrder()); err != nil {
		t.Fatalf("Place: %v", err)
	}

	if len(orders.saved) != 1 || orders.saved[0].Status != Pending {
		t.Fatalf("saved = %+v, want one pending order", orders.saved)
	}
}
```

### 3. Real Postgres in a container
Bad
```go
func TestOverdue(t *testing.T) {
	db, _ := sql.Open("pgx", "postgres://app:app@localhost:5432/app")
	if got, _ := NewStore(db).Overdue(context.Background(), day(2026, 2, 1)); len(got) == 0 {
		t.Fatal("empty")
	}
}
```
Good
```go
//go:build integration

func TestOverdueSkipsPaidInvoicesSoPaidCustomersGetNoReminder(t *testing.T) {
	ctx := t.Context()
	ctr, err := postgres.Run(ctx, "postgres:18", postgres.WithDatabase("shop"), postgres.BasicWaitStrategies())
	testcontainers.CleanupContainer(t, ctr)
	if err != nil {
		t.Fatalf("start postgres: %v", err)
	}
	store := newMigratedStore(t, ctr.MustConnectionString(ctx, "sslmode=disable"))
	insertInvoices(t, store, anInvoice("paid", day(2026, 1, 1), true), anInvoice("late", day(2026, 1, 1), false))

	got, err := store.Overdue(ctx, day(2026, 2, 1))

	if err != nil || len(got) != 1 || got[0].ID != "late" {
		t.Fatalf("Overdue = %v, %v, want only invoice late", got, err)
	}
}
```

### 4. Inject the clock
Bad
```go
func TestTrial(t *testing.T) {
	acc := StartTrial()
	if !acc.TrialActive() {
		t.Fatal("trial not active")
	}
}
```
Good
```go
func TestTrialEndsAfterFourteenDaysSoFreeUsersStartPaying(t *testing.T) {
	started := time.Date(2026, 3, 1, 9, 0, 0, 0, time.UTC)
	acc := StartTrial(started)

	if acc.TrialActive(started.AddDate(0, 0, 14)) {
		t.Fatal("trial still active on day 14, want ended")
	}
}
```

### 5. Assert the exact error
Bad
```go
func TestFind(t *testing.T) {
	_, err := svc.Find(t.Context(), "nope")
	if err == nil {
		t.Fatal("want error")
	}
}
```
Good
```go
func TestMissingOrderIsNotFoundSoTheAPIAnswers404Not500(t *testing.T) {
	_, err := NewService(&memOrders{}).Find(t.Context(), "nope")

	if !errors.Is(err, ErrNotFound) {
		t.Fatalf("Find error = %v, want ErrNotFound", err)
	}
}
```

### 6. Property-based invariant with rapid
Bad
```go
func TestSplit(t *testing.T) {
	if got := SplitBill(100, 3); !slices.Equal(got, []Cents{34, 33, 33}) {
		t.Fatalf("got %v", got)
	}
}
```
Good
```go
func TestSplitBillNeverLosesACentSoTheSharesAlwaysAddUp(t *testing.T) {
	rapid.Check(t, func(t *rapid.T) {
		total := Cents(rapid.Int64Range(0, 10_000_000).Draw(t, "total"))
		people := rapid.IntRange(1, 50).Draw(t, "people")

		shares := SplitBill(total, people)

		if len(shares) != people || sum(shares) != total {
			t.Fatalf("SplitBill(%d, %d) = %v, want %d shares adding up to %d", total, people, shares, people, total)
		}
	})
}
```

### 7. Golden file for a big output
Bad
```go
func TestReport(t *testing.T) {
	out := MonthlyReport(marchSales())
	if !strings.Contains(out, "total") {
		t.Fatal("no total")
	}
}
```
Good
```go
var update = flag.Bool("update", false, "rewrite golden files")

func TestMonthlyReportKeepsItsCSVLayoutSoTheFinanceImportDoesNotBreak(t *testing.T) {
	got := []byte(MonthlyReport(marchSales()))
	golden := filepath.Join("testdata", t.Name()+".golden")
	if *update {
		writeGolden(t, golden, got)
	}

	want, err := os.ReadFile(golden)

	if err != nil || !bytes.Equal(got, want) {
		t.Fatalf("report differs from %s (run with -update to rewrite):\n%s", golden, got)
	}
}
```

### 8. Fuzz target with a round trip
Bad
```go
func FuzzParseOrder(f *testing.F) {
	f.Fuzz(func(t *testing.T, data []byte) {
		ParseOrder(data)
	})
}
```
Good
```go
func FuzzParseOrderRoundTripsSoNoOrderIsChangedOnTheWire(f *testing.F) {
	f.Add([]byte(`{"sku":"pen","qty":2}`))
	f.Fuzz(func(t *testing.T, data []byte) {
		order, err := ParseOrder(data)
		if err != nil {
			return
		}
		again, err := ParseOrder(EncodeOrder(order))
		if err != nil || again != order {
			t.Fatalf("round trip of %q gave %+v, %v, want %+v", data, again, err, order)
		}
	})
}
```
The bad target only finds panics. The good one has a seed and checks that what parses also survives encoding.

### 9. Do not test the router, test your handler
Bad
```go
func TestRoute(t *testing.T) {
	rec := httptest.NewRecorder()
	NewRouter(nil).ServeHTTP(rec, httptest.NewRequest(http.MethodPost, "/orders/1", nil))
	if rec.Code != http.StatusMethodNotAllowed {
		t.Fatal("want 405")
	}
}
```
Good
```go
func TestGettingAnUnknownOrderAnswers404SoClientsDoNotRetry(t *testing.T) {
	srv := httptest.NewServer(NewRouter(NewService(&memOrders{})))
	t.Cleanup(srv.Close)

	resp, err := srv.Client().Get(srv.URL + "/orders/nope")

	if err != nil || resp.StatusCode != http.StatusNotFound {
		t.Fatalf("GET /orders/nope = %v, %v, want 404", resp, err)
	}
}
```

### 10. Do not test the standard library
Bad
```go
func TestSplitString(t *testing.T) {
	if got := strings.Split("a,b", ","); len(got) != 2 {
		t.Fatal("bad split")
	}
}
```
Good
```go
func TestSkuListIgnoresBlanksAndSpacesSoAPastedListImportsCleanly(t *testing.T) {
	got := ParseSkuList(" pen , ,ink,")

	if !slices.Equal(got, []string{"pen", "ink"}) {
		t.Fatalf("ParseSkuList = %q, want [pen ink]", got)
	}
}
```

### 11. Fake time with synctest instead of sleep
Bad
```go
func TestRetry(t *testing.T) {
	gw := &flakyGateway{failures: 2}
	go ChargeWithRetry(context.Background(), gw, aPayment())
	time.Sleep(5 * time.Second)
	if gw.calls != 3 {
		t.Fatalf("calls = %d", gw.calls)
	}
}
```
Good
```go
func TestChargeRetriesTwiceWithBackoffSoAShortGatewayBlipDoesNotLoseTheSale(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		gw := &flakyGateway{failures: 2}

		receipt, err := ChargeWithRetry(t.Context(), gw, aPayment())

		if err != nil || receipt.Attempts != 3 {
			t.Fatalf("ChargeWithRetry = %+v, %v, want 3 attempts", receipt, err)
		}
	})
}
```
Inside the `synctest` bubble the backoff `time.Sleep` uses a fake clock, so the test runs in microseconds and has no data race.

### 12. Test data builder with options
Bad
```go
order := Order{
	ID: "o-1", CustomerID: "c-1", Items: []Item{{SKU: "a", Qty: 1, Price: 1000}},
	Country: "US", Status: New, CreatedAt: time.Date(2026, 1, 1, 0, 0, 0, 0, time.UTC),
}
```
Good
```go
func anOrder(opts ...func(*Order)) Order {
	o := Order{
		ID: "o-1", CustomerID: "c-1", Items: []Item{{SKU: "a", Qty: 1, Price: 1000}},
		Country: "US", Status: New, CreatedAt: time.Date(2026, 1, 1, 0, 0, 0, 0, time.UTC),
	}
	for _, opt := range opts {
		opt(&o)
	}
	return o
}

func shippedTo(country string) func(*Order) {
	return func(o *Order) { o.Country = country }
}

func TestBrazilianOrdersPaySixtyPercentImportTaxSoCustomsReleasesTheParcel(t *testing.T) {
	if got := ImportTax(anOrder(shippedTo("BR"))); got != 600 {
		t.Fatalf("ImportTax = %d, want 600", got)
	}
}
```
