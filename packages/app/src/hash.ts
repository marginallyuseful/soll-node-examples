export function simpleHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash);
}

export class HashTable<T> {
  private buckets: Array<Array<[string, T]>>;
  private size: number;
  private count: number;

  constructor(size = 64) {
    this.size = size;
    this.count = 0;
    this.buckets = Array.from({ length: size }, () => []);
  }

  private hash(key: string): number {
    return simpleHash(key) % this.size;
  }

  set(key: string, value: T): void {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    for (const pair of bucket) {
      if (pair[0] === key) {
        pair[1] = value;
        return;
      }
    }
    bucket.push([key, value]);
    this.count++;
  }

  get(key: string): T | undefined {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    for (const pair of bucket) {
      if (pair[0] === key) return pair[1];
    }
    return undefined;
  }

  has(key: string): boolean {
    return this.get(key) !== undefined;
  }

  delete(key: string): boolean {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket.splice(i, 1);
        this.count--;
        return true;
      }
    }
    return false;
  }

  getCount(): number {
    return this.count;
  }
}

export function hashTable<T>(size?: number): HashTable<T> {
  return new HashTable<T>(size);
}

export function consistentHash(key: string, nodes: number): number {
  const hash = simpleHash(key);
  return hash % nodes;
}
