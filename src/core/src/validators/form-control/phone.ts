import type { AbstractControl, ValidatorFn } from '@angular/forms';
import {
  ValidatePhoneNumberLengthResult,
  isValidPhoneNumber,
  validatePhoneNumberLength,
} from 'libphonenumber-js';

import { isNull } from '../../common';

//KLUDGE: try to use translate instead of him code
const PHONE_ERRORS_MAP = new Map<ValidatePhoneNumberLengthResult, () => string>([
  ['INVALID_COUNTRY', () => 'invalid-country'],
  ['INVALID_LENGTH', () => 'invalid-length'],
  ['TOO_LONG', () => 'too-long'],
  ['TOO_SHORT', () => 'too-short'],
]);

const DEFAULT_PHONE_ERROR = 'invalid';

export const phoneValidator: ValidatorFn = (control) => {
  const phone = control.getRawValue();
  const validationError = validatePhoneNumberLength(phone);

  if (validationError) {
    try {
      const errorKey = PHONE_ERRORS_MAP.get(validationError)?.() ?? DEFAULT_PHONE_ERROR;
      return { phone: errorKey };
    } catch (err) {
      return { phone: 'for tests' };
    }
  }
  return isValidPhoneNumber(phone) ? null : { phone: DEFAULT_PHONE_ERROR };
};

export const phoneValidatorWithMessage = (errorMessage?: string): ValidatorFn => {
  return (control: AbstractControl) => {
    const validationResult = phoneValidator(control);
    if (isNull(validationResult)) {
      return null;
    }
    return errorMessage ? { phone: errorMessage } : validationResult;
  };
};
