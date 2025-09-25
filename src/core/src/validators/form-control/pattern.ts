import type { AbstractControl, ValidatorFn } from '@angular/forms'
import { Validators as AngularValidators } from '@angular/forms'

import { isNull } from '../../common'
import type { ErrorsHandler } from '../types'

export const patternValidator = AngularValidators.pattern

export const patternDefaultErrorHandler: ErrorsHandler = errors => {
  const { pattern } = errors
  const { requiredPattern, actualValue } = pattern
  return {
    pattern: `Required pattern: [${requiredPattern}], actual value: [${actualValue}]`,
  }
}

export const patternValidatorWithMessage =
  (pattern: string | RegExp, errorsMessageHandler: ErrorsHandler): ValidatorFn =>
  (control: AbstractControl) => {
    const validationResult = patternValidator(pattern)(control)
    if (isNull(validationResult)) {
      return null
    }
    return errorsMessageHandler(validationResult)
  }
