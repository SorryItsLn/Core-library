export type FoundDuplicate<T> = {
  item: T
  count: number
}

export function findDuplicates<T>(
  items: T[],
  comparator?: (a: T, b: T) => boolean,
): FoundDuplicate<T>[] {
  const duplicatesMap = new Map<T, number>()
  if (!comparator) {
    const seen = new Set<T>()
    for (const item of items) {
      if (seen.has(item)) {
        duplicatesMap.set(item, (duplicatesMap.get(item) || 1) + 1)
      } else {
        seen.add(item)
      }
    }
  } else {
    const seen: T[] = []
    for (const item of items) {
      const existingIndex = seen.findIndex(seenItem => comparator(seenItem, item))
      if (existingIndex !== -1) {
        const existingItem = seen[existingIndex]
        duplicatesMap.set(existingItem, (duplicatesMap.get(existingItem) || 1) + 1)
      } else {
        seen.push(item)
      }
    }
  }
  return Array.from(duplicatesMap.entries()).map(([item, count]) => ({
    item,
    count,
  }))
}
