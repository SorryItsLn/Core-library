import { Injectable, inject } from '@angular/core'
import { Provider } from '@angular/core'
import { Title } from '@angular/platform-browser'
import { RouterStateSnapshot, TitleStrategy } from '@angular/router'

import { NavBarService } from '../navbar.service'

@Injectable({
  providedIn: 'root',
})
class CustomTitleStrategy extends TitleStrategy {
  private navBarService = inject(NavBarService)

  constructor(private browserTitle: Title) {
    super()
  }

  override updateTitle(routerState: RouterStateSnapshot): void {
    const routeTitle = this.buildTitle(routerState)
    if (routeTitle) {
      this.navBarService.setNavTitle(routeTitle)
      this.browserTitle.setTitle(routeTitle)
    }
  }
}

export const CustomTitleStrategyProvider: Provider = {
  provide: TitleStrategy,
  useClass: CustomTitleStrategy,
}
