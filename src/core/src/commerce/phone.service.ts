import { Injectable } from '@angular/core'
import type { NumberFound } from 'libphonenumber-js'
import { findPhoneNumbersInText } from 'libphonenumber-js'

@Injectable({
  providedIn: 'root',
})
export class PhoneService {
  parsePhones(input: string): NumberFound[] {
    return findPhoneNumbersInText(input)
  }
}
