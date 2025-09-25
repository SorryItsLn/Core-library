import type { AbstractControl, ValidatorFn } from '@angular/forms'
import { Validators as AngularValidators } from '@angular/forms'

import { isNull } from '../../common'
import type { ErrorsHandler } from '../types'

export const minLengthValidator = AngularValidators.minLength

export const minLengthDefaultErrorHandler: ErrorsHandler = errors => {
  const { minlength } = errors
  const { requiredLength, actualLength } = minlength
  return {
    minlength: `Minimum length: [${requiredLength}], actual length: [${actualLength}]`,
  }
}

export const minLengthValidatorWithMessage =
  (minlength: number, errorsMessageHandler: ErrorsHandler): ValidatorFn =>
  (control: AbstractControl) => {
    const validationResult = minLengthValidator(minlength)(control)
    if (isNull(validationResult)) {
      return null
    }
    return errorsMessageHandler(validationResult)
  }
