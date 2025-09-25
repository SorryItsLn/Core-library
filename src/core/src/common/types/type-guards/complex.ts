import { isPrimitive } from './primitive'

export function isObject(value: unknown): value is object {
  return !isPrimitive(value)
}

export function isArray<T>(value: unknown): value is T[] {
  return Array.isArray(value)
}
