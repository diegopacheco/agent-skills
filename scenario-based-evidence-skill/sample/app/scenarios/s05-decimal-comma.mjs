import { addExpense, total } from "./actions.mjs";

export default {
  title: "An amount with a decimal comma keeps its cents",
  steps: "Add `Lunch` for `12,50`. The total must be **$12.50**.",
  run: async (tools) => {
    await addExpense(tools, "Lunch", "12,50");
  },
  check: async ({ page, expect }) => {
    await expect(total(page)).toHaveText("$12.50");
  },
};
