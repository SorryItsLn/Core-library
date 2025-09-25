export function hasDuplicates<T>(items: T[], comparator?: (a: T, b: T) => boolean): boolean {
  if (!comparator) {
    const seen = new Set<T>()
    for (const item of items) {
      if (seen.has(item)) {
        return true
      }
      seen.add(item)
    }
  } else {
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        if (comparator(items[i], items[j])) {
          return true
        }
      }
    }
  }
  return false
}
