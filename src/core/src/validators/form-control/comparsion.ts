import type { AbstractControl, ValidatorFn } from '@angular/forms';

import { isNull } from '../../common';
import type { ErrorsHandler } from '../types';

export type ComparisonFn = (a: AbstractControl['value'], b: AbstractControl['value']) => boolean;

export const comparisonValidator = <T>(
  key: keyof T & string,
  comparisonFn: ComparisonFn
): ValidatorFn => {
  return (control: AbstractControl) => {
    const parentControl = control.parent;
    if (isNull(parentControl)) {
      return null;
    }
    const siblingControl = parentControl.get(key);
    if (isNull(siblingControl)) {
      return null;
    }
    return comparisonFn(control.value, siblingControl.value)
      ? null
      : { comparison: { relative: key } };
  };
};

export const comparisonDefaultErrorHandler: ErrorsHandler = (errors) => {
  const { comparison } = errors;
  const { relative } = comparison;
  return { comparison: relative };
};

export const comparisonValidatorWithMessage = <T>(
  key: keyof T & string,
  comparisonFn: ComparisonFn,
  errorsMessageHandler: ErrorsHandler
): ValidatorFn => {
  return (control: AbstractControl) => {
    const validationResult = comparisonValidator(key, comparisonFn)(control);
    if (isNull(validationResult)) {
      return null;
    }
    return errorsMessageHandler(validationResult);
  };
};
