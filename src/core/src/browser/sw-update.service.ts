import { Injectable, inject } from '@angular/core'
import { SwUpdate } from '@angular/service-worker'

@Injectable({
  providedIn: 'root',
  deps: [SwUpdate],
})
export class SwUpdateService {
  private swUpdate = inject(SwUpdate)

  get isServiceWorkerEnabled() {
    return this.swUpdate.isEnabled
  }

  async checkForUpdates() {
    return await this.swUpdate.checkForUpdate()
  }

  get versionUpdates$() {
    return this.swUpdate.versionUpdates
  }
}
