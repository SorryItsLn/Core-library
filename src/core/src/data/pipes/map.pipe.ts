import type { PipeTransform } from '@angular/core'
import { Pipe } from '@angular/core'

@Pipe({
  name: 'map',
})
export class MapPipe implements PipeTransform {
  transform<K, V>(map: Map<K, V>): { key: K; value: V }[] {
    return [...map.entries()].map(([key, value]) => ({ key, value }))
  }
}
