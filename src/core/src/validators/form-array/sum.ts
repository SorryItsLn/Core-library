import type { AbstractControl, ValidatorFn } from '@angular/forms';
import { FormArray } from '@angular/forms';

import { isNull } from '../../common';
import type { ErrorsHandler, ValueExtractor } from '../types';

export const sumDefaultErrorHandler: ErrorsHandler = (errors) => {
  const { sum } = errors;
  const { required, actual } = sum;
  return { sum: `required-${required}, total-${actual}` };
};

export const sumValidator = <T>(total: number, valueExtractor: ValueExtractor<T, number>) => {
  return (formArray: AbstractControl) => {
    if (!(formArray instanceof FormArray)) {
      console.warn(`FormArray validator was applied to [${formArray.constructor.name}]`);
      return null;
    }
    const { controls } = formArray;
    const sum = controls.reduce((acc, currentControl) => {
      const value = valueExtractor(currentControl);
      return (acc += value);
    }, 0);
    return sum === total ? null : { sum: { required: total, actual: sum } };
  };
};

export const sumValidatorWithMessage =
  <T>(
    total: number,
    valueExtractor: ValueExtractor<T, number>,
    errorsMessageHandler: ErrorsHandler
  ): ValidatorFn =>
  (control: AbstractControl) => {
    const validationResult = sumValidator(total, valueExtractor)(control);
    if (isNull(validationResult)) {
      return null;
    }
    return errorsMessageHandler(validationResult);
  };
