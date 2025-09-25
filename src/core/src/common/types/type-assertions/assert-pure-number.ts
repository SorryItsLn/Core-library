import { ErrorCallback } from '../callback'
import { isPureNumber } from '../type-guards/primitive'

const defaultErrorCallback: ErrorCallback = (value: unknown) => {
  throw new TypeError(`Expected pure number, got: ${typeof value} (${value})`)
}

export function assertPureNumber(
  value: unknown,
  errorCallback: ErrorCallback = defaultErrorCallback,
): asserts value is number {
  if (!isPureNumber(value)) {
    errorCallback(value)
  }
}
