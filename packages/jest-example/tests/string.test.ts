import { expect, test } from "@jest/globals";
import {
  reverseString,
  isPalindrome,
  countVowels,
  caesarCipher,
  levenshteinDistance,
} from "@soll-node-examples/app";

test("reverseString reverses simple strings", () => {
  expect(reverseString("hello")).toBe("olleh");
  expect(reverseString("abcdef")).toBe("fedcba");
  expect(reverseString("")).toBe("");
  expect(reverseString("a")).toBe("a");
});

test("isPalindrome detects palindromes", () => {
  expect(isPalindrome("racecar")).toBe(true);
  expect(isPalindrome("A man a plan a canal Panama")).toBe(true);
  expect(isPalindrome("hello")).toBe(false);
  expect(isPalindrome("abba")).toBe(true);
  expect(isPalindrome("Was it a car or a cat I saw")).toBe(true);
});

test("countVowels counts vowels correctly", () => {
  expect(countVowels("hello")).toBe(2);
  expect(countVowels("AEIOU")).toBe(5);
  expect(countVowels("bcdfg")).toBe(0);
  expect(countVowels("aEiOu")).toBe(5);
  expect(countVowels("")).toBe(0);
});

test("caesarCipher encrypts and decrypts", () => {
  expect(caesarCipher("abc", 1)).toBe("bcd");
  expect(caesarCipher("xyz", 3)).toBe("abc");
  expect(caesarCipher("Hello World", 13)).toBe("Uryyb Jbeyq");
  expect(caesarCipher("Uryyb Jbeyq", 13)).toBe("Hello World");
  expect(caesarCipher("abc", 0)).toBe("abc");
  expect(caesarCipher("abc", 26)).toBe("abc");
});

test("caesarCipher on very long strings repeated many times", () => {
  const longStr = "The quick brown fox jumps over the lazy dog. ".repeat(3000);
  let result = longStr;
  for (let i = 0; i < 500; i++) {
    result = caesarCipher(result, 7);
  }
  // 500 shifts of 7 = 3500; 3500 % 26 = 3500 - 134*26 = 3500-3484 = 16
  const expected = caesarCipher(longStr, 16);
  expect(result).toBe(expected);
});

test("levenshteinDistance on short strings", () => {
  expect(levenshteinDistance("kitten", "sitting")).toBe(3);
  expect(levenshteinDistance("", "abc")).toBe(3);
  expect(levenshteinDistance("abc", "")).toBe(3);
  expect(levenshteinDistance("abc", "abc")).toBe(0);
  expect(levenshteinDistance("abc", "axc")).toBe(1);
});

test("levenshteinDistance on long strings (5000+ chars)", () => {
  const strA = "abcdefghij".repeat(500);
  const strB = "abcdefghik".repeat(500);
  const dist = levenshteinDistance(strA, strB);
  expect(dist).toBeGreaterThan(0);
  expect(dist).toBeLessThanOrEqual(5000);
});

test("levenshteinDistance on completely different long strings", () => {
  const strA = "a".repeat(5000);
  const strB = "b".repeat(5000);
  const dist = levenshteinDistance(strA, strB);
  expect(dist).toBe(5000);
});
