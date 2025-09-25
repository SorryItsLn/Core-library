import type { ValidatorFn } from '@angular/forms'

import type { ErrorsHandler, ValueExtractor } from '../types'
import { matchDefaultErrorHandler, matchValidatorWithText } from './match'
import { uniqueDefaultErrorHandler, uniqueValidatorWithMessage } from './unique'

export class GroupValidators {
  static match<T>(keys: (keyof T)[], errorsMessageHandler?: ErrorsHandler): ValidatorFn {
    errorsMessageHandler = errorsMessageHandler ?? matchDefaultErrorHandler
    return matchValidatorWithText(keys, errorsMessageHandler)
  }

  static unique<I, O = unknown>(
    valueExtractor: ValueExtractor<I, O>,
    errorsMessageHandler?: ErrorsHandler,
  ): ValidatorFn {
    errorsMessageHandler = errorsMessageHandler ?? uniqueDefaultErrorHandler
    return uniqueValidatorWithMessage(valueExtractor, errorsMessageHandler)
  }
}
