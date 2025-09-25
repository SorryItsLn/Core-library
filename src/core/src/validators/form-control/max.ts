import type { AbstractControl, ValidatorFn } from '@angular/forms'
import { Validators as AngularValidators } from '@angular/forms'

import { isNull } from '../../common'
import type { ErrorsHandler } from '../types'

export const maxValidator = AngularValidators.max

export const maxDefaultErrorsHandler: ErrorsHandler = errors => {
  const { max: minError } = errors
  const { max, actual } = minError
  return { max: `Maximum value: [${max}], actual value: [${actual}]` }
}

export const maxValidatorWithMessage =
  (max: number, errorsMessageHandler: ErrorsHandler): ValidatorFn =>
  (control: AbstractControl) => {
    const validationResult = maxValidator(max)(control)
    if (isNull(validationResult)) {
      return null
    }
    return errorsMessageHandler(validationResult)
  }
