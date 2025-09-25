import { isString } from '../../../common'
import type { Phone } from '../phone'

export function isPhone(value: unknown): value is Phone {
  const PHONE_REGEXP = /^\+\d+/gim
  if (!isString(value)) {
    return false
  }
  return PHONE_REGEXP.test(value)
}
