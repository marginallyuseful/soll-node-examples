import { expect, test } from "@jest/globals";
import {
  bubbleSort,
  mergeSort,
  quickSort,
  insertionSort,
} from "@soll-node-examples/app";

function generateRandomArray(size: number): number[] {
  const arr: number[] = [];
  for (let i = 0; i < size; i++) {
    arr.push(Math.floor(Math.random() * size * 10));
  }
  return arr;
}

test("bubbleSort sorts small arrays correctly", () => {
  expect(bubbleSort([3, 1, 2])).toEqual([1, 2, 3]);
  expect(bubbleSort([])).toEqual([]);
  expect(bubbleSort([1])).toEqual([1]);
  expect(bubbleSort([5, 4, 3, 2, 1])).toEqual([1, 2, 3, 4, 5]);
});

test("mergeSort sorts small arrays correctly", () => {
  expect(mergeSort([3, 1, 2])).toEqual([1, 2, 3]);
  expect(mergeSort([])).toEqual([]);
  expect(mergeSort([5, 4, 3, 2, 1])).toEqual([1, 2, 3, 4, 5]);
  expect(mergeSort([1, 1, 1])).toEqual([1, 1, 1]);
});

test("quickSort sorts small arrays correctly", () => {
  expect(quickSort([3, 1, 2])).toEqual([1, 2, 3]);
  expect(quickSort([])).toEqual([]);
  expect(quickSort([10, -1, 5, 3])).toEqual([-1, 3, 5, 10]);
});

test("insertionSort sorts small arrays correctly", () => {
  expect(insertionSort([3, 1, 2])).toEqual([1, 2, 3]);
  expect(insertionSort([])).toEqual([]);
  expect(insertionSort([5, 4, 3, 2, 1])).toEqual([1, 2, 3, 4, 5]);
});

test("bubbleSort on a large array (30000 elements)", () => {
  const arr = generateRandomArray(30000);
  const result = bubbleSort(arr);
  expect(result.length).toBe(30000);
  for (let i = 1; i < result.length; i++) {
    expect(result[i]).toBeGreaterThanOrEqual(result[i - 1]);
  }
});

test("insertionSort on a large array (30000 elements)", () => {
  const arr = generateRandomArray(30000);
  const result = insertionSort(arr);
  expect(result.length).toBe(30000);
  for (let i = 1; i < result.length; i++) {
    expect(result[i]).toBeGreaterThanOrEqual(result[i - 1]);
  }
});

test("all sorting algorithms produce the same result on large input", () => {
  const arr = generateRandomArray(25000);
  const bubble = bubbleSort(arr);
  const merge = mergeSort(arr);
  const quick = quickSort(arr);
  const insertion = insertionSort(arr);
  expect(bubble).toEqual(merge);
  expect(merge).toEqual(quick);
  expect(quick).toEqual(insertion);
});

test("bubbleSort on reverse-sorted array (worst case 35000 elements)", () => {
  const arr: number[] = [];
  for (let i = 35000; i > 0; i--) {
    arr.push(i);
  }
  const result = bubbleSort(arr);
  expect(result[0]).toBe(1);
  expect(result[result.length - 1]).toBe(35000);
});
