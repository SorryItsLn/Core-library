import type { PipeTransform } from '@angular/core'
import { Pipe, inject } from '@angular/core'
import { DomSanitizer } from '@angular/platform-browser'

@Pipe({
  name: 'bypassSecurityTrustStyle',
})
export class BypassSecurityTrustStylePipe implements PipeTransform {
  private sanitizer = inject(DomSanitizer)

  transform(style: string) {
    return this.sanitizer.bypassSecurityTrustStyle(style)
  }
}
