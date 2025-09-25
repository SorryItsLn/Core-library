import type { Timestamp, TimestampMS } from '../types'

export const toTimestamp = (ms: TimestampMS): Timestamp => ms / 1000
