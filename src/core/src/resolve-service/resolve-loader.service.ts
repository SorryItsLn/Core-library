import { Injectable, inject, signal } from '@angular/core'
import {
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  ResolveStart,
  Router,
  RouterEvent,
} from '@angular/router'
import { debounceTime } from 'rxjs'

import { isObject } from '../common'

@Injectable({
  providedIn: 'root',
})
export class ResolveLoaderService {
  private router = inject(Router)
  private _routingLoading = signal(false)

  get routingLoading() {
    return this._routingLoading.asReadonly()
  }

  setLoading(boolean: boolean) {
    this._routingLoading.update(() => boolean)
  }

  private isRouterEvent(value: unknown): value is RouterEvent {
    if (!isObject(value)) return false
    return 'id' in value
  }

  constructor() {
    this.router.events.pipe(debounceTime(100)).subscribe(routerEvent => {
      if (this.isRouterEvent(routerEvent)) {
        this.checkRouterEvent(routerEvent)
      }
    })
  }

  private checkRouterEvent(routerEvent: RouterEvent): void {
    if (routerEvent instanceof ResolveStart) {
      this._routingLoading.set(true)
    } else if (
      routerEvent instanceof NavigationEnd ||
      routerEvent instanceof NavigationCancel ||
      routerEvent instanceof NavigationError
    ) {
      this._routingLoading.set(false)
    }
  }
}
