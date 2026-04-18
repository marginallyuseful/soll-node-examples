import { expect, test } from "@jest/globals";
import { isPositive, isEven } from "@soll-node-examples/app";

test("isPositive returns true for positive numbers", () => {
  expect(isPositive(1)).toBe(true);
  expect(isPositive(0)).toBe(false);
  expect(isPositive(-1)).toBe(false);
});

test("isEven returns true for even numbers", () => {
  expect(isEven(2)).toBe(true);
  expect(isEven(3)).toBe(false);
  expect(isEven(0)).toBe(true);
});
