import type { AbstractControl, ValidatorFn } from '@angular/forms'
import { Validators as AngularValidators } from '@angular/forms'

import { isNull } from '../../common'

export const requiredValidator = AngularValidators.required

export const requiredValidatorWithMessage = (errorMessage: string): ValidatorFn => {
  return (control: AbstractControl) => {
    const validationResult = requiredValidator(control)
    if (isNull(validationResult)) {
      return null
    }
    return { required: errorMessage }
  }
}
