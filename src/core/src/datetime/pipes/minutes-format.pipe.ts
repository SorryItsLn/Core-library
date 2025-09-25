import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatMinutes',
})
export class FormatMinutesPipe implements PipeTransform {
  transform(value: number): string {
    if (value < 60) return `${value} minutes`;

    const hours = Math.floor(value / 60);
    const remainingMinutes = value % 60;
    const result = `${hours} hour`;

    if (remainingMinutes > 0) {
      return `${result} ${remainingMinutes} minutes`;
    }

    return result;
  }
}
