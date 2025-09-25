import { formatDate } from '@angular/common';
import type { PipeTransform } from '@angular/core';
import { LOCALE_ID, Pipe, inject } from '@angular/core';
import type { TimestampMS } from '../types';

export type LocaleId = 'en' | 'ru';

const localeFormat: Record<LocaleId, string> = {
  ru: 'dd.MM.yy, HH:mm:ss',
  en: 'M/d/yy, h:mm:ss a',
};

@Pipe({
  name: 'dateWithTime',
})
export class DateWithTimePipe implements PipeTransform {
  private readonly localeId = inject<LocaleId>(LOCALE_ID);

  transform(value: TimestampMS | string | Date): string {
    return formatDate(value, localeFormat[this.localeId], this.localeId);
  }
}
