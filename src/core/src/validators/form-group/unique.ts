import type { AbstractControl, ValidatorFn } from '@angular/forms';
import { FormArray, FormGroup } from '@angular/forms';

import { isNull } from '../../common';
import type { ErrorsHandler, ValueExtractor } from '../types';

export const uniqueValidator = <I, O = unknown>(valueExtractor: ValueExtractor<I, O>) => {
  return (formGroup: AbstractControl) => {
    if (!(formGroup instanceof FormGroup)) {
      console.warn(`FormGroup validator was applied to [${formGroup.constructor.name}]`);
      return null;
    }
    const parentControl = formGroup.parent;
    if (isNull(parentControl)) {
      return null;
    }
    if (!(parentControl instanceof FormArray)) {
      return null;
    }
    const { controls } = parentControl;
    const siblingControls = controls.filter((ctrl) => ctrl !== formGroup);
    const value = valueExtractor(formGroup);
    const sameValues = siblingControls.filter((ctrl) => valueExtractor(ctrl) === value);
    if (sameValues.length === 0) {
      return null;
    }
    return { nonUnique: { sameValuesCount: sameValues.length } };
  };
};

export const uniqueDefaultErrorHandler: ErrorsHandler = (errors) => {
  return {
    nonUnique: errors,
  };
};

export const uniqueValidatorWithMessage =
  <I, O = unknown>(
    valueExtractor: ValueExtractor<I, O>,
    errorsMessageHandler: ErrorsHandler
  ): ValidatorFn =>
  (control: AbstractControl) => {
    const validationResult = uniqueValidator(valueExtractor)(control);
    if (isNull(validationResult)) {
      return null;
    }
    return errorsMessageHandler(validationResult);
  };
