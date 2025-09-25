import { InjectionToken } from '@angular/core'

import type { HttpErrorHandler } from '../types'

export const HTTP_ERROR_HANDLER = new InjectionToken<HttpErrorHandler>('HTTP_ERROR_HANDLER')
