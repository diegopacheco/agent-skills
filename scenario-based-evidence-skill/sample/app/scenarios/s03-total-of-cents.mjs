import { addExpense, total } from "./actions.mjs";

export default {
  title: "The total of cents is an exact amount",
  steps: "Add one expense of `0.10` and one of `0.20`. The total must be **$0.30**.",
  run: async (tools) => {
    await addExpense(tools, "Stamp", "0.10");
    await addExpense(tools, "Postcard", "0.20");
  },
  check: async ({ page, expect }) => {
    await expect(total(page)).toHaveText("$0.30");
  },
};
