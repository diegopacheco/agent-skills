import { existsSync, readFileSync, writeFileSync } from "node:fs";

const FILE = "expenses.json";

const expenses = existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : [];

const save = () => writeFileSync(FILE, JSON.stringify(expenses));

export const list = () => expenses;

export function add(name, amount) {
  const id = 1 + Math.max(0, ...expenses.map((expense) => expense.id));
  expenses.push({ id, name, amount });
  save();
}

export function remove(id) {
  const chosen = expenses.find((expense) => expense.id === id);
  const kept = expenses.filter((expense) => expense.name !== chosen?.name);
  expenses.splice(0, expenses.length, ...kept);
  save();
}
