export default [
  {
    scenario: "S02",
    kind: "Data loss",
    summary: "Removing one coffee removes every coffee of the trip.",
    failure: "Received: 0",
    changes: ["Remove by `id`. Before, every expense with the same name was removed."],
    fix: "fix-s02",
  },
  {
    scenario: "S03",
    kind: "Wrong result",
    summary: "The total of `0.10` and `0.20` is shown as `$0.30000000000000004`.",
    failure: "$0.30000000000000004",
    changes: ["Show every amount with two decimals."],
    fix: "fix-s03",
  },
  {
    scenario: "S04",
    kind: "Security",
    summary: "An expense name with HTML in it becomes part of the page, so it can run a script.",
    failure: "Received: \"Dinner\"",
    changes: ["Escape the name before it goes in the page."],
    fix: "fix-s04",
  },
  {
    scenario: "S05",
    kind: "Wrong result",
    summary: "`12,50` is stored as `12`, and nothing tells the person.",
    failure: "$12.00",
  },
];
