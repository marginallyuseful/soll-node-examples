import { expect, test } from "@jest/globals";
import {
  createGraph,
  addEdge,
  bfs,
  dfs,
  shortestPath,
  hasCycle,
} from "@soll-node-examples/app";

test("bfs traverses a simple graph", () => {
  const g = createGraph();
  addEdge(g, 0, 1);
  addEdge(g, 0, 2);
  addEdge(g, 1, 3);
  addEdge(g, 2, 3);
  const result = bfs(g, 0);
  expect(result).toContain(0);
  expect(result).toContain(1);
  expect(result).toContain(2);
  expect(result).toContain(3);
  expect(result[0]).toBe(0);
});

test("dfs traverses a simple graph", () => {
  const g = createGraph();
  addEdge(g, 0, 1);
  addEdge(g, 0, 2);
  addEdge(g, 1, 3);
  addEdge(g, 2, 3);
  const result = dfs(g, 0);
  expect(result).toContain(0);
  expect(result).toContain(1);
  expect(result).toContain(2);
  expect(result).toContain(3);
  expect(result[0]).toBe(0);
});

test("shortestPath finds shortest path", () => {
  const g = createGraph();
  addEdge(g, 0, 1);
  addEdge(g, 0, 2);
  addEdge(g, 1, 3);
  addEdge(g, 2, 3);
  addEdge(g, 3, 4);
  const path = shortestPath(g, 0, 4);
  expect(path).not.toBeNull();
  expect(path![0]).toBe(0);
  expect(path![path!.length - 1]).toBe(4);
  expect(path!.length).toBe(4); // 0 -> 1 -> 3 -> 4 or 0 -> 2 -> 3 -> 4
});

test("shortestPath returns null for unreachable nodes", () => {
  const g = createGraph();
  addEdge(g, 0, 1);
  addEdge(g, 2, 3);
  const path = shortestPath(g, 0, 3);
  expect(path).toBeNull();
});

test("hasCycle detects cycles", () => {
  const g = createGraph();
  addEdge(g, 0, 1);
  addEdge(g, 1, 2);
  addEdge(g, 2, 0);
  expect(hasCycle(g)).toBe(true);
});

test("hasCycle returns false for acyclic graphs", () => {
  const g = createGraph();
  addEdge(g, 0, 1);
  addEdge(g, 1, 2);
  addEdge(g, 0, 2);
  expect(hasCycle(g)).toBe(false);
});

test("bfs and dfs on large graph (5000 nodes, chain)", () => {
  const g = createGraph();
  for (let i = 0; i < 5000; i++) {
    addEdge(g, i, i + 1);
  }
  // Run BFS and DFS many times
  for (let round = 0; round < 2000; round++) {
    const bfsResult = bfs(g, 0);
    expect(bfsResult.length).toBe(5001);
    expect(bfsResult[0]).toBe(0);
    expect(bfsResult[5000]).toBe(5000);
  }
  for (let round = 0; round < 2000; round++) {
    const dfsResult = dfs(g, 0);
    expect(dfsResult.length).toBe(5001);
  }
});

test("shortestPath on large graph with many queries", () => {
  // Build a graph with multiple paths
  const g = createGraph();
  const size = 1000;
  // Create a grid-like structure
  for (let i = 0; i < size; i++) {
    if (i + 1 < size) addEdge(g, i, i + 1);
    if (i + 10 < size) addEdge(g, i, i + 10);
  }
  // Query many shortest paths
  for (let round = 0; round < 500; round++) {
    for (let target = 100; target < size; target += 100) {
      const path = shortestPath(g, 0, target);
      expect(path).not.toBeNull();
      expect(path![0]).toBe(0);
      expect(path![path!.length - 1]).toBe(target);
    }
  }
});

test("hasCycle on large acyclic graph", () => {
  const g = createGraph();
  for (let i = 0; i < 2000; i++) {
    addEdge(g, i, i + 1);
    if (i + 2 < 2001) addEdge(g, i, i + 2);
  }
  for (let round = 0; round < 1000; round++) {
    expect(hasCycle(g)).toBe(false);
  }
});
