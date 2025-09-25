import { ErrorCallback } from '../callback'
import { isString } from '../type-guards/primitive'

const defaultErrorCallback: ErrorCallback = (value: unknown) => {
  throw new TypeError(`Expected string, got: ${typeof value} (${value})`)
}

export function assertString(
  value: unknown,
  errorCallback: ErrorCallback = defaultErrorCallback,
): asserts value is string {
  if (!isString(value)) {
    errorCallback(value)
  }
}
