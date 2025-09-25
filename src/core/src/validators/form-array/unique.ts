import type { AbstractControl } from '@angular/forms'
import { FormArray } from '@angular/forms'

import { isNull } from '../../common'
import { hasDuplicates } from '../../utils/has-duplicates'

export const uniqueValidator = <T, O>(getUniqueness: (item: T) => O) => {
  return (formArray: AbstractControl) => {
    if (!(formArray instanceof FormArray)) {
      console.warn(`FormArray validator was applied to [${formArray.constructor.name}]`)
      return null
    }
    const { controls } = formArray
    const values = controls.map(control => getUniqueness(control.value))
    const nonUnique = hasDuplicates(values)
    if (nonUnique) {
      return { nonUnique: true }
    }
    return null
  }
}

export const uniqueValidatorWithMessage = <T, O>(
  getUniqueness: (item: T) => O,
  errorMessage: string,
) => {
  return (control: AbstractControl) => {
    const validationResult = uniqueValidator(getUniqueness)(control)
    if (isNull(validationResult)) {
      return null
    }
    return { unique: errorMessage }
  }
}
