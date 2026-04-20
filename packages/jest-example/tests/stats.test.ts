import { expect, test } from "@jest/globals";
import {
  mean,
  median,
  standardDeviation,
  variance,
  percentile,
  correlation,
} from "@soll-node-examples/app";

test("mean calculates average correctly", () => {
  expect(mean([1, 2, 3, 4, 5])).toBe(3);
  expect(mean([10])).toBe(10);
  expect(mean([])).toBe(0);
  expect(mean([1, 1, 1, 1])).toBe(1);
});

test("median finds middle value correctly", () => {
  expect(median([1, 2, 3, 4, 5])).toBe(3);
  expect(median([1, 2, 3, 4])).toBe(2.5);
  expect(median([5, 1, 3])).toBe(3);
  expect(median([])).toBe(0);
});

test("variance and standardDeviation are correct", () => {
  const data = [2, 4, 4, 4, 5, 5, 7, 9];
  const v = variance(data);
  expect(v).toBeCloseTo(4, 1);
  const sd = standardDeviation(data);
  expect(sd).toBeCloseTo(2, 1);
});

test("percentile computes correctly", () => {
  const data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  expect(percentile(data, 0)).toBe(1);
  expect(percentile(data, 100)).toBe(10);
  expect(percentile(data, 50)).toBeCloseTo(5.5, 5);
  expect(percentile(data, 25)).toBeCloseTo(3.25, 5);
});

test("correlation between identical arrays is 1", () => {
  const data = [1, 2, 3, 4, 5];
  expect(correlation(data, data)).toBeCloseTo(1, 10);
});

test("correlation between opposite arrays is -1", () => {
  const a = [1, 2, 3, 4, 5];
  const b = [5, 4, 3, 2, 1];
  expect(correlation(a, b)).toBeCloseTo(-1, 10);
});

test("mean and median on very large arrays (500000 elements) multiple times", () => {
  const largeArr: number[] = [];
  for (let i = 0; i < 500000; i++) {
    largeArr.push(i);
  }
  for (let round = 0; round < 50; round++) {
    const m = mean(largeArr);
    expect(m).toBeCloseTo(249999.5, 1);
    const med = median(largeArr);
    expect(med).toBeCloseTo(249999.5, 1);
  }
});

test("variance and standardDeviation on large arrays repeatedly", () => {
  const largeArr: number[] = [];
  for (let i = 0; i < 500000; i++) {
    largeArr.push(i % 100);
  }
  for (let round = 0; round < 30; round++) {
    const v = variance(largeArr);
    expect(v).toBeGreaterThan(0);
    const sd = standardDeviation(largeArr);
    expect(sd).toBeGreaterThan(0);
    expect(sd).toBeCloseTo(Math.sqrt(v), 5);
  }
});

test("percentile on large arrays", () => {
  const largeArr: number[] = [];
  for (let i = 0; i < 500000; i++) {
    largeArr.push(i);
  }
  for (let round = 0; round < 40; round++) {
    const p25 = percentile(largeArr, 25);
    const p50 = percentile(largeArr, 50);
    const p75 = percentile(largeArr, 75);
    expect(p25).toBeLessThan(p50);
    expect(p50).toBeLessThan(p75);
    expect(p50).toBeCloseTo(249999.5, 0);
  }
});

test("correlation on large datasets", () => {
  const n = 500000;
  const a: number[] = [];
  const b: number[] = [];
  for (let i = 0; i < n; i++) {
    a.push(i);
    b.push(i * 2 + 1);
  }
  for (let round = 0; round < 30; round++) {
    const corr = correlation(a, b);
    expect(corr).toBeCloseTo(1, 5);
  }
});
