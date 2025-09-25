import type { PipeTransform } from '@angular/core'
import { Pipe } from '@angular/core'

import type { Timestamp, TimestampMS } from '../types'
import { toTimestamp } from '../utils'

@Pipe({
  name: 'timestamp',
})
export class TimestampPipe implements PipeTransform {
  transform(timestampMS: TimestampMS): Timestamp {
    return toTimestamp(timestampMS)
  }
}
