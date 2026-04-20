import { expect, test } from "@jest/globals";
import {
  simpleHash,
  HashTable,
  hashTable,
  consistentHash,
} from "@soll-node-examples/app";

test("simpleHash returns consistent values", () => {
  expect(simpleHash("hello")).toBe(simpleHash("hello"));
  expect(simpleHash("abc")).toBe(simpleHash("abc"));
  expect(simpleHash("")).toBe(0);
  // Different strings should (usually) produce different hashes
  expect(simpleHash("hello")).not.toBe(simpleHash("world"));
});

test("HashTable basic operations", () => {
  const ht = new HashTable<number>(32);
  ht.set("a", 1);
  ht.set("b", 2);
  ht.set("c", 3);
  expect(ht.get("a")).toBe(1);
  expect(ht.get("b")).toBe(2);
  expect(ht.get("c")).toBe(3);
  expect(ht.get("d")).toBeUndefined();
  expect(ht.has("a")).toBe(true);
  expect(ht.has("d")).toBe(false);
  expect(ht.getCount()).toBe(3);
  ht.delete("b");
  expect(ht.get("b")).toBeUndefined();
  expect(ht.getCount()).toBe(2);
});

test("hashTable factory function works", () => {
  const ht = hashTable<string>(16);
  ht.set("key1", "value1");
  expect(ht.get("key1")).toBe("value1");
});

test("consistentHash distributes keys across nodes", () => {
  const nodeCount = 10;
  const distribution: number[] = Array(nodeCount).fill(0);
  for (let i = 0; i < 10000; i++) {
    const node = consistentHash(`key_${i}`, nodeCount);
    expect(node).toBeGreaterThanOrEqual(0);
    expect(node).toBeLessThan(nodeCount);
    distribution[node]++;
  }
  // Each node should have gotten at least some keys
  for (const count of distribution) {
    expect(count).toBeGreaterThan(0);
  }
});

test("simpleHash on many long strings", () => {
  const results: number[] = [];
  for (let i = 0; i < 200000; i++) {
    const longStr = `This is a fairly long string that we are hashing repeatedly to consume CPU time, iteration number ${i}, with some extra padding: ${"x".repeat(500)}`;
    const hash = simpleHash(longStr);
    results.push(hash);
  }
  // All hashes should be non-negative
  for (const h of results) {
    expect(h).toBeGreaterThanOrEqual(0);
  }
  // Same input should give same output
  expect(simpleHash("test_consistency")).toBe(simpleHash("test_consistency"));
});

test("HashTable with many entries and lookups", () => {
  const ht = new HashTable<number>(256);
  const count = 100000;
  for (let i = 0; i < count; i++) {
    ht.set(`key_${i}`, i);
  }
  expect(ht.getCount()).toBe(count);
  // Lookup all entries
  for (let i = 0; i < count; i++) {
    expect(ht.get(`key_${i}`)).toBe(i);
  }
  // Overwrite some entries
  for (let i = 0; i < count; i += 2) {
    ht.set(`key_${i}`, i * 10);
  }
  // Verify overwrites
  for (let i = 0; i < 1000; i += 2) {
    expect(ht.get(`key_${i}`)).toBe(i * 10);
  }
});

test("consistentHash stability with many keys and nodes", () => {
  // Hash many keys and verify they always map to the same node
  const nodes = 50;
  const keys: string[] = [];
  for (let i = 0; i < 100000; i++) {
    keys.push(`distributed_key_${i}_${"padding".repeat(20)}`);
  }
  const firstRun: number[] = [];
  for (const key of keys) {
    firstRun.push(consistentHash(key, nodes));
  }
  // Second run should match
  for (let i = 0; i < keys.length; i++) {
    expect(consistentHash(keys[i], nodes)).toBe(firstRun[i]);
  }
});

test("HashTable delete and re-insert cycle", () => {
  const ht = new HashTable<number>(128);
  // Insert, delete, re-insert cycle many times
  for (let round = 0; round < 15; round++) {
    for (let i = 0; i < 30000; i++) {
      ht.set(`item_${i}`, i + round);
    }
    for (let i = 0; i < 30000; i += 3) {
      ht.delete(`item_${i}`);
    }
    for (let i = 0; i < 30000; i += 3) {
      expect(ht.get(`item_${i}`)).toBeUndefined();
    }
    for (let i = 1; i < 30000; i += 3) {
      expect(ht.get(`item_${i}`)).toBe(i + round);
    }
  }
});
