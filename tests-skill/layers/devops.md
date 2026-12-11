# devops layer

Load this file with the stack file when the code under test is infrastructure as code (OpenTofu or Terraform modules), a `Containerfile`, a `podman-compose.yml`, Kubernetes manifests or a Helm chart, a CI pipeline, a bash script, a deploy, a smoke test or a chaos experiment on Kubernetes. Most devops code is not in the stack language, so the tools below are shared by every stack.

## What to test
* Bash scripts: every branch of every `if` and `case`, the exit code, the message on `stderr`, and what the script leaves behind on disk.
* OpenTofu and Terraform modules: the plan a module produces for each set of inputs, variable validation, preconditions and postconditions.
* Policy: every rule your team wrote (no public bucket, no `latest` tag, resource limits on every container), with one input that passes and one that fails.
* Containerfiles: lint, the image builds, it runs as a non root user and the health check answers.
* Kubernetes manifests and Helm charts: the rendered YAML is valid for the target Kubernetes version, policy holds, and the rendered output for each values file does not change without review.
* CI pipelines: every test script runs, a failing step fails the pipeline, and no step hides an exit code.
* Deploys: a smoke test after each deploy checks the version and the health of the running service.
* Resilience: what the service does when Postgres is slow, a pod dies or the network drops packets.

## Test types for devops
| Type | Level | What to test |
|---|---|---|
| unit | yes | bats-core tests for bash functions and scripts. `tofu test` with `command = plan` and `mock_provider` for module logic. `conftest verify` for policy rules |
| integration | yes | the image builds and starts in podman, `podman-compose` brings the stack up and the health checks pass, `tofu test` with `command = apply` against a throwaway local or sandbox account |
| e2e | yes | a deploy to a staging namespace followed by the smoke test and the Playwright 1.x suite of the app |
| contract | no | the API contract belongs to the backend. Do not write contract tests for infrastructure |
| property-based | rare | only for a script or a generator with real logic, such as a version bump or a CIDR splitter, in the stack language |
| snapshot | yes | `helm template` and `tofu plan` output compared to a reviewed golden file per environment |
| css | no | nothing to render |
| fuzz | rare | only for a parser you wrote for a config format, in the stack language |
| stress | yes | k6 1.x against staging to prove autoscaling, connection pool sizes and limits hold at the target load |
| chaos | core | Toxiproxy 2.x in podman locally, Chaos Mesh 2.x on Kubernetes. Every experiment has a hypothesis, a k6 or smoke check that measures it and a duration |
| mutation | rare | only for scripts with real logic, by breaking a branch by hand and watching the bats test go red |

## Coverage in devops
* Bash: bats tests run under kcov for line coverage, and the gate is 80%. kcov gives no branch coverage for bash, so every `if` and `case` arm has a named bats test.
* Infrastructure has no line coverage. Every module has a `tofu test` file, every variable validation has an `expect_failures` run, and every policy rule has a passing and a failing input in `conftest verify`.
* `test-coverage.sh` for bash runs kcov over bats and reads `coverage.json`:
```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
rm -rf coverage
kcov --include-path=scripts coverage bats tests
read -r percent covered total < <(jq -r '"\(.percent_covered) \(.covered_lines) \(.total_lines)"' coverage/bats/coverage.json)
echo "bash line coverage: $percent% ($covered/$total)"
[ "$total" -gt 0 ] || { echo "ERROR: kcov measured 0 lines" >&2; exit 1; }
awk -v p="$percent" 'BEGIN { exit !(p >= 80) }' || { echo "ERROR: bash line coverage under 80" >&2; exit 1; }
echo "bash branch coverage: not measured, every if and case arm needs a bats test"
```

## Cyclomatic complexity in devops
* No cyclomatic tool reads bash or HCL. shellcheck and tflint run on every build instead.
* Bash functions stay under 40 lines with at most 2 levels of nesting. A script that needs more becomes a small program in the stack language with its own unit tests.
* A `case` with many arms is fine when each arm is one line. Long arms move into named functions.
* HCL: one module answers one concern. A `dynamic` block inside a `for_each` inside a conditional is a sign to split the module.

