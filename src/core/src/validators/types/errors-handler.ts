import type { ValidationErrors } from '@angular/forms'

export type ErrorsHandler = (errors: ValidationErrors) => ValidationErrors
