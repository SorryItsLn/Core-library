import { ErrorCallback, isDefined } from '../../index'

const defaultErrorCallback: ErrorCallback = (value: unknown) => {
  throw new TypeError(`Expected defined value, got: ${typeof value} (${value})`)
}

export function assertDefined<T>(
  value: T,
  errorCallback: ErrorCallback = defaultErrorCallback,
): asserts value is NonNullable<T> {
  if (!isDefined(value)) {
    errorCallback(value)
  }
}
