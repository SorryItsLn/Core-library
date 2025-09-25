import type { AbstractControl, ValidatorFn } from '@angular/forms'
import { Validators as AngularValidators } from '@angular/forms'

import { isNull } from '../../common'

export const requiredTrueValidator = AngularValidators.requiredTrue

export const requiredTrueValidatorWithMessage =
  (errorMessage: string): ValidatorFn =>
  (control: AbstractControl) => {
    const validationResult = requiredTrueValidator(control)
    if (isNull(validationResult)) {
      return null
    }
    return { requiredTrue: errorMessage }
  }
