import { Pipe, PipeTransform } from '@angular/core'

@Pipe({
  name: 'toMap',
})
export class ToMapPipe implements PipeTransform {
  transform<V, K extends keyof V>(array: V[] | null = [], key: K): Map<V[K], V> {
    return new Map<V[K], V>(array?.map(val => [val[key], val]))
  }
}
