import type { AbstractControl, ValidatorFn } from '@angular/forms'
import { Validators as AngularValidators } from '@angular/forms'

import { isNull } from '../../common'
import type { ErrorsHandler } from '../types'

export const maxLengthValidator = AngularValidators.maxLength

export const maxLengthDefaultErrorHandler: ErrorsHandler = errors => {
  const { maxlength } = errors
  const { requiredLength, actualLength } = maxlength
  return {
    maxlength: `Maximum length: [${requiredLength}], actual length: [${actualLength}]`,
  }
}

export const maxLengthValidatorWithMessage =
  (maxlength: number, errorsMessageHandler: ErrorsHandler): ValidatorFn =>
  (control: AbstractControl) => {
    const validationResult = maxLengthValidator(maxlength)(control)
    if (isNull(validationResult)) {
      return null
    }
    return errorsMessageHandler(validationResult)
  }
