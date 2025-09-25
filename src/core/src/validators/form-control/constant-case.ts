import type { AbstractControl, ValidatorFn } from '@angular/forms'

import { isNull } from '../../common'

export const constantCaseValidator: ValidatorFn = control => {
  const REGEXP_ROLE = new RegExp(/^[A-Z0-9_]+$/, 'g')
  return REGEXP_ROLE.test(control.value) ? null : { constantCase: true }
}

export const constantCaseValidatorWithMessage = (errorMessage: string): ValidatorFn => {
  return (control: AbstractControl) => {
    const validationResult = constantCaseValidator(control)
    if (isNull(validationResult)) {
      return null
    }
    return { constantCase: errorMessage }
  }
}
