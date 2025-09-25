import type { PipeTransform } from '@angular/core'
import { Pipe, inject } from '@angular/core'
import { DomSanitizer } from '@angular/platform-browser'

@Pipe({
  name: 'bypassSecurityTrustUrl',
})
export class BypassSecurityTrustUrlPipe implements PipeTransform {
  private sanitizer = inject(DomSanitizer)

  transform(url: string) {
    return this.sanitizer.bypassSecurityTrustUrl(url)
  }
}
