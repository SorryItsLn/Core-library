import { formatDate } from '@angular/common';
import type { PipeTransform } from '@angular/core';
import { LOCALE_ID, Pipe, inject } from '@angular/core';

import { isNumber, isString } from '../../common';

export type LocaleId = 'en' | 'ru';

@Pipe({
  name: 'duration',
})
export class DurationPipe implements PipeTransform {
  private readonly localeId = inject<LocaleId>(LOCALE_ID);

  transform(value: number | string | Date): string {
    switch (true) {
      case isNumber(value):
      case isString(value):
        value = new Date(value);
        break;
    }
    return formatDate(value, 'HH:mm:ss', this.localeId, 'UTC');
  }
}
