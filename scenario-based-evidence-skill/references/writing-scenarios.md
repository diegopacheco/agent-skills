# Writing scenarios

One file per story in `scenarios/`, named `s01-short-name.mjs`. The number is the id: `S01`.

```js
import { addExpense, button, expenses } from "./actions.mjs";

export default {
  title: "Removing one of two equal expenses keeps the other",
  steps: "Add `Coffee` two times and press `Remove` on the first. The list must have **1 expense**.",
  run: async (tools) => {
    await addExpense(tools, "Coffee", "3");
    await addExpense(tools, "Coffee", "4");
    await button(tools.page, "Remove").first().click();
  },
  check: async ({ page, expect }) => {
    await expect(expenses(page)).toHaveCount(1);
  },
};
```

| Field | Required | What it is |
|---|---|---|
| `title` | yes | The rule that must hold, as a fact |
| `steps` | yes | How to repeat it by hand and what must happen. `code` and **bold** work |
| `run` | yes | Does the steps. Gets `{ page, expect }`. What it returns goes to `check` |
| `check` | yes | Gets `{ page, expect }` and the result of `run`. Only the promise of the title |
| `focus` | no | Selector of the part to show in the picture. Default is the whole screen |
| `viewport` | no | `{ width, height }`. Default 960 by 600. A phone is 390 by 844 |
| `timezoneId` | no | Such as `America/Los_Angeles` |
| `permissions` | no | Such as `["clipboard-read"]` |
| `fullSpeed` | no | `true` when the bug depends on timing. The recording is slowed down without it |

## run and check

The split is what makes the evidence true. An error in `run` means the scenario could not do its steps, which proves
nothing. Only an `expect` that fails in `check` counts as a failure.

* Waiting for the app inside `run` is fine: `await expect(page.getByText("Saved")).toBeVisible()`.
* A plain `throw` in `check` does not count. Use `expect(value).toBe(...)`.
* To check a download, return it from `run` and read it in `check`.

## Rules

* Find things by role and label, as a person does. Class names only when nothing else works.
* The scenario runs on old commits too. Do not depend on a label or attribute that the fix added.
* Never import code of the app. The old commit has another version of it.
* Shared steps go in `scenarios/actions.mjs`. No expected result of a story goes there.
* Wait for a condition, never for a time. The one exception is to prove that nothing more happens.
* No packages. `page` and `expect` are given, so it works in any stack.

## evidence/bugs.mjs

```js
export default [
  {
    scenario: "S02",
    kind: "Data loss",
    summary: "Removing one coffee removes every coffee of the trip.",
    failure: "Received: 0",
    changes: ["Remove by `id`. Before, every expense with the same name was removed."],
    fix: "7d770f8007",
  },
];
```

* `summary`: what the person saw, not the cause in the code.
* `failure`: text that must be in the failure on Base. Copy it from `check`. It stops a failure with another cause
  from counting as proof.
* `changes`: what the fix does, one line each.
* `fix`: commit or tag of the fix. Without it the bug is open and must fail on `HEAD`.
* Order the bugs by how much they hurt.
