import type { PipeTransform } from '@angular/core'
import { Pipe, inject } from '@angular/core'
import { DomSanitizer } from '@angular/platform-browser'

@Pipe({
  name: 'bypassSecurityTrustResourceUrl',
})
export class BypassSecurityTrustResourceUrlPipe implements PipeTransform {
  private sanitizer = inject(DomSanitizer)

  transform(resourceUrl: string) {
    return this.sanitizer.bypassSecurityTrustResourceUrl(resourceUrl)
  }
}
