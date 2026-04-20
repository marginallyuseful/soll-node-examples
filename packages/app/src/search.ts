export function linearSearch(arr: number[], target: number): number {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

export function binarySearch(arr: number[], target: number): number {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }

  return -1;
}

export function findAllIndices(arr: number[], target: number): number[] {
  const indices: number[] = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) indices.push(i);
  }
  return indices;
}

export function fuzzyMatch(text: string, pattern: string): number[] {
  const matches: number[] = [];
  const lowerText = text.toLowerCase();
  const lowerPattern = pattern.toLowerCase();

  for (let i = 0; i <= lowerText.length - lowerPattern.length; i++) {
    let distance = 0;
    for (let j = 0; j < lowerPattern.length; j++) {
      if (lowerText[i + j] !== lowerPattern[j]) {
        distance++;
      }
    }
    if (distance <= Math.floor(lowerPattern.length / 3)) {
      matches.push(i);
    }
  }

  return matches;
}