## Tools
* shellcheck 0.x: lint for every `.sh` file, `shellcheck --severity=style scripts/*.sh`.
* bats-core 1.x: unit tests for bash, in `tests/*.bats`, run with `bats tests`.
* kcov: line coverage for bash under bats.
* OpenTofu (`tofu test`) or Terraform (`terraform test`): `.tftest.hcl` files in `tests/` next to the module. `mock_provider` needs OpenTofu 1.8 or Terraform 1.7 and later.
* conftest (OPA): policies in `policy/`, tests in `policy/*_test.rego`, run with `conftest verify --policy policy` and `conftest test` on the rendered files.
* kubeconform: `kubeconform -strict -summary -kubernetes-version 1.34.0` on rendered manifests. Add CRD schemas with `-schema-location` instead of `-ignore-missing-schemas`.
* hadolint: lint for every `Containerfile`, `hadolint Containerfile`.
* Helm: `helm lint` and `helm template` per values file.
* k6 1.x for stress, Toxiproxy 2.x and Chaos Mesh 2.x for chaos, Playwright 1.x for e2e after a deploy.

## Do
* Give every script `set -euo pipefail` and test its failure paths, not only the happy path.
* Run bats tests in `BATS_TEST_TMPDIR` so each test owns its files.
* Put the logic of a script in functions and `source` the script in bats, guarded by `[[ "${BASH_SOURCE[0]}" == "${0}" ]] && main "$@"`.
* Test modules with `command = plan` and `mock_provider` first. Apply only in a throwaway account and destroy at the end.
* Render Helm and Kustomize output, then run kubeconform and conftest on the rendered YAML, not on the templates.
* Wait for health with a loop and a deadline: `pg_isready`, `curl -fsS /health`, `kubectl rollout status --timeout=120s`.
* Pin every image by version or digest in tests, the same as in production.
* Scope every chaos experiment to one namespace and one label selector, with a `duration` and a rollback.
* Run the smoke test after every deploy, and roll back when it fails.

## Don't
* Don't test that OpenTofu creates a resource, that Kubernetes restarts a pod or that podman starts a container. Test your module inputs, your probes and your scripts.
* Don't apply a module against a shared or production account from a test.
* Don't `sleep 30` and hope the service is up.
* Don't add `|| true` or `continue-on-error: true` to a test step to get a green pipeline.
* Don't use `-ignore-missing-schemas` on every run: it skips the resources it cannot read and reports them as fine.
* Don't run Chaos Mesh with `mode: all` across namespaces, or without a `duration`.
* Don't snapshot the whole cluster state. Snapshot the rendered output of one chart per values file.
* Don't call a real third party API from a smoke test. Check your own health endpoint and version.

## Bad vs Good

### 1. bats test that says the rule
Bad
```bash
@test "test1" {
  run ./scripts/prune-backups.sh /var/backups 7
  [ "$status" -eq 0 ]
}
```
Good
```bash
setup() {
  backup_dir="$BATS_TEST_TMPDIR/backups"
  mkdir -p "$backup_dir"
}

@test "prune keeps the newest 7 archives so the disk never fills up" {
  touch "$backup_dir"/db-2026-01-0{1..9}.tar.gz

  run ./scripts/prune-backups.sh "$backup_dir" 7

  [ "$status" -eq 0 ]
  archives=("$backup_dir"/*.tar.gz)
  [ "${#archives[@]}" -eq 7 ]
  [ ! -e "$backup_dir/db-2026-01-01.tar.gz" ]
}

@test "prune refuses a keep count of 0 so a typo cannot delete every backup" {
  run ./scripts/prune-backups.sh "$backup_dir" 0

  [ "$status" -eq 2 ]
  [ "$output" = "ERROR: keep must be at least 1" ]
}
```

### 2. tofu test on the plan, with a mock provider
Bad
```hcl
run "bucket" {
  command = apply
}
```
Good
```hcl
mock_provider "aws" {}

variables {
  environment = "prod"
}

run "prod_bucket_keeps_versions_so_deleted_files_can_be_restored" {
  command = plan

  assert {
    condition     = aws_s3_bucket_versioning.assets.versioning_configuration[0].status == "Enabled"
    error_message = "prod bucket must keep versions"
  }
}

run "unknown_environment_is_rejected_so_a_typo_never_creates_a_new_stack" {
  command = plan

  variables {
    environment = "prdo"
  }

  expect_failures = [var.environment]
}
```

