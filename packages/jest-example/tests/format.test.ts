import { expect, test } from "@jest/globals";
import { formatSum, formatProduct } from "@soll-node-examples/app";

test("formatSum returns a formatted addition string", () => {
  expect(formatSum(2, 3)).toBe("2 + 3 = 5");
});

test("formatProduct returns a formatted multiplication string", () => {
  expect(formatProduct(2, 3)).toBe("2 * 3 = 6");
});
