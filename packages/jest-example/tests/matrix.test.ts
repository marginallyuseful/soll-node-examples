import { expect, test } from "@jest/globals";
import {
  matrixMultiply,
  matrixTranspose,
  matrixDeterminant,
  matrixInverse,
} from "@soll-node-examples/app";
import type { Matrix } from "@soll-node-examples/app";

function generateMatrix(rows: number, cols: number): Matrix {
  const m: Matrix = [];
  for (let i = 0; i < rows; i++) {
    const row: number[] = [];
    for (let j = 0; j < cols; j++) {
      row.push((i * cols + j + 1) % 17);
    }
    m.push(row);
  }
  return m;
}

function identityMatrix(n: number): Matrix {
  const m: Matrix = Array.from({ length: n }, () => Array(n).fill(0));
  for (let i = 0; i < n; i++) m[i][i] = 1;
  return m;
}

test("matrixMultiply on small matrices", () => {
  const a: Matrix = [[1, 2], [3, 4]];
  const b: Matrix = [[5, 6], [7, 8]];
  const result = matrixMultiply(a, b);
  expect(result).toEqual([[19, 22], [43, 50]]);
});

test("matrixTranspose on small matrices", () => {
  const m: Matrix = [[1, 2, 3], [4, 5, 6]];
  const result = matrixTranspose(m);
  expect(result).toEqual([[1, 4], [2, 5], [3, 6]]);
});

test("matrixDeterminant of small matrices", () => {
  expect(matrixDeterminant([[5]])).toBe(5);
  expect(matrixDeterminant([[1, 2], [3, 4]])).toBe(-2);
  expect(matrixDeterminant([[1, 0, 0], [0, 1, 0], [0, 0, 1]])).toBe(1);
});

test("matrixInverse of 2x2 matrix", () => {
  const m: Matrix = [[4, 7], [2, 6]];
  const inv = matrixInverse(m);
  expect(inv).not.toBeNull();
  // m * inv should be close to identity
  const product = matrixMultiply(m, inv!);
  expect(product[0][0]).toBeCloseTo(1, 5);
  expect(product[0][1]).toBeCloseTo(0, 5);
  expect(product[1][0]).toBeCloseTo(0, 5);
  expect(product[1][1]).toBeCloseTo(1, 5);
});

test("matrixMultiply on large matrices (250x250) multiple times", () => {
  const a = generateMatrix(250, 250);
  const b = generateMatrix(250, 250);
  for (let round = 0; round < 15; round++) {
    const result = matrixMultiply(a, b);
    expect(result.length).toBe(250);
    expect(result[0].length).toBe(250);
  }
});

test("matrixTranspose on large matrix in a loop", () => {
  const m = generateMatrix(500, 500);
  let result = m;
  for (let i = 0; i < 100; i++) {
    result = matrixTranspose(result);
  }
  // Even number of transposes = original
  expect(result.length).toBe(500);
  expect(result[0].length).toBe(500);
  expect(result[0][0]).toBe(m[0][0]);
});

test("matrixDeterminant of 11x11 matrix (recursive, exponential)", () => {
  const m: Matrix = [
    [2, 1, 0, 4, 0, 1, 2, 3, 1, 0, 2],
    [1, 3, 0, 2, 1, 4, 0, 1, 2, 3, 1],
    [0, 2, 1, 0, 4, 0, 1, 2, 3, 1, 0],
    [3, 0, 2, 1, 0, 1, 4, 0, 1, 2, 3],
    [1, 4, 0, 1, 2, 0, 0, 2, 1, 3, 1],
    [4, 0, 1, 2, 3, 1, 0, 0, 2, 1, 0],
    [0, 1, 2, 3, 1, 0, 2, 1, 0, 4, 2],
    [2, 3, 1, 0, 2, 1, 3, 4, 0, 1, 1],
    [3, 1, 4, 0, 1, 2, 0, 0, 2, 1, 3],
    [1, 2, 3, 1, 0, 2, 1, 3, 4, 0, 2],
    [0, 3, 1, 2, 1, 0, 2, 1, 3, 4, 1],
  ];
  const det = matrixDeterminant(m);
  // Just verify it completes and returns a number
  expect(typeof det).toBe("number");
  expect(Number.isFinite(det)).toBe(true);
  // Compute it again to double the time
  const det2 = matrixDeterminant(m);
  expect(det2).toBe(det);
});

test("matrixMultiply identity property on large matrix", () => {
  const size = 100;
  const m = generateMatrix(size, size);
  const id = identityMatrix(size);
  const result = matrixMultiply(m, id);
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      expect(result[i][j]).toBeCloseTo(m[i][j], 10);
    }
  }
});
