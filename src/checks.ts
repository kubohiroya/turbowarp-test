/** The comparisons behind the assertion blocks, without the VM. */

export interface ScratchCast {
  toString(value: unknown): string;
  compare(left: unknown, right: unknown): number;
  toBoolean(value: unknown): boolean;
  toNumber(value: unknown): number;
}

/** JavaScript's ===. */
export function strictlyEqual(actual: unknown, expected: unknown): boolean {
  return actual === expected;
}

/**
 * === when a value typed into a slot is involved. Such a value has no type the author could choose: the interpreter
 * passes "3" and a compiled script passes 3. So it is compared as the text it shows, without Scratch's looser rules.
 */
export function sameText(cast: ScratchCast, actual: unknown, expected: unknown): boolean {
  return cast.toString(actual) === cast.toString(expected);
}

/** Scratch's = operator: case-insensitive, and numeric when both sides read as numbers. */
export function scratchEqual(cast: ScratchCast, actual: unknown, expected: unknown): boolean {
  return cast.compare(actual, expected) === 0;
}

/** Whether two numbers differ by at most the tolerance. NaN never passes. */
export function closeTo(actual: number, expected: number, tolerance: number): boolean {
  return Math.abs(actual - expected) <= Math.abs(tolerance);
}

/**
 * Same length, and every item shows the same text as the item in the same place. Whether a list holds "3" or 3
 * depends on how the item got there and on the compiler, and the list looks the same either way.
 */
export function listsEqual(cast: ScratchCast, actual: readonly unknown[], expected: readonly unknown[]): boolean {
  return actual.length === expected.length && actual.every((item, index) => sameText(cast, item, expected[index]));
}

/** A frame count from a block input: a whole number, at least 0. */
export function frameCount(cast: ScratchCast, value: unknown): number {
  const frames = Math.floor(cast.toNumber(value));
  return Number.isFinite(frames) && frames > 0 ? frames : 0;
}
