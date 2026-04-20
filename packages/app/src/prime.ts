export function isPrime(n: number): boolean {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

export function nthPrime(n: number): number {
  let count = 0;
  let num = 1;
  while (count < n) {
    num++;
    if (isPrime(num)) count++;
  }
  return num;
}

export function primeFactors(n: number): number[] {
  const factors: number[] = [];
  let d = 2;
  let remaining = n;
  while (d * d <= remaining) {
    while (remaining % d === 0) {
      factors.push(d);
      remaining /= d;
    }
    d++;
  }
  if (remaining > 1) factors.push(remaining);
  return factors;
}

export function sieveOfEratosthenes(limit: number): number[] {
  const sieve = new Array(limit + 1).fill(true);
  sieve[0] = sieve[1] = false;

  for (let i = 2; i * i <= limit; i++) {
    if (sieve[i]) {
      for (let j = i * i; j <= limit; j += i) {
        sieve[j] = false;
      }
    }
  }

  const primes: number[] = [];
  for (let i = 2; i <= limit; i++) {
    if (sieve[i]) primes.push(i);
  }
  return primes;
}

export function goldbach(n: number): [number, number] | null {
  if (n < 4 || n % 2 !== 0) return null;
  for (let i = 2; i <= n / 2; i++) {
    if (isPrime(i) && isPrime(n - i)) {
      return [i, n - i];
    }
  }
  return null;
}
