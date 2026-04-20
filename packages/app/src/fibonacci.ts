export function fibonacciRecursive(n: number): number {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  return fibonacciRecursive(n - 1) + fibonacciRecursive(n - 2);
}

export function fibonacciIterative(n: number): number {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  let a = 0;
  let b = 1;
  for (let i = 2; i <= n; i++) {
    const temp = a + b;
    a = b;
    b = temp;
  }
  return b;
}

export function fibonacciSequence(n: number): number[] {
  if (n <= 0) return [];
  if (n === 1) return [0];
  const seq = [0, 1];
  for (let i = 2; i < n; i++) {
    seq.push(seq[i - 1] + seq[i - 2]);
  }
  return seq;
}

export function isFibonacci(n: number): boolean {
  if (n < 0) return false;
  // A number is a Fibonacci number if and only if
  // one of (5*n*n + 4) or (5*n*n - 4) is a perfect square
  const a = 5 * n * n + 4;
  const b = 5 * n * n - 4;
  const sqrtA = Math.sqrt(a);
  const sqrtB = Math.sqrt(b);
  return (
    Math.floor(sqrtA) * Math.floor(sqrtA) === a ||
    Math.floor(sqrtB) * Math.floor(sqrtB) === b
  );
}
