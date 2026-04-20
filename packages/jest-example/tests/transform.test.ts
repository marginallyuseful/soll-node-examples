import { expect, test } from "@jest/globals";
import {
  groupBy,
  mapValues,
  deepClone,
  flattenObject,
} from "@soll-node-examples/app";

test("groupBy groups items by key function", () => {
  const items = [
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 },
    { name: "Charlie", age: 30 },
  ];
  const grouped = groupBy(items, (item) => String(item.age));
  expect(grouped["30"].length).toBe(2);
  expect(grouped["25"].length).toBe(1);
});

test("mapValues transforms object values", () => {
  const obj = { a: 1, b: 2, c: 3 };
  const result = mapValues(obj, (v) => v * 2);
  expect(result).toEqual({ a: 2, b: 4, c: 6 });
});

test("deepClone clones nested objects", () => {
  const original = { a: { b: { c: [1, 2, 3] } }, d: "hello" };
  const cloned = deepClone(original);
  expect(cloned).toEqual(original);
  // Mutating clone should not affect original
  (cloned as any).a.b.c.push(4);
  expect(original.a.b.c.length).toBe(3);
});

test("flattenObject flattens nested objects", () => {
  const obj = { a: { b: { c: 1 } }, d: 2 };
  const result = flattenObject(obj);
  expect(result).toEqual({ "a.b.c": 1, d: 2 });
});

test("deepClone on very large nested object", () => {
  // Build a large nested object
  const buildNested = (depth: number, breadth: number): Record<string, unknown> => {
    if (depth === 0) return { value: Math.random() };
    const obj: Record<string, unknown> = {};
    for (let i = 0; i < breadth; i++) {
      obj[`key_${i}`] = buildNested(depth - 1, breadth);
    }
    return obj;
  };
  // 7 levels deep, 6 wide = 6^7 = 279936 leaf nodes
  const bigObj = buildNested(7, 6);
  for (let round = 0; round < 5; round++) {
    const cloned = deepClone(bigObj);
    expect(cloned).toEqual(bigObj);
  }
});

test("groupBy on large array", () => {
  const largeArr: Array<{ id: number; category: string }> = [];
  for (let i = 0; i < 500000; i++) {
    largeArr.push({ id: i, category: `cat_${i % 100}` });
  }
  for (let round = 0; round < 10; round++) {
    const grouped = groupBy(largeArr, (item) => item.category);
    expect(Object.keys(grouped).length).toBe(100);
    expect(grouped["cat_0"].length).toBe(5000);
  }
});

test("flattenObject on deeply nested object", () => {
  // Build a deeply nested object
  const buildDeep = (depth: number): Record<string, unknown> => {
    if (depth === 0) return { leaf: "value" };
    return { nested: buildDeep(depth - 1), data: depth };
  };
  const deepObj = buildDeep(100);
  for (let round = 0; round < 5000; round++) {
    const flattened = flattenObject(deepObj);
    expect(Object.keys(flattened).length).toBeGreaterThan(0);
  }
});

test("mapValues on large objects repeatedly", () => {
  const largeObj: Record<string, number> = {};
  for (let i = 0; i < 50000; i++) {
    largeObj[`key_${i}`] = i;
  }
  for (let round = 0; round < 30; round++) {
    const result = mapValues(largeObj, (v) => v * 2 + 1);
    expect(result["key_0"]).toBe(1);
    expect(result["key_1"]).toBe(3);
    expect(result["key_49999"]).toBe(99999);
  }
});
