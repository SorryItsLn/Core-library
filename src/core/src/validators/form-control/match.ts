import type { AbstractControl, ValidatorFn } from '@angular/forms'

import { isNull } from '../../common'
import type { ErrorsHandler } from '../types'

export const matchValidator = <T>(key: keyof T & string): ValidatorFn => {
  return (control: AbstractControl) => {
    const parentControl = control.parent
    if (isNull(parentControl)) {
      return null
    }
    const siblingControl = parentControl.get(key)
    if (isNull(siblingControl)) {
      return null
    }
    return control.value === siblingControl.value ? null : { mismatch: { mismatchField: key } }
  }
}

export const matchDefaultErrorHandler: ErrorsHandler = errors => {
  const { mismatch } = errors
  const { mismatchField } = mismatch
  return { mismatch: `Must match to «${mismatchField}» field` }
}

export const matchValidatorWithMessage = <T>(
  key: keyof T & string,
  errorsMessageHandler: ErrorsHandler,
): ValidatorFn => {
  return (control: AbstractControl) => {
    const validationResult = matchValidator(key)(control)
    if (isNull(validationResult)) {
      return null
    }
    return errorsMessageHandler(validationResult)
  }
}
