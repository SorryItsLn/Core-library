import { FormArray } from '@angular/forms'
import { tap } from 'rxjs'

//TODO: temporary solution
export const updaterChildFormArrayControls = (formControl: FormArray) => {
  return formControl.valueChanges.pipe(
    tap(() => {
      formControl.controls.forEach(group =>
        group.updateValueAndValidity({ emitEvent: false, onlySelf: true }),
      )
    }),
  )
}
