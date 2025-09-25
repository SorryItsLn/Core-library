import type { AbstractControl, ValidatorFn } from '@angular/forms'

import { isNull } from '../../common'

export const urlValidator: ValidatorFn = control => {
  const REGEXP_URL = /^(https?:\/\/)?(localhost|([^/]+\.[^/.:]{2,63}))(:\d{1,5})?(\/[^/]*)*$/i
  return REGEXP_URL.test(control.value) ? null : { url: true }
}

export const urlValidatorWithMessage = (errorMessage: string): ValidatorFn => {
  return (control: AbstractControl) => {
    const validationResult = urlValidator(control)
    if (isNull(validationResult)) {
      return null
    }
    return { url: errorMessage }
  }
}
