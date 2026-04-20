import { expect, test } from "@jest/globals";
import {
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  degreesToRadians,
  radiansToDegrees,
  kmToMiles,
  milesToKm,
  kgToLbs,
  lbsToKg,
  hexToDecimal,
  decimalToHex,
  binaryToDecimal,
  decimalToBinary,
} from "@soll-node-examples/app";

test("celsiusToFahrenheit converts correctly", () => {
  expect(celsiusToFahrenheit(0)).toBe(32);
  expect(celsiusToFahrenheit(100)).toBe(212);
  expect(celsiusToFahrenheit(-40)).toBe(-40);
  expect(celsiusToFahrenheit(37)).toBeCloseTo(98.6, 1);
});

test("fahrenheitToCelsius converts correctly", () => {
  expect(fahrenheitToCelsius(32)).toBe(0);
  expect(fahrenheitToCelsius(212)).toBe(100);
  expect(fahrenheitToCelsius(-40)).toBeCloseTo(-40, 5);
});

test("degreesToRadians and radiansToDegrees are inverses", () => {
  expect(degreesToRadians(180)).toBeCloseTo(Math.PI, 10);
  expect(radiansToDegrees(Math.PI)).toBeCloseTo(180, 10);
  expect(degreesToRadians(90)).toBeCloseTo(Math.PI / 2, 10);
  expect(radiansToDegrees(Math.PI / 2)).toBeCloseTo(90, 10);
});

test("kmToMiles and milesToKm are inverses", () => {
  expect(kmToMiles(1)).toBeCloseTo(0.621371, 4);
  expect(milesToKm(1)).toBeCloseTo(1.60934, 3);
  const km = 42.195;
  expect(milesToKm(kmToMiles(km))).toBeCloseTo(km, 3);
});

test("kgToLbs and lbsToKg are inverses", () => {
  expect(kgToLbs(1)).toBeCloseTo(2.20462, 4);
  expect(lbsToKg(1)).toBeCloseTo(0.453592, 3);
  const kg = 75;
  expect(lbsToKg(kgToLbs(kg))).toBeCloseTo(kg, 3);
});

test("hexToDecimal and decimalToHex conversions", () => {
  expect(hexToDecimal("ff")).toBe(255);
  expect(hexToDecimal("0")).toBe(0);
  expect(hexToDecimal("10")).toBe(16);
  expect(decimalToHex(255)).toBe("ff");
  expect(decimalToHex(16)).toBe("10");
  expect(decimalToHex(0)).toBe("0");
});

test("binaryToDecimal and decimalToBinary conversions", () => {
  expect(binaryToDecimal("1010")).toBe(10);
  expect(binaryToDecimal("11111111")).toBe(255);
  expect(binaryToDecimal("0")).toBe(0);
  expect(decimalToBinary(10)).toBe("1010");
  expect(decimalToBinary(255)).toBe("11111111");
  expect(decimalToBinary(0)).toBe("0");
});

test("roundtrip conversions on many values with computational burn", () => {
  // Run many conversion roundtrips
  for (let round = 0; round < 1000; round++) {
    for (let i = -1000; i <= 1000; i++) {
      const f = celsiusToFahrenheit(i);
      const backToC = fahrenheitToCelsius(f);
      expect(backToC).toBeCloseTo(i, 5);
    }
  }
});

test("hex and binary roundtrip on many values with extra computation", () => {
  // Deliberate computational delay: sort a large array using bubble sort approach
  const bigArr: number[] = [];
  for (let i = 0; i < 60000; i++) {
    bigArr.push(60000 - i);
  }
  // Manual bubble sort to burn time
  for (let i = 0; i < bigArr.length - 1; i++) {
    for (let j = 0; j < bigArr.length - i - 1; j++) {
      if (bigArr[j] > bigArr[j + 1]) {
        const tmp = bigArr[j];
        bigArr[j] = bigArr[j + 1];
        bigArr[j + 1] = tmp;
      }
    }
  }
  expect(bigArr[0]).toBe(1);
  expect(bigArr[bigArr.length - 1]).toBe(60000);

  // Also do hex/binary roundtrips
  for (let i = 0; i < 100000; i++) {
    const hex = decimalToHex(i);
    expect(hexToDecimal(hex)).toBe(i);
    const bin = decimalToBinary(i);
    expect(binaryToDecimal(bin)).toBe(i);
  }
});
