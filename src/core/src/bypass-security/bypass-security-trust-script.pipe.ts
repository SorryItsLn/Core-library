import type { PipeTransform } from '@angular/core'
import { Pipe, inject } from '@angular/core'
import { DomSanitizer } from '@angular/platform-browser'

@Pipe({
  name: 'bypassSecurityTrustScript',
})
export class BypassSecurityTrustScriptPipe implements PipeTransform {
  private sanitizer = inject(DomSanitizer)

  transform(script: string) {
    return this.sanitizer.bypassSecurityTrustScript(script)
  }
}
