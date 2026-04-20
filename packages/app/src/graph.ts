export type Graph = Map<number, number[]>;

export function createGraph(): Graph {
  return new Map();
}

export function addEdge(graph: Graph, from: number, to: number): void {
  if (!graph.has(from)) graph.set(from, []);
  if (!graph.has(to)) graph.set(to, []);
  graph.get(from)!.push(to);
}

export function bfs(graph: Graph, start: number): number[] {
  const visited = new Set<number>();
  const result: number[] = [];
  const queue: number[] = [start];
  visited.add(start);

  while (queue.length > 0) {
    const node = queue.shift()!;
    result.push(node);
    const neighbors = graph.get(node) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }

  return result;
}

export function dfs(graph: Graph, start: number): number[] {
  const visited = new Set<number>();
  const result: number[] = [];
  const stack: number[] = [start];

  while (stack.length > 0) {
    const node = stack.pop()!;
    if (visited.has(node)) continue;
    visited.add(node);
    result.push(node);
    const neighbors = graph.get(node) || [];
    for (let i = neighbors.length - 1; i >= 0; i--) {
      if (!visited.has(neighbors[i])) {
        stack.push(neighbors[i]);
      }
    }
  }

  return result;
}

export function shortestPath(
  graph: Graph,
  start: number,
  end: number
): number[] | null {
  const visited = new Set<number>();
  const queue: number[][] = [[start]];
  visited.add(start);

  while (queue.length > 0) {
    const path = queue.shift()!;
    const node = path[path.length - 1];

    if (node === end) return path;

    const neighbors = graph.get(node) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push([...path, neighbor]);
      }
    }
  }

  return null;
}

export function hasCycle(graph: Graph): boolean {
  const visited = new Set<number>();
  const inStack = new Set<number>();

  for (const startNode of graph.keys()) {
    if (visited.has(startNode)) continue;

    const stack: { node: number; index: number }[] = [
      { node: startNode, index: 0 },
    ];
    visited.add(startNode);
    inStack.add(startNode);

    while (stack.length > 0) {
      const frame = stack[stack.length - 1];
      const neighbors = graph.get(frame.node) || [];

      if (frame.index < neighbors.length) {
        const neighbor = neighbors[frame.index];
        frame.index++;

        if (inStack.has(neighbor)) return true;
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          inStack.add(neighbor);
          stack.push({ node: neighbor, index: 0 });
        }
      } else {
        inStack.delete(frame.node);
        stack.pop();
      }
    }
  }

  return false;
}
