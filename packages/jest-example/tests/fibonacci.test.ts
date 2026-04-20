import { expect, test } from "@jest/globals";
import {
  fibonacciRecursive,
  fibonacciIterative,
  fibonacciSequence,
  isFibonacci,
} from "@soll-node-examples/app";

test("fibonacciRecursive returns correct values for small n", () => {
  expect(fibonacciRecursive(0)).toBe(0);
  expect(fibonacciRecursive(1)).toBe(1);
  expect(fibonacciRecursive(2)).toBe(1);
  expect(fibonacciRecursive(10)).toBe(55);
  expect(fibonacciRecursive(15)).toBe(610);
});

test("fibonacciIterative returns correct values", () => {
  expect(fibonacciIterative(0)).toBe(0);
  expect(fibonacciIterative(1)).toBe(1);
  expect(fibonacciIterative(10)).toBe(55);
  expect(fibonacciIterative(20)).toBe(6765);
  expect(fibonacciIterative(30)).toBe(832040);
  expect(fibonacciIterative(50)).toBe(12586269025);
});

test("fibonacciRecursive matches fibonacciIterative", () => {
  for (let i = 0; i <= 25; i++) {
    expect(fibonacciRecursive(i)).toBe(fibonacciIterative(i));
  }
});

test("fibonacciRecursive(42) - exponentially slow computation", () => {
  const result = fibonacciRecursive(42);
  expect(result).toBe(267914296);
});

test("fibonacciRecursive(40) repeated three times", () => {
  const r1 = fibonacciRecursive(40);
  const r2 = fibonacciRecursive(40);
  const r3 = fibonacciRecursive(40);
  expect(r1).toBe(102334155);
  expect(r2).toBe(102334155);
  expect(r3).toBe(102334155);
});

test("fibonacciSequence generates correct sequences", () => {
  expect(fibonacciSequence(0)).toEqual([]);
  expect(fibonacciSequence(1)).toEqual([0]);
  expect(fibonacciSequence(2)).toEqual([0, 1]);
  expect(fibonacciSequence(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
});

test("fibonacciSequence generates large sequences", () => {
  const seq = fibonacciSequence(80);
  expect(seq.length).toBe(80);
  expect(seq[0]).toBe(0);
  expect(seq[1]).toBe(1);
  // Verify each element is sum of two preceding
  for (let i = 2; i < seq.length; i++) {
    expect(seq[i]).toBe(seq[i - 1] + seq[i - 2]);
  }
});

test("isFibonacci identifies fibonacci numbers", () => {
  expect(isFibonacci(0)).toBe(true);
  expect(isFibonacci(1)).toBe(true);
  expect(isFibonacci(2)).toBe(true);
  expect(isFibonacci(3)).toBe(true);
  expect(isFibonacci(4)).toBe(false);
  expect(isFibonacci(5)).toBe(true);
  expect(isFibonacci(8)).toBe(true);
  expect(isFibonacci(13)).toBe(true);
  expect(isFibonacci(14)).toBe(false);
  expect(isFibonacci(21)).toBe(true);
  expect(isFibonacci(55)).toBe(true);
  expect(isFibonacci(56)).toBe(false);
});
