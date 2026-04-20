import { expect, test } from "@jest/globals";
import {
  unique,
  flatten,
  chunk,
  intersection,
  permutations,
} from "@soll-node-examples/app";

test("unique removes duplicates from arrays", () => {
  expect(unique([1, 2, 2, 3, 3, 3])).toEqual([1, 2, 3]);
  expect(unique([])).toEqual([]);
  expect(unique([1])).toEqual([1]);
  expect(unique(["a", "b", "a"])).toEqual(["a", "b"]);
});

test("unique on a large array with many duplicates", () => {
  const largeArr: number[] = [];
  for (let i = 0; i < 500000; i++) {
    largeArr.push(i % 1000);
  }
  const result = unique(largeArr);
  expect(result.length).toBe(1000);
  // Run it multiple times to burn CPU
  for (let i = 0; i < 30; i++) {
    const r = unique(largeArr);
    expect(r.length).toBe(1000);
  }
});

test("flatten handles nested arrays", () => {
  expect(flatten([1, [2, [3, [4]]]])).toEqual([1, 2, 3, 4]);
  expect(flatten([])).toEqual([]);
  expect(flatten([1, 2, 3])).toEqual([1, 2, 3]);
  expect(flatten([[1], [2], [3]])).toEqual([1, 2, 3]);
});

test("chunk splits arrays into chunks", () => {
  expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  expect(chunk([1, 2, 3, 4], 2)).toEqual([[1, 2], [3, 4]]);
  expect(chunk([1], 3)).toEqual([[1]]);
  expect(chunk([], 5)).toEqual([]);
});

test("intersection finds common elements", () => {
  expect(intersection([1, 2, 3], [2, 3, 4])).toEqual([2, 3]);
  expect(intersection([1, 2], [3, 4])).toEqual([]);
  expect(intersection([], [1, 2])).toEqual([]);
});

test("intersection on large arrays", () => {
  const arrA: number[] = [];
  const arrB: number[] = [];
  for (let i = 0; i < 200000; i++) {
    arrA.push(i);
    arrB.push(i + 100000);
  }
  const result = intersection(arrA, arrB);
  expect(result.length).toBe(100000);
  // Run multiple times
  for (let i = 0; i < 30; i++) {
    const r = intersection(arrA, arrB);
    expect(r.length).toBe(100000);
  }
});

test("permutations of small arrays", () => {
  expect(permutations([1])).toEqual([[1]]);
  expect(permutations([1, 2])).toEqual([[1, 2], [2, 1]]);
  const p3 = permutations([1, 2, 3]);
  expect(p3.length).toBe(6);
});

test("permutations of array length 9 (362880 results)", () => {
  const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const result = permutations(arr);
  expect(result.length).toBe(362880);
  // Verify first and last elements
  expect(result[0]).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  expect(result[result.length - 1]).toEqual([9, 8, 7, 6, 5, 4, 3, 2, 1]);
});

test("permutations of array length 9 computed multiple times", () => {
  for (let round = 0; round < 5; round++) {
    const arr = [10, 20, 30, 40, 50, 60, 70, 80, 90];
    const result = permutations(arr);
    expect(result.length).toBe(362880);
    expect(result[0][0]).toBe(10);
  }
});
