/** Returns a new array with the elements in random order (Fisher–Yates-lite via random keys). */
export default function shuffle<T>(array: readonly T[]): T[] {
  return array
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
}