### 3. Validate the rendered manifests
Bad
```bash
helm lint charts/orders
```
Good
```bash
#!/usr/bin/env bash
set -euo pipefail
mkdir -p build
for env in staging prod; do
  helm template orders charts/orders -f "charts/orders/values-$env.yaml" > "build/orders-$env.yaml"
  kubeconform -strict -summary -kubernetes-version 1.34.0 "build/orders-$env.yaml"
  conftest test --policy policy "build/orders-$env.yaml"
done
```

### 4. Golden file for the rendered chart
Bad
```bash
helm template orders charts/orders > /dev/null
```
Good
```bash
#!/usr/bin/env bash
set -euo pipefail
for env in staging prod; do
  got="$(helm template orders charts/orders -f "charts/orders/values-$env.yaml")"
  golden="tests/golden/orders-$env.yaml"
  if [ "${UPDATE_GOLDEN:-0}" = "1" ]; then
    printf '%s\n' "$got" > "$golden"
  else
    diff -u "$golden" <(printf '%s\n' "$got") || { echo "ERROR: $golden changed, review and run UPDATE_GOLDEN=1" >&2; exit 1; }
  fi
done
```

### 5. Wait for health, not a fixed time
Bad
```bash
podman-compose up -d
sleep 30
curl http://localhost:8080/health
```
Good
```bash
#!/usr/bin/env bash
set -euo pipefail
podman-compose up -d
trap 'podman-compose down -v' EXIT
deadline=$((SECONDS + 120))
until curl -fsS http://localhost:8080/health >/dev/null 2>&1; do
  [ "$SECONDS" -lt "$deadline" ] || { podman-compose logs; echo "ERROR: not healthy in 120s" >&2; exit 1; }
  sleep 2
done
./test-e2e.sh
```

### 6. Smoke test after a deploy checks the version
Bad
```bash
kubectl apply -f build/orders-prod.yaml
curl -s https://shop.acme.io/health
```
Good
```bash
#!/usr/bin/env bash
set -euo pipefail
want="${EXPECTED_VERSION:?set EXPECTED_VERSION}"
kubectl -n shop rollout status deployment/orders --timeout=180s
got="$(curl -fsS https://shop.acme.io/health | jq -r .version)"
[ "$got" = "$want" ] || { echo "ERROR: serving $got, want $want" >&2; kubectl -n shop rollout undo deployment/orders; exit 1; }
echo "smoke test passed: orders $got is healthy"
```

### 7. Chaos with a scope, a duration and a check
Bad
```yaml
apiVersion: chaos-mesh.org/v1alpha1
kind: PodChaos
metadata:
  name: kill-everything
spec:
  action: pod-kill
  mode: all
  selector:
    namespaces: [shop, payments, platform]
```
Good
```yaml
apiVersion: chaos-mesh.org/v1alpha1
kind: NetworkChaos
metadata:
  name: orders-db-latency
  namespace: staging
spec:
  action: delay
  mode: all
  selector:
    namespaces: [staging]
    labelSelectors:
      app: orders-db
  delay:
    latency: 500ms
    jitter: 50ms
  duration: 5m
```
```bash
kubectl apply -f chaos/orders-db-latency.yaml
trap 'kubectl delete -f chaos/orders-db-latency.yaml' EXIT
k6 run -e BASE_URL=https://staging.shop.acme.io stress/checkout.js
```
The k6 script holds the hypothesis as thresholds: `http_req_failed` under 1% and `p(95)` under 800ms while Postgres is 500ms slower. Locally, Toxiproxy does the same with `toxiproxy-cli toxic add -t latency -a latency=500 postgres`.

### 8. A failing test fails the pipeline
Bad
```yaml
steps:
  - run: ./test-unit.sh || true
  - run: ./test-integration.sh
    continue-on-error: true
```
Good
```yaml
steps:
  - run: shellcheck scripts/*.sh
  - run: ./test-unit.sh
  - run: ./test-integration.sh
  - run: ./test-coverage.sh
  - run: ./test-complexity.sh
```
