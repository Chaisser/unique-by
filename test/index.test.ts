import { describe, it, expect } from 'vitest';
import {
  unique,
  uniqueBy,
  uniqueByKey,
  uniqueLast,
  uniqueLastBy,
  uniqueLastByKey,
  duplicates,
  duplicatesBy,
  duplicatesByKey,
  countBy,
  countByFn,
  frequencies,
  frequenciesBy,
  uniqueValues,
  uniqueValuesByKey,
  difference,
  differenceBy,
  symmetricDifference,
  intersection,
  intersectionBy,
  union,
  unionBy,
  singletons,
  singletonsBy,
  onlyDuplicates,
  onlyDuplicatesBy,
  nthOccurrence,
  nthOccurrenceBy,
  uniqueIndexMap,
  uniqueIndexMapBy,
  compact,
  compactUnique,
  uniqueChunks,
  uniqueChunksBy,
  uniqueByProps,
  uniqueByAllProps,
  uniqueIterable,
  uniqueIterableBy,
  isUnique,
  isUniqueBy,
  hasDuplicates,
  hasDuplicatesBy,
  duplicateCount,
  duplicateCountBy,
  uniqueSorted,
  uniqueSortedBy,
} from '../src/index';

describe('@chaisser/unique-by', () => {
  // ===== BASIC UNIQUE =====

  describe('unique', () => {
    it('removes duplicate primitives', () => {
      expect(unique([1, 2, 2, 3, 3, 3])).toEqual([1, 2, 3]);
    });

    it('removes duplicate strings', () => {
      expect(unique(['a', 'b', 'a', 'c'])).toEqual(['a', 'b', 'c']);
    });

    it('handles empty array', () => {
      expect(unique([])).toEqual([]);
    });

    it('handles array with no duplicates', () => {
      expect(unique([1, 2, 3])).toEqual([1, 2, 3]);
    });

    it('preserves object references', () => {
      const obj = { a: 1 };
      expect(unique([obj, obj])).toEqual([obj]);
    });
  });

  describe('uniqueBy', () => {
    it('deduplicates by key function', () => {
      const items = [
        { id: 1, name: 'a' },
        { id: 2, name: 'b' },
        { id: 1, name: 'c' },
      ];
      const result = uniqueBy(items, item => item.id);
      expect(result).toEqual([
        { id: 1, name: 'a' },
        { id: 2, name: 'b' },
      ]);
    });

    it('keeps first occurrence', () => {
      const items = [{ v: 'x' }, { v: 'y' }, { v: 'x' }];
      const result = uniqueBy(items, item => item.v);
      expect(result).toEqual([{ v: 'x' }, { v: 'y' }]);
    });

    it('handles empty array', () => {
      expect(uniqueBy([], item => item)).toEqual([]);
    });
  });

  describe('uniqueByKey', () => {
    it('deduplicates by object key', () => {
      const items = [
        { id: 1, name: 'a' },
        { id: 2, name: 'b' },
        { id: 1, name: 'c' },
      ];
      const result = uniqueByKey(items, 'id');
      expect(result).toEqual([
        { id: 1, name: 'a' },
        { id: 2, name: 'b' },
      ]);
    });
  });

  // ===== LAST UNIQUE =====

  describe('uniqueLast', () => {
    it('keeps last occurrence of primitives', () => {
      expect(uniqueLast([1, 2, 1, 3, 2])).toEqual([1, 3, 2]);
    });

    it('handles empty array', () => {
      expect(uniqueLast([])).toEqual([]);
    });
  });

  describe('uniqueLastBy', () => {
    it('keeps last occurrence by key function', () => {
      const items = [
        { id: 1, name: 'a' },
        { id: 2, name: 'b' },
        { id: 1, name: 'c' },
      ];
      const result = uniqueLastBy(items, item => item.id);
      expect(result).toEqual([
        { id: 2, name: 'b' },
        { id: 1, name: 'c' },
      ]);
    });
  });

  describe('uniqueLastByKey', () => {
    it('keeps last occurrence by object key', () => {
      const items = [
        { id: 1, name: 'a' },
        { id: 2, name: 'b' },
        { id: 1, name: 'c' },
      ];
      const result = uniqueLastByKey(items, 'id');
      expect(result).toEqual([
        { id: 2, name: 'b' },
        { id: 1, name: 'c' },
      ]);
    });
  });

  // ===== DUPLICATES =====

  describe('duplicates', () => {
    it('returns only duplicate items', () => {
      expect(duplicates([1, 2, 2, 3, 3, 3])).toEqual([2, 2, 3, 3, 3]);
    });

    it('returns empty for no duplicates', () => {
      expect(duplicates([1, 2, 3])).toEqual([]);
    });

    it('handles empty array', () => {
      expect(duplicates([])).toEqual([]);
    });
  });

  describe('duplicatesBy', () => {
    it('returns all items with duplicate keys', () => {
      const items = [{ id: 1 }, { id: 2 }, { id: 1 }, { id: 2 }, { id: 3 }];
      const result = duplicatesBy(items, item => item.id);
      expect(result).toEqual([{ id: 1 }, { id: 2 }, { id: 1 }, { id: 2 }]);
    });
  });

  describe('duplicatesByKey', () => {
    it('returns all items with duplicate keys', () => {
      const items = [{ id: 1 }, { id: 2 }, { id: 1 }];
      const result = duplicatesByKey(items, 'id');
      expect(result).toEqual([{ id: 1 }, { id: 1 }]);
    });
  });

  // ===== COUNTS =====

  describe('countBy', () => {
    it('counts occurrences', () => {
      const result = countBy(['a', 'b', 'a', 'c', 'a']);
      expect(result.get('a')).toBe(3);
      expect(result.get('b')).toBe(1);
      expect(result.get('c')).toBe(1);
    });

    it('handles empty array', () => {
      expect(countBy([]).size).toBe(0);
    });
  });

  describe('countByFn', () => {
    it('counts by key function', () => {
      const items = [{ type: 'a' }, { type: 'b' }, { type: 'a' }];
      const result = countByFn(items, item => item.type);
      expect(result.get('a')).toBe(2);
      expect(result.get('b')).toBe(1);
    });
  });

  describe('frequencies', () => {
    it('returns frequency object', () => {
      const result = frequencies(['a', 'b', 'a']);
      expect(result).toEqual({ a: 2, b: 1 });
    });
  });

  describe('frequenciesBy', () => {
    it('returns frequency by key function', () => {
      const items = [{ v: 'x' }, { v: 'y' }, { v: 'x' }];
      const result = frequenciesBy(items, item => item.v);
      expect(result).toEqual({ x: 2, y: 1 });
    });
  });

  // ===== GROUP UNIQUE =====

  describe('uniqueValues', () => {
    it('groups by key function', () => {
      const items = [
        { type: 'a', val: 1 },
        { type: 'b', val: 2 },
        { type: 'a', val: 3 },
      ];
      const result = uniqueValues(items, item => item.type);
      expect(result.get('a')).toEqual([
        { type: 'a', val: 1 },
        { type: 'a', val: 3 },
      ]);
      expect(result.get('b')).toEqual([{ type: 'b', val: 2 }]);
    });
  });

  describe('uniqueValuesByKey', () => {
    it('groups by object key', () => {
      const items = [
        { type: 'a', val: 1 },
        { type: 'a', val: 2 },
      ];
      const result = uniqueValuesByKey(items, 'type');
      expect(result.get('a')).toEqual([
        { type: 'a', val: 1 },
        { type: 'a', val: 2 },
      ]);
    });
  });

  // ===== DIFFERENCE =====

  describe('difference', () => {
    it('returns items in a not in b', () => {
      expect(difference([1, 2, 3, 4], [2, 4])).toEqual([1, 3]);
    });

    it('returns all of a when b is empty', () => {
      expect(difference([1, 2, 3], [])).toEqual([1, 2, 3]);
    });

    it('returns empty when b contains all', () => {
      expect(difference([1, 2], [1, 2, 3])).toEqual([]);
    });
  });

  describe('differenceBy', () => {
    it('returns difference by key function', () => {
      const a = [{ id: 1 }, { id: 2 }, { id: 3 }];
      const b = [{ id: 2 }];
      const result = differenceBy(a, b, item => item.id);
      expect(result).toEqual([{ id: 1 }, { id: 3 }]);
    });
  });

  describe('symmetricDifference', () => {
    it('returns items in either but not both', () => {
      expect(symmetricDifference([1, 2, 3], [2, 3, 4])).toEqual([1, 4]);
    });

    it('handles empty arrays', () => {
      expect(symmetricDifference([1, 2], [])).toEqual([1, 2]);
      expect(symmetricDifference([], [1, 2])).toEqual([1, 2]);
    });
  });

  describe('intersection', () => {
    it('returns items in both arrays', () => {
      expect(intersection([1, 2, 3], [2, 3, 4])).toEqual([2, 3]);
    });

    it('returns empty for no overlap', () => {
      expect(intersection([1, 2], [3, 4])).toEqual([]);
    });
  });

  describe('intersectionBy', () => {
    it('returns intersection by key function', () => {
      const a = [{ id: 1 }, { id: 2 }];
      const b = [{ id: 2 }, { id: 3 }];
      const result = intersectionBy(a, b, item => item.id);
      expect(result).toEqual([{ id: 2 }]);
    });
  });

  describe('union', () => {
    it('combines and deduplicates', () => {
      expect(union([1, 2, 3], [2, 3, 4])).toEqual([1, 2, 3, 4]);
    });
  });

  describe('unionBy', () => {
    it('combines and deduplicates by key', () => {
      const a = [{ id: 1 }, { id: 2 }];
      const b = [{ id: 2 }, { id: 3 }];
      const result = unionBy(a, b, item => item.id);
      expect(result).toEqual([{ id: 1 }, { id: 2 }, { id: 3 }]);
    });
  });

  // ===== FILTER BY OCCURRENCE =====

  describe('singletons', () => {
    it('returns items that appear exactly once', () => {
      expect(singletons([1, 2, 2, 3, 4, 4])).toEqual([1, 3]);
    });

    it('returns all when no duplicates', () => {
      expect(singletons([1, 2, 3])).toEqual([1, 2, 3]);
    });
  });

  describe('singletonsBy', () => {
    it('returns singletons by key function', () => {
      const items = [{ id: 1 }, { id: 2 }, { id: 2 }, { id: 3 }];
      const result = singletonsBy(items, item => item.id);
      expect(result).toEqual([{ id: 1 }, { id: 3 }]);
    });
  });

  describe('onlyDuplicates', () => {
    it('returns items that appear more than once', () => {
      expect(onlyDuplicates([1, 2, 2, 3, 3, 3, 4])).toEqual([2, 2, 3, 3, 3]);
    });
  });

  describe('onlyDuplicatesBy', () => {
    it('returns duplicates by key function', () => {
      const items = [{ id: 1 }, { id: 2 }, { id: 2 }, { id: 3 }, { id: 3 }];
      const result = onlyDuplicatesBy(items, item => item.id);
      expect(result).toEqual([{ id: 2 }, { id: 2 }, { id: 3 }, { id: 3 }]);
    });
  });

  describe('nthOccurrence', () => {
    it('returns items at their nth occurrence', () => {
      expect(nthOccurrence([1, 2, 1, 2, 1], 2)).toEqual([1, 2]);
    });

    it('returns empty when no nth occurrence', () => {
      expect(nthOccurrence([1, 2, 3], 2)).toEqual([]);
    });
  });

  describe('nthOccurrenceBy', () => {
    it('returns nth occurrence by key function', () => {
      const items = [{ id: 1 }, { id: 2 }, { id: 1 }, { id: 2 }, { id: 1 }];
      const result = nthOccurrenceBy(items, item => item.id, 3);
      expect(result).toEqual([{ id: 1 }]);
    });
  });

  // ===== INDEX MAPPING =====

  describe('uniqueIndexMap', () => {
    it('maps unique items to their first index', () => {
      const result = uniqueIndexMap(['a', 'b', 'a', 'c']);
      expect(result.get('a')).toBe(0);
      expect(result.get('b')).toBe(1);
      expect(result.get('c')).toBe(3);
    });

    it('handles empty array', () => {
      expect(uniqueIndexMap([]).size).toBe(0);
    });
  });

  describe('uniqueIndexMapBy', () => {
    it('maps keys to their first index', () => {
      const items = [{ id: 1 }, { id: 2 }, { id: 1 }];
      const result = uniqueIndexMapBy(items, item => item.id);
      expect(result.get(1)).toBe(0);
      expect(result.get(2)).toBe(1);
    });
  });

  // ===== COMPACT =====

  describe('compact', () => {
    it('removes null and undefined', () => {
      expect(compact([1, null, 2, undefined, 3])).toEqual([1, 2, 3]);
    });

    it('handles all null/undefined', () => {
      expect(compact([null, undefined])).toEqual([]);
    });
  });

  describe('compactUnique', () => {
    it('compacts then deduplicates', () => {
      expect(compactUnique([1, null, 2, undefined, 2, 3])).toEqual([1, 2, 3]);
    });
  });

  // ===== CHUNKED UNIQUE =====

  describe('uniqueChunks', () => {
    it('deduplicates within each chunk', () => {
      expect(uniqueChunks([1, 2, 1, 3, 2, 4], 3)).toEqual([[1, 2], [3, 2, 4]]);
    });

    it('handles empty array', () => {
      expect(uniqueChunks([], 2)).toEqual([]);
    });
  });

  describe('uniqueChunksBy', () => {
    it('deduplicates within chunks by key', () => {
      const items = [
        { id: 1 }, { id: 2 }, { id: 1 },
        { id: 3 }, { id: 2 }, { id: 4 },
      ];
      const result = uniqueChunksBy(items, 3, item => item.id);
      expect(result).toEqual([
        [{ id: 1 }, { id: 2 }],
        [{ id: 3 }, { id: 2 }, { id: 4 }],
      ]);
    });
  });

  // ===== OBJECT ARRAYS =====

  describe('uniqueByProps', () => {
    it('deduplicates by multiple properties', () => {
      const items = [
        { x: 1, y: 1 },
        { x: 1, y: 2 },
        { x: 1, y: 1 },
      ];
      const result = uniqueByProps(items, ['x', 'y']);
      expect(result).toEqual([{ x: 1, y: 1 }, { x: 1, y: 2 }]);
    });
  });

  describe('uniqueByAllProps', () => {
    it('deduplicates by all properties via JSON', () => {
      const items = [
        { a: 1, b: 2 },
        { a: 1, b: 3 },
        { a: 1, b: 2 },
      ];
      const result = uniqueByAllProps(items);
      expect(result).toEqual([{ a: 1, b: 2 }, { a: 1, b: 3 }]);
    });
  });

  // ===== LAZY / GENERATOR =====

  describe('uniqueIterable', () => {
    it('yields unique items from iterable', () => {
      const result = [...uniqueIterable([1, 2, 2, 3, 1])];
      expect(result).toEqual([1, 2, 3]);
    });

    it('works with sets', () => {
      const result = [...uniqueIterable(new Set([1, 2, 3]))];
      expect(result).toEqual([1, 2, 3]);
    });
  });

  describe('uniqueIterableBy', () => {
    it('yields unique items by key function', () => {
      const items = [{ id: 1 }, { id: 2 }, { id: 1 }];
      const result = [...uniqueIterableBy(items, item => item.id)];
      expect(result).toEqual([{ id: 1 }, { id: 2 }]);
    });
  });

  // ===== VALIDATION =====

  describe('isUnique', () => {
    it('returns true for unique array', () => {
      expect(isUnique([1, 2, 3])).toBe(true);
    });

    it('returns false for array with duplicates', () => {
      expect(isUnique([1, 2, 2])).toBe(false);
    });

    it('returns true for empty array', () => {
      expect(isUnique([])).toBe(true);
    });
  });

  describe('isUniqueBy', () => {
    it('returns true when unique by key', () => {
      expect(isUniqueBy([{ id: 1 }, { id: 2 }], item => item.id)).toBe(true);
    });

    it('returns false when not unique by key', () => {
      expect(isUniqueBy([{ id: 1 }, { id: 1 }], item => item.id)).toBe(false);
    });
  });

  describe('hasDuplicates', () => {
    it('returns true when duplicates exist', () => {
      expect(hasDuplicates([1, 2, 2])).toBe(true);
    });

    it('returns false when unique', () => {
      expect(hasDuplicates([1, 2, 3])).toBe(false);
    });
  });

  describe('hasDuplicatesBy', () => {
    it('returns true when duplicates by key', () => {
      expect(hasDuplicatesBy([{ id: 1 }, { id: 1 }], item => item.id)).toBe(true);
    });
  });

  describe('duplicateCount', () => {
    it('returns number of duplicate items', () => {
      expect(duplicateCount([1, 2, 2, 3, 3, 3])).toBe(3);
    });

    it('returns 0 for unique array', () => {
      expect(duplicateCount([1, 2, 3])).toBe(0);
    });
  });

  describe('duplicateCountBy', () => {
    it('returns duplicate count by key function', () => {
      const items = [{ id: 1 }, { id: 2 }, { id: 1 }, { id: 1 }];
      expect(duplicateCountBy(items, item => item.id)).toBe(2);
    });
  });

  // ===== SORT UNIQUE =====

  describe('uniqueSorted', () => {
    it('returns sorted unique values', () => {
      expect(uniqueSorted([3, 1, 2, 2, 1])).toEqual([1, 2, 3]);
    });

    it('handles already sorted', () => {
      expect(uniqueSorted([1, 2, 3])).toEqual([1, 2, 3]);
    });
  });

  describe('uniqueSortedBy', () => {
    it('returns unique sorted with custom compare', () => {
      const items = [{ v: 3 }, { v: 1 }, { v: 2 }, { v: 1 }];
      const result = uniqueSortedBy(items, item => item.v, (a, b) => a.v - b.v);
      expect(result).toEqual([{ v: 1 }, { v: 2 }, { v: 3 }]);
    });

    it('returns unique without compare', () => {
      const items = [{ v: 1 }, { v: 2 }, { v: 1 }];
      const result = uniqueSortedBy(items, item => item.v);
      expect(result).toEqual([{ v: 1 }, { v: 2 }]);
    });
  });
});
