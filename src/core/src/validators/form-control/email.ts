import type { AbstractControl, ValidatorFn } from '@angular/forms'

import { isNull } from '../../common'

export const emailValidator: ValidatorFn = control => {
  const REGEXP_EMAIL = /^[\w\d.+_-]+@[\w\d-]+(?:\.[\w\d-]+)*$/
  return REGEXP_EMAIL.test(control.value) ? null : { email: true }
}

export const emailValidatorWithMessage = (errorMessage: string): ValidatorFn => {
  return (control: AbstractControl) => {
    const validationResult = emailValidator(control)
    if (isNull(validationResult)) {
      return null
    }
    return { email: errorMessage }
  }
}
