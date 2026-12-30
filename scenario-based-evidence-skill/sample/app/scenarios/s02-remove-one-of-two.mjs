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
