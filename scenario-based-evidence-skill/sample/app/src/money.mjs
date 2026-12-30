export function parseAmount(text) {
  return parseFloat(text);
}

export function totalOf(expenses) {
  return expenses.reduce((total, { amount }) => total + amount, 0);
}

export function show(amount) {
  return `$${amount}`;
}
