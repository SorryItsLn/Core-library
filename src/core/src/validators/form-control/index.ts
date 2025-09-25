import type { ValidatorFn } from '@angular/forms';

import type { ErrorsHandler } from '../types';
import type { ComparisonFn } from './comparsion';
import { comparisonDefaultErrorHandler, comparisonValidatorWithMessage } from './comparsion';
import { constantCaseValidatorWithMessage } from './constant-case';
import { emailValidatorWithMessage } from './email';
import { matchDefaultErrorHandler, matchValidatorWithMessage } from './match';
import { maxDefaultErrorsHandler, maxValidatorWithMessage } from './max';
import { maxLengthDefaultErrorHandler, maxLengthValidatorWithMessage } from './max-length';
import { minDefaultErrorHandler, minValidatorWithMessage } from './min';
import { minLengthDefaultErrorHandler, minLengthValidatorWithMessage } from './min-length';
import { patternDefaultErrorHandler, patternValidatorWithMessage } from './pattern';
import { phoneValidatorWithMessage } from './phone';
import { requiredValidatorWithMessage } from './required';
import { requiredTrueValidatorWithMessage } from './required-true';
import { urlValidatorWithMessage } from './url';

export class Validators {
  static required(errorMessage?: string): ValidatorFn {
    errorMessage = errorMessage ?? 'shared.validators.required';
    return requiredValidatorWithMessage(errorMessage);
  }

  static requiredTrue(errorMessage?: string): ValidatorFn {
    errorMessage = errorMessage ?? 'shared.validators.required-true';
    return requiredTrueValidatorWithMessage(errorMessage);
  }

  static minLength(min: number, errorsMessageHandler?: ErrorsHandler): ValidatorFn {
    errorsMessageHandler = errorsMessageHandler ?? minLengthDefaultErrorHandler;
    return minLengthValidatorWithMessage(min, errorsMessageHandler);
  }

  static maxLength(max: number, errorsMessageHandler?: ErrorsHandler): ValidatorFn {
    errorsMessageHandler = errorsMessageHandler ?? maxLengthDefaultErrorHandler;
    return maxLengthValidatorWithMessage(max, errorsMessageHandler);
  }

  static min(min: number, errorsMessageHandler?: ErrorsHandler): ValidatorFn {
    errorsMessageHandler = errorsMessageHandler ?? minDefaultErrorHandler;
    return minValidatorWithMessage(min, errorsMessageHandler);
  }

  static max(max: number, errorsMessageHandler?: ErrorsHandler): ValidatorFn {
    errorsMessageHandler = errorsMessageHandler ?? maxDefaultErrorsHandler;
    return maxValidatorWithMessage(max, errorsMessageHandler);
  }

  static email(errorMessage?: string): ValidatorFn {
    errorMessage = errorMessage ?? 'shared.validators.email';
    return emailValidatorWithMessage(errorMessage);
  }

  static constantCase(errorMessage?: string): ValidatorFn {
    errorMessage = errorMessage ?? 'shared.validators.constant-case';
    return constantCaseValidatorWithMessage(errorMessage);
  }

  static url(errorMessage?: string): ValidatorFn {
    errorMessage = errorMessage ?? 'shared.validators.url';
    return urlValidatorWithMessage(errorMessage);
  }

  static phone(errorMessage?: string): ValidatorFn {
    return phoneValidatorWithMessage(errorMessage);
  }

  static pattern(pattern: string | RegExp, errorsMessageHandler?: ErrorsHandler): ValidatorFn {
    errorsMessageHandler = errorsMessageHandler ?? patternDefaultErrorHandler;
    return patternValidatorWithMessage(pattern, errorsMessageHandler);
  }

  static match<T>(key: keyof T & string, errorsMessageHandler?: ErrorsHandler): ValidatorFn {
    errorsMessageHandler = errorsMessageHandler ?? matchDefaultErrorHandler;
    return matchValidatorWithMessage(key, errorsMessageHandler);
  }

  static comparison<T>(
    key: keyof T & string,
    comparisonFn: ComparisonFn,
    errorsMessageHandler?: ErrorsHandler
  ): ValidatorFn {
    errorsMessageHandler = errorsMessageHandler ?? comparisonDefaultErrorHandler;
    return comparisonValidatorWithMessage(key, comparisonFn, errorsMessageHandler);
  }
}
