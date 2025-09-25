import { ErrorCallback } from '../callback'
import { isNumber } from '../type-guards/primitive'

const defaultErrorCallback: ErrorCallback = (value: unknown) => {
  throw new TypeError(`Expected number, got: ${typeof value} (${value})`)
}

export function assertNumber(
  value: unknown,
  errorCallback: ErrorCallback = defaultErrorCallback,
): asserts value is number {
  if (!isNumber(value)) {
    errorCallback(value)
  }
}
