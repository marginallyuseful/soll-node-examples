import { expect, test } from "@jest/globals";
import {
  isPrime,
  nthPrime,
  primeFactors,
  sieveOfEratosthenes,
  goldbach,
} from "@soll-node-examples/app";

test("isPrime identifies primes correctly", () => {
  expect(isPrime(2)).toBe(true);
  expect(isPrime(3)).toBe(true);
  expect(isPrime(4)).toBe(false);
  expect(isPrime(17)).toBe(true);
  expect(isPrime(1)).toBe(false);
  expect(isPrime(0)).toBe(false);
  expect(isPrime(-5)).toBe(false);
});

test("isPrime on many large numbers", () => {
  // Test primality of many numbers in a large range, repeatedly
  for (let round = 0; round < 300; round++) {
    for (let n = 900000; n < 920000; n++) {
      isPrime(n);
    }
  }
  // Verify some known large primes
  expect(isPrime(999983)).toBe(true);
  expect(isPrime(999979)).toBe(true);
  expect(isPrime(999984)).toBe(false);
});

test("nthPrime for small values", () => {
  expect(nthPrime(1)).toBe(2);
  expect(nthPrime(2)).toBe(3);
  expect(nthPrime(3)).toBe(5);
  expect(nthPrime(4)).toBe(7);
  expect(nthPrime(10)).toBe(29);
});

test("nthPrime for large n (10000th prime) computed twice", () => {
  const result = nthPrime(10000);
  expect(result).toBe(104729);
  const result2 = nthPrime(10000);
  expect(result2).toBe(104729);
  const result3 = nthPrime(10000);
  expect(result3).toBe(104729);
});

test("primeFactors decomposes numbers correctly", () => {
  expect(primeFactors(12)).toEqual([2, 2, 3]);
  expect(primeFactors(100)).toEqual([2, 2, 5, 5]);
  expect(primeFactors(17)).toEqual([17]);
  expect(primeFactors(1)).toEqual([]);
  expect(primeFactors(2)).toEqual([2]);
});

test("sieveOfEratosthenes for small limit", () => {
  const primes = sieveOfEratosthenes(30);
  expect(primes).toEqual([2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
});

test("sieveOfEratosthenes with limit 500000", () => {
  const primes = sieveOfEratosthenes(500000);
  expect(primes.length).toBe(41538);
  expect(primes[0]).toBe(2);
  expect(primes[primes.length - 1]).toBe(499979);
  // Run it multiple times
  for (let i = 0; i < 100; i++) {
    const p = sieveOfEratosthenes(500000);
    expect(p.length).toBe(41538);
  }
});

test("goldbach on small even numbers", () => {
  const g4 = goldbach(4);
  expect(g4).not.toBeNull();
  expect(g4![0] + g4![1]).toBe(4);
  expect(isPrime(g4![0])).toBe(true);
  expect(isPrime(g4![1])).toBe(true);

  expect(goldbach(3)).toBeNull();
  expect(goldbach(5)).toBeNull();
});

test("goldbach on many even numbers", () => {
  for (let n = 4; n <= 500000; n += 2) {
    const result = goldbach(n);
    expect(result).not.toBeNull();
    expect(result![0] + result![1]).toBe(n);
    expect(isPrime(result![0])).toBe(true);
    expect(isPrime(result![1])).toBe(true);
  }
});
