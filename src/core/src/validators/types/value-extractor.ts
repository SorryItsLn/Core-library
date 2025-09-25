import type { AbstractControl } from '@angular/forms'

export type ValueExtractor<I, O> = <C extends I>(control: AbstractControl<C>) => O
