export const button = (page, name) => page.getByRole("button", { name, exact: true });
export const expenses = (page) => page.getByRole("list", { name: "Expenses" }).getByRole("listitem");
export const total = (page) => page.getByLabel("Total");

export async function addExpense({ page, expect }, name, amount) {
  const before = await expenses(page).count();
  await page.getByLabel("What").fill(name);
  await page.getByLabel("Amount").fill(amount);
  await button(page, "Add").click();
  await expect(expenses(page)).toHaveCount(before + 1);
}
