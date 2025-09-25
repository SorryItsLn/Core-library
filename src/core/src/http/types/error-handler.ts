import { HttpErrorResponse } from '@angular/common/http'

export type HttpErrorHandler = (error: HttpErrorResponse) => void
