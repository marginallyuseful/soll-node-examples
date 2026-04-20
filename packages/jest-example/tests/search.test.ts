import { expect, test } from "@jest/globals";
import {
  linearSearch,
  binarySearch,
  findAllIndices,
  fuzzyMatch,
} from "@soll-node-examples/app";

test("linearSearch finds elements in arrays", () => {
  expect(linearSearch([1, 2, 3, 4, 5], 3)).toBe(2);
  expect(linearSearch([1, 2, 3, 4, 5], 6)).toBe(-1);
  expect(linearSearch([], 1)).toBe(-1);
  expect(linearSearch([10], 10)).toBe(0);
});

test("binarySearch finds elements in sorted arrays", () => {
  expect(binarySearch([1, 2, 3, 4, 5], 3)).toBe(2);
  expect(binarySearch([1, 2, 3, 4, 5], 6)).toBe(-1);
  expect(binarySearch([1, 2, 3, 4, 5], 1)).toBe(0);
  expect(binarySearch([1, 2, 3, 4, 5], 5)).toBe(4);
});

test("findAllIndices finds all occurrences", () => {
  expect(findAllIndices([1, 2, 3, 2, 1], 2)).toEqual([1, 3]);
  expect(findAllIndices([1, 1, 1], 1)).toEqual([0, 1, 2]);
  expect(findAllIndices([1, 2, 3], 4)).toEqual([]);
});

test("fuzzyMatch finds approximate matches", () => {
  const matches = fuzzyMatch("hello world", "hello");
  expect(matches).toContain(0);
  const matches2 = fuzzyMatch("hello world", "hxllo");
  expect(matches2).toContain(0);
});

test("linearSearch many times on a large array", () => {
  const largeArr: number[] = [];
  for (let i = 0; i < 100000; i++) {
    largeArr.push(i);
  }
  // Search for many targets repeatedly
  for (let round = 0; round < 150; round++) {
    for (let target = 0; target < 100000; target += 500) {
      const idx = linearSearch(largeArr, target);
      expect(idx).toBe(target);
    }
  }
});

test("linearSearch for missing elements on large array", () => {
  const largeArr: number[] = [];
  for (let i = 0; i < 100000; i++) {
    largeArr.push(i * 2); // even numbers only
  }
  // Search for odd numbers (not present) - must scan entire array each time
  for (let round = 0; round < 100; round++) {
    for (let target = 1; target < 2000; target += 2) {
      const idx = linearSearch(largeArr, target);
      expect(idx).toBe(-1);
    }
  }
});

test("fuzzyMatch on very long text", () => {
  const words = "The quick brown fox jumps over the lazy dog. ";
  const longText = words.repeat(5000);
  const results = fuzzyMatch(longText, "quick brown");
  expect(results.length).toBeGreaterThan(0);
  // Each occurrence should be at offset 4 within each repetition
  for (const pos of results) {
    expect(pos % words.length).toBe(4);
  }
});

test("binarySearch on large sorted array with many queries", () => {
  const sortedArr: number[] = [];
  for (let i = 0; i < 1000000; i++) {
    sortedArr.push(i);
  }
  // Many lookups to burn some time
  for (let round = 0; round < 500; round++) {
    for (let target = 0; target < 1000000; target += 10000) {
      const idx = binarySearch(sortedArr, target);
      expect(idx).toBe(target);
    }
  }
});
