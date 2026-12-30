import assert from "node:assert/strict";
import { test } from "node:test";
import { totalOf } from "../src/money.mjs";

test("the total is the sum of every expense", () => {
  assert.equal(totalOf([{ amount: 12 }, { amount: 30.5 }]), 42.5);
});

test("a trip with no expenses costs nothing", () => {
  assert.equal(totalOf([]), 0);
});
