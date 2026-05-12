// ===== BASIC UNIQUE =====

export function unique<T>(array: T[]): T[] {
  return [...new Set(array)];
}

export function uniqueBy<T>(array: T[], keyFn: (item: T) => unknown): T[] {
  const seen = new Set<unknown>();
  const result: T[] = [];
  for (const item of array) {
    const key = keyFn(item);
    if (!seen.has(key)) {
      seen.add(key);
      result.push(item);
    }
  }
  return result;
}

export function uniqueByKey<T extends Record<string, unknown>>(
  array: T[],
  key: keyof T
): T[] {
  return uniqueBy(array, item => item[key]);
}

// ===== LAST UNIQUE (keeps last occurrence) =====

export function uniqueLast<T>(array: T[]): T[] {
  const seen = new Set<unknown>();
  const result: T[] = [];
  for (let i = array.length - 1; i >= 0; i--) {
    if (!seen.has(array[i])) {
      seen.add(array[i]);
      result.unshift(array[i]);
    }
  }
  return result;
}

export function uniqueLastBy<T>(array: T[], keyFn: (item: T) => unknown): T[] {
  const seen = new Set<unknown>();
  const result: T[] = [];
  for (let i = array.length - 1; i >= 0; i--) {
    const key = keyFn(array[i]);
    if (!seen.has(key)) {
      seen.add(key);
      result.unshift(array[i]);
    }
  }
  return result;
}

export function uniqueLastByKey<T extends Record<string, unknown>>(
  array: T[],
  key: keyof T
): T[] {
  return uniqueLastBy(array, item => item[key]);
}

// ===== DUPLICATES =====

export function duplicates<T>(array: T[]): T[] {
  const seen = new Set<unknown>();
  const duped = new Set<unknown>();
  for (const item of array) {
    if (seen.has(item)) duped.add(item);
    seen.add(item);
  }
  return array.filter(item => duped.has(item));
}

export function duplicatesBy<T>(array: T[], keyFn: (item: T) => unknown): T[] {
  const seen = new Set<unknown>();
  const duped = new Set<unknown>();
  for (const item of array) {
    const key = keyFn(item);
    if (seen.has(key)) duped.add(key);
    seen.add(key);
  }
  return array.filter(item => duped.has(keyFn(item)));
}

export function duplicatesByKey<T extends Record<string, unknown>>(
  array: T[],
  key: keyof T
): T[] {
  return duplicatesBy(array, item => item[key]);
}

// ===== COUNTS =====

export function countBy<T>(array: T[]): Map<T, number> {
  const counts = new Map<T, number>();
  for (const item of array) {
    counts.set(item, (counts.get(item) || 0) + 1);
  }
  return counts;
}

