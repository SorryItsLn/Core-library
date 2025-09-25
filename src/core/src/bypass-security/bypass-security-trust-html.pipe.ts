import type { PipeTransform } from '@angular/core'
import { Pipe, inject } from '@angular/core'
import { DomSanitizer } from '@angular/platform-browser'

@Pipe({
  name: 'bypassSecurityTrustHtml',
})
export class BypassSecurityTrustHtmlPipe implements PipeTransform {
  private sanitizer = inject(DomSanitizer)

  transform(html: string) {
    return this.sanitizer.bypassSecurityTrustHtml(html)
  }
}
