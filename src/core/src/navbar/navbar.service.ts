import { Injectable, TemplateRef, signal } from '@angular/core'

@Injectable({
  providedIn: 'root',
})
export class NavBarService {
  private title = signal<string | null>(null)
  private currentNavTemplate = signal<TemplateRef<unknown> | null>(null)

  get navTitle() {
    return this.title.asReadonly()
  }
  setNavTitle(title: string) {
    this.title.set(title)
  }

  get navTemplate() {
    return this.currentNavTemplate.asReadonly()
  }
  setNavTemplate(template: TemplateRef<unknown> | null) {
    this.currentNavTemplate.set(template)
  }
}
