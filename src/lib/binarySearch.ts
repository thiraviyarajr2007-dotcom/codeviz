export interface SearchStep {
  line: number;
  low: number;
  mid: number;
  high: number;
  foundIdx: number | null;
  done: boolean;
  note: string;
}



export function generateBinarySearchSteps(arr: number[], target: number): SearchStep[] {
  const steps: SearchStep[] = [];
  let low = 0;
  let high = arr.length - 1;
  steps.push({
    line: 2,
    low,
    mid: Math.floor((low + high) / 2),
    high,
    foundIdx: null,
    done: false,
    note: `Initialize low = 0, high = ${high}. Searching for target = ${target}.`,
  });

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    steps.push({
      line: 3,
      low,
      mid,
      high,
      foundIdx: null,
      done: false,
      note: `Check while low (${low}) <= high (${high}): condition is true, continue searching.`,
    });
    steps.push({
      line: 4,
      low,
      mid,
      high,
      foundIdx: null,
      done: false,
      note: `Compute mid = (${low} + ${high}) // 2 = ${mid}. arr[${mid}] is ${arr[mid]}.`,
    });
    steps.push({ line: 5, low, mid, high, foundIdx: null, done: false, note: `Compare arr[${mid}] (${arr[mid]}) == ${target}: ${arr[mid] === target}.` });
    if (arr[mid] !== target) steps.push({ line: 7, low, mid, high, foundIdx: null, done: false, note: `Compare arr[${mid}] (${arr[mid]}) < ${target}: ${arr[mid] < target}.` });
    if (arr[mid] === target) {
      steps.push({
        line: 6,
        low,
        mid,
        high,
        foundIdx: mid,
        done: true,
        note: `Match! arr[${mid}] == ${target}. Return index ${mid}.`,
      });
      return steps;
    } else if (arr[mid] < target) {
      low = mid + 1;
      steps.push({
        line: 8,
        low,
        mid,
        high,
        foundIdx: null,
        done: false,
        note: `arr[${mid}] (${arr[mid]}) < ${target}, so move low = mid + 1 = ${low}.`,
      });
    } else {
      high = mid - 1;
      steps.push({
        line: 9,
        low,
        mid,
        high,
        foundIdx: null,
        done: false,
        note: `arr[${mid}] (${arr[mid]}) > ${target}, so move high = mid - 1 = ${high}.`,
      });
    }
  }

  steps.push({
    line: 3,
    low,
    mid: -1,
    high,
    foundIdx: null,
    done: false,
    note: `Check while low (${low}) <= high (${high}): condition is false, exit loop.`,
  });

  steps.push({
    line: 10,
    low,
    mid: -1,
    high,
    foundIdx: null,
    done: true,
    note: `low (${low}) > high (${high}). Target ${target} is not in the array; return -1.`,
  });
  return steps;
}

export const BINARY_SEARCH_CODE = [
  'def binary_search(arr, target):',
  '  low, high = 0, len(arr) - 1',
  '  while low <= high:',
  '    mid = (low + high) // 2',
  '    if arr[mid] == target:',
  '      return mid',
  '    elif arr[mid] < target:',
  '      low = mid + 1',
  '    else: high = mid - 1',
  '  return -1',
];


/** Blank means an empty array. Reject implicit conversions such as 0x10 and 1e1. */
export function parseSortedValues(raw: string): number[] | null {
  if (!raw.trim()) return [];
  const parts = raw.split(',').map(part => part.trim());
  if (parts.length > 20 || parts.some(part => !/^\d{1,2}$/.test(part))) return null;
  const values = parts.map(Number);
  return values.every((value, i) => !i || value >= values[i - 1]) ? values : null;
}
