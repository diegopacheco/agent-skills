import { addExpense, expenses } from "./actions.mjs";

export default {
  title: "HTML in a name is shown as text",
  steps: "Add an expense named `<i>Dinner</i>`. The list must show the name as it was typed.",
  run: async (tools) => {
    await addExpense(tools, "<i>Dinner</i>", "25");
  },
  check: async ({ page, expect }) => {
    await expect(expenses(page).locator("span")).toHaveText("<i>Dinner</i>");
  },
};
