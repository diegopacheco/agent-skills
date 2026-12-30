import { show, totalOf } from "./money.mjs";

const STYLE = `
body { margin: 0; background: #f4f7f6; color: #1f2d2b; font: 17px/1.5 system-ui, sans-serif; }
main { max-width: 640px; margin: 0 auto; padding: 32px 20px; }
header { display: flex; align-items: center; gap: 14px; margin-bottom: 20px; }
header img { width: 48px; }
h1 { margin: 0; font-size: 28px; }
form.add { display: flex; gap: 10px; align-items: end; padding: 16px; border: 1px solid #cfdcd9; border-radius: 12px; background: #fff; }
label { flex: 1; font-size: 14px; color: #4b5f5b; }
input { display: block; width: 100%; box-sizing: border-box; margin-top: 4px; padding: 9px; border: 1px solid #b9c9c5; border-radius: 8px; font: inherit; color: #1f2d2b; }
button { padding: 9px 16px; border: 1px solid #0f766e; border-radius: 8px; background: #0f766e; color: #fff; font: inherit; cursor: pointer; }
li button { background: #fff; color: #0f766e; }
ul { margin: 20px 0; padding: 0; list-style: none; }
li { display: flex; align-items: center; gap: 14px; padding: 10px 16px; border-bottom: 1px solid #dde6e4; background: #fff; }
li span { flex: 1; }
.total { display: flex; justify-content: space-between; font-size: 22px; font-weight: 650; }
`;

const row = ({ id, name, amount }) => `<li><span>${name}</span><b>${show(amount)}</b><form method="post" action="/remove/${id}"><button>Remove</button></form></li>`;

export function render(expenses) {
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Trip Money</title><link rel="icon" href="/logo.svg"><style>${STYLE}</style></head>
<body>
<main>
<header><img src="/logo.svg" alt=""><h1>Trip Money</h1></header>
<form class="add" method="post" action="/add">
<label>What<input name="name" required></label>
<label>Amount<input name="amount" required></label>
<button>Add</button>
</form>
<ul aria-label="Expenses">${expenses.map(row).join("")}</ul>
<p class="total"><span>Total</span><output aria-label="Total">${show(totalOf(expenses))}</output></p>
</main>
</body>
</html>`;
}
