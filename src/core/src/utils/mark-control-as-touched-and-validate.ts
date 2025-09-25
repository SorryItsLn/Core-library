import type { AbstractControl } from '@angular/forms'
import { FormArray, FormGroup } from '@angular/forms'

// SOURCE: @taiga-ui/cdk/utils/miscellaneous/mark-control-as-touched-and-validate.ts
export function markControlAsTouchedAndValidate<TValue, TRowValue extends TValue = TValue>(
  control: AbstractControl<TValue, TRowValue>,
): void {
  if (control instanceof FormArray) {
    control.controls.forEach(nestedControl => {
      markControlAsTouchedAndValidate(nestedControl)
    })
  }

  if (control instanceof FormGroup) {
    Object.values(control.controls).forEach(nestedControl => {
      markControlAsTouchedAndValidate(nestedControl)
    })
  }

  control.markAsTouched()
  control.updateValueAndValidity()
}