export function countByFn<T>(array: T[], keyFn: (item: T) => unknown): Map<unknown, number> {
  const counts = new Map<unknown, number>();
  for (const item of array) {
    const key = keyFn(item);
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return counts;
}

export function frequencies<T>(array: T[]): Record<string, number> {
  const result: Record<string, number> = {};
  for (const item of array) {
    const key = String(item);
    result[key] = (result[key] || 0) + 1;
  }
  return result;
}

export function frequenciesBy<T>(array: T[], keyFn: (item: T) => unknown): Record<string, number> {
  const result: Record<string, number> = {};
  for (const item of array) {
    const key = String(keyFn(item));
    result[key] = (result[key] || 0) + 1;
  }
  return result;
}

// ===== GROUP UNIQUE =====

export function uniqueValues<T>(array: T[], keyFn: (item: T) => unknown): Map<unknown, T[]> {
  const groups = new Map<unknown, T[]>();
  for (const item of array) {
    const key = keyFn(item);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(item);
  }
  return groups;
}

export function uniqueValuesByKey<T extends Record<string, unknown>>(
  array: T[],
  key: keyof T
): Map<unknown, T[]> {
  return uniqueValues(array, item => item[key]);
}

// ===== DIFFERENCE =====

export function difference<T>(a: T[], b: T[]): T[] {
  const bSet = new Set(b);
  return a.filter(item => !bSet.has(item));
}

export function differenceBy<T>(a: T[], b: T[], keyFn: (item: T) => unknown): T[] {
  const bKeys = new Set(b.map(keyFn));
  return a.filter(item => !bKeys.has(keyFn(item)));
}

export function symmetricDifference<T>(a: T[], b: T[]): T[] {
  const aSet = new Set(a);
  const bSet = new Set(b);
  return [
    ...a.filter(item => !bSet.has(item)),
    ...b.filter(item => !aSet.has(item))
  ];
}

export function intersection<T>(a: T[], b: T[]): T[] {
  const bSet = new Set(b);
  return a.filter(item => bSet.has(item));
}

export function intersectionBy<T>(a: T[], b: T[], keyFn: (item: T) => unknown): T[] {
  const bKeys = new Set(b.map(keyFn));
  return a.filter(item => bKeys.has(keyFn(item)));
}

export function union<T>(a: T[], b: T[]): T[] {
  return [...new Set([...a, ...b])];
}

export function unionBy<T>(a: T[], b: T[], keyFn: (item: T) => unknown): T[] {
  return uniqueBy([...a, ...b], keyFn);
}

// ===== FILTER BY OCCURRENCE =====

export function singletons<T>(array: T[]): T[] {
  const counts = new Map<unknown, number>();
  for (const item of array) counts.set(item, (counts.get(item) || 0) + 1);
  return array.filter(item => counts.get(item) === 1);
}

export function singletonsBy<T>(array: T[], keyFn: (item: T) => unknown): T[] {
  const counts = new Map<unknown, number>();
  for (const item of array) {
    const key = keyFn(item);
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return array.filter(item => counts.get(keyFn(item)) === 1);
}

export function onlyDuplicates<T>(array: T[]): T[] {
  const counts = new Map<unknown, number>();
  for (const item of array) counts.set(item, (counts.get(item) || 0) + 1);
  return array.filter(item => counts.get(item)! > 1);
}

export function onlyDuplicatesBy<T>(array: T[], keyFn: (item: T) => unknown): T[] {
  const counts = new Map<unknown, number>();
  for (const item of array) {
    const key = keyFn(item);
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return array.filter(item => counts.get(keyFn(item))! > 1);
}

export function nthOccurrence<T>(array: T[], n: number): T[] {
  const counts = new Map<unknown, number>();
  return array.filter(item => {
    const count = (counts.get(item) || 0) + 1;
    counts.set(item, count);
    return count === n;
  });
}

export function nthOccurrenceBy<T>(array: T[], keyFn: (item: T) => unknown, n: number): T[] {
  const counts = new Map<unknown, number>();
  return array.filter(item => {
    const key = keyFn(item);
    const count = (counts.get(key) || 0) + 1;
    counts.set(key, count);
    return count === n;
  });
}

// ===== INDEX MAPPING =====

export function uniqueIndexMap<T>(array: T[]): Map<T, number> {
  const map = new Map<T, number>();
  array.forEach((item, index) => {
    if (!map.has(item)) map.set(item, index);
  });
  return map;
}

export function uniqueIndexMapBy<T>(array: T[], keyFn: (item: T) => unknown): Map<unknown, number> {
  const map = new Map<unknown, number>();
  array.forEach((item, index) => {
    const key = keyFn(item);
    if (!map.has(key)) map.set(key, index);
  });
  return map;
}

// ===== COMPACT =====

export function compact<T>(array: (T | null | undefined)[]): T[] {
  return array.filter((item): item is T => item !== null && item !== undefined);
}

export function compactUnique<T>(array: (T | null | undefined)[]): T[] {
  return unique(compact(array));
}

// ===== CHUNKED UNIQUE =====

export function uniqueChunks<T>(array: T[], chunkSize: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    chunks.push(unique(array.slice(i, i + chunkSize)));
  }
  return chunks;
}

export function uniqueChunksBy<T>(array: T[], chunkSize: number, keyFn: (item: T) => unknown): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    chunks.push(uniqueBy(array.slice(i, i + chunkSize), keyFn));
  }
  return chunks;
}

// ===== OBJECT ARRAYS =====

export function uniqueByProps<T extends Record<string, unknown>>(
  array: T[],
  keys: Array<keyof T>
): T[] {
  return uniqueBy(array, item => keys.map(k => item[k]).join('|'));
}

export function uniqueByAllProps<T extends Record<string, unknown>>(array: T[]): T[] {
  return uniqueBy(array, item => JSON.stringify(item));
}

// ===== LAZY / GENERATOR =====

export function* uniqueIterable<T>(iterable: Iterable<T>): Generator<T> {
  const seen = new Set<unknown>();
  for (const item of iterable) {
    if (!seen.has(item)) {
      seen.add(item);
      yield item;
    }
  }
}

export function* uniqueIterableBy<T>(iterable: Iterable<T>, keyFn: (item: T) => unknown): Generator<T> {
  const seen = new Set<unknown>();
  for (const item of iterable) {
    const key = keyFn(item);
    if (!seen.has(key)) {
      seen.add(key);
      yield item;
    }
  }
}

// ===== VALIDATION =====

export function isUnique<T>(array: T[]): boolean {
  return new Set(array).size === array.length;
}

export function isUniqueBy<T>(array: T[], keyFn: (item: T) => unknown): boolean {
  const keys = new Set<unknown>();
  for (const item of array) {
    const key = keyFn(item);
    if (keys.has(key)) return false;
    keys.add(key);
  }
  return true;
}

export function hasDuplicates<T>(array: T[]): boolean {
  return !isUnique(array);
}

export function hasDuplicatesBy<T>(array: T[], keyFn: (item: T) => unknown): boolean {
  return !isUniqueBy(array, keyFn);
}

export function duplicateCount<T>(array: T[]): number {
  return array.length - new Set(array).size;
}

export function duplicateCountBy<T>(array: T[], keyFn: (item: T) => unknown): number {
  const keys = new Set<unknown>();
  let uniqueCount = 0;
  for (const item of array) {
    const key = keyFn(item);
    if (!keys.has(key)) {
      keys.add(key);
      uniqueCount++;
    }
  }
  return array.length - uniqueCount;
}

// ===== SORT UNIQUE =====

export function uniqueSorted<T>(array: T[]): T[] {
  return [...new Set(array)].sort();
}

export function uniqueSortedBy<T>(array: T[], keyFn: (item: T) => unknown, compareFn?: (a: T, b: T) => number): T[] {
  const result = uniqueBy(array, keyFn);
  return compareFn ? result.sort(compareFn) : result;
}
