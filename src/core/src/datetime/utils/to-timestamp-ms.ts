import type { Timestamp, TimestampMS } from '../types'

export const toTimestampMS = (timestamp: Timestamp): TimestampMS => timestamp * 1000
