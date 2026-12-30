import { addExpense, expenses } from "./actions.mjs";

export default {
  title: "An expense is still there after a reload",
  steps: "Add `Hotel` for `80` and reload the page. The list must have **1 expense**.",
  run: async (tools) => {
    await addExpense(tools, "Hotel", "80");
    await tools.page.reload();
  },
  check: async ({ page, expect }) => {
    await expect(expenses(page)).toHaveCount(1);
  },
};
