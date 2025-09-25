import { Injectable } from '@angular/core'

import type { Timezone } from './types'

@Injectable({
  providedIn: 'root',
})
export class DateTimeService {
  getTimezonesList(): Timezone[] {
    return Intl.supportedValuesOf('timeZone').concat('UTC') as Timezone[]
  }

  getCurrentTimeZone(): Timezone {
    return Intl.DateTimeFormat().resolvedOptions().timeZone as Timezone
  }
}
