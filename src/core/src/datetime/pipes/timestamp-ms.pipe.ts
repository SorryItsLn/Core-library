import type { PipeTransform } from '@angular/core'
import { Pipe } from '@angular/core'

import type { Timestamp, TimestampMS } from '../types'
import { toTimestampMS } from '../utils'

@Pipe({
  name: 'timestampMS',
})
export class TimestampMSPipe implements PipeTransform {
  transform(timestamp: Timestamp): TimestampMS {
    return toTimestampMS(timestamp)
  }
}
