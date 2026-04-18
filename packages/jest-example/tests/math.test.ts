import { expect, test } from "@jest/globals";
import { add, multiply } from "@soll-node-examples/app";

test("add returns the sum of two numbers", () => {
  expect(add(2, 3)).toBe(5);
  expect(add(-1, 1)).toBe(0);
});

test("multiply returns the product of two numbers", () => {
  expect(multiply(2, 3)).toBe(6);
  expect(multiply(-2, 3)).toBe(-6);
});
