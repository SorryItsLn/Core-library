import type { AbstractControl, ValidatorFn } from '@angular/forms'
import { Validators as AngularValidators } from '@angular/forms'

import { isNull } from '../../common'
import type { ErrorsHandler } from '../types'

export const minValidator = AngularValidators.min

export const minDefaultErrorHandler: ErrorsHandler = errors => {
  const { min: minError } = errors
  const { min, actual } = minError
  return { min: `Minimum value: [${min}], actual value: [${actual}]` }
}

export const minValidatorWithMessage =
  (min: number, errorsMessageHandler: ErrorsHandler): ValidatorFn =>
  (control: AbstractControl) => {
    const validationResult = minValidator(min)(control)
    if (isNull(validationResult)) {
      return null
    }
    return errorsMessageHandler(validationResult)
  }
