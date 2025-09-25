import { Injectable, inject } from '@angular/core'
import { WA_NAVIGATOR } from '@ng-web-apis/common'
import { Observable, type Observer } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class Clipboard {
  private navigator = inject(WA_NAVIGATOR)

  getText(): Observable<string> {
    return new Observable((observer: Observer<string>) => {
      const readTextPromise = this.readText()
      readTextPromise.then((value: string) => {
        observer.next(value)
        observer.complete()
      })
      readTextPromise.catch(error => observer.error(error))
      readTextPromise.finally(() => observer.complete())
    })
  }

  private async readText(): Promise<string> {
    return await this.navigator.clipboard.readText()
  }
}
