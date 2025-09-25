import type { AbstractControl, ValidatorFn } from '@angular/forms'
import { FormGroup } from '@angular/forms'

import { assertString, isNull } from '../../common'
import type { ErrorsHandler } from '../types'

export const matchValidator = <T>(keys: (keyof T)[]): ValidatorFn => {
  return (formGroup: AbstractControl) => {
    if (!(formGroup instanceof FormGroup)) {
      console.warn(`FormGroup validator was applied to [${formGroup.constructor.name}]`)
      return null
    }
    const values = keys.map(key => {
      assertString(key)
      return formGroup.controls[key]
    })
    const match = values.every((value, index, array) =>
      index === 0
        ? value === array[1]
        : index === array.length - 1
          ? value === array[index - 1]
          : value === array[0],
    )
    return match ? null : { mismatch: true }
  }
}

export const matchDefaultErrorHandler: ErrorsHandler = () => {
  return { mismatch: 'Must match to each other' }
}

export const matchValidatorWithText = <T>(
  keys: (keyof T)[],
  errorsMessageHandler: ErrorsHandler,
): ValidatorFn => {
  return (control: AbstractControl) => {
    const validationResult = matchValidator(keys)(control)
    if (isNull(validationResult)) {
      return null
    }
    return errorsMessageHandler(validationResult)
  }
}
