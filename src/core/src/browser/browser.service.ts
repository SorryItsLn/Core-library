import { DOCUMENT } from '@angular/common'
import { Injectable, inject } from '@angular/core'
import { WA_LOCATION, WA_WINDOW } from '@ng-web-apis/common'

@Injectable({
  providedIn: 'root',
  deps: [DOCUMENT, WA_LOCATION, WA_WINDOW],
})
export class BrowserService {
  readonly document = inject(DOCUMENT)
  readonly location = inject(WA_LOCATION)
  readonly window = inject(WA_WINDOW)

  reloadBrowser(): void {
    this.location.reload()
  }
}
