import type { ErrorsHandler, ValueExtractor } from '../types'
import { sumDefaultErrorHandler, sumValidatorWithMessage } from './sum'
import { uniqueValidatorWithMessage } from './unique'

export class ArrayValidators {
  static sum<T>(
    total: number,
    valueExtractor: ValueExtractor<T, number>,
    errorsMessageHandler?: ErrorsHandler,
  ) {
    // TODO: make @valueExtractor optional (create defaultValueExtractor)
    errorsMessageHandler = errorsMessageHandler ?? sumDefaultErrorHandler
    return sumValidatorWithMessage(total, valueExtractor, errorsMessageHandler)
  }

  static unique<I, O = unknown>(getUniqueness: (item: I) => O, errorMessage?: string) {
    errorMessage = errorMessage ?? 'Has duplicated values'
    return uniqueValidatorWithMessage(getUniqueness, errorMessage)
  }
}
