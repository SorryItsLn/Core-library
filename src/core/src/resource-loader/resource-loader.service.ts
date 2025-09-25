import { DOCUMENT } from '@angular/common'
import { Injectable, Renderer2, RendererFactory2, inject } from '@angular/core'
import { WA_WINDOW } from '@ng-web-apis/common'

import type { ResourceHandler, ResourceOptions } from './types'

@Injectable({
  providedIn: 'root',
})
export class ResourceLoaderService {
  private readonly document = inject(DOCUMENT)
  private readonly wa_window = inject(WA_WINDOW)
  private renderer2: Renderer2
  private loadedResources = new Set<HTMLScriptElement>()

  /**
   * In accordance with the constraints of strict injection of {@link Renderer2}, which is permitted solely within [Components]{@link Component}, the {@link ResourceLoaderService} employs {@link RendererFactory2} to manage custom rendering processes
   *
   * @see Component
   * @see Renderer2
   * @see RendererFactory2
   */
  constructor() {
    const rendererFactory = inject(RendererFactory2)
    this.renderer2 = rendererFactory.createRenderer(this.document.body, null)
  }

  private get body(): HTMLBodyElement {
    return this.document.body as HTMLBodyElement
  }

  private get head(): HTMLHeadElement {
    return this.document.head
  }

  get window() {
    return this.wa_window
  }

  append(options: ResourceOptions): ResourceHandler {
    const script: HTMLScriptElement = this.renderer2.createElement('script')
    switch (true) {
      case 'src' in options:
        script.src = options.src
        break
      case 'content' in options:
        script.text = options.content
        break
      default:
        throw new Error(`Payload of resource must be implemented`)
    }
    if (options.onLoaded) {
      script.onload = event => options.onLoaded?.(script, event)
    }
    if (options.onError) {
      script.onerror = event => options.onError?.(script, event)
    }
    const parentElement = options.head ? this.head : this.body
    this.renderer2.appendChild(parentElement, script)
    this.loadedResources.add(script)
    return {
      deleteResource: () => this.renderer2.removeChild(this.head, script),
    }
  }

  isExistInWindow<T>(property: string, window: Window = this.window): window is Window & T {
    return property in window
  }

  removeAllLoadedResources(): void {
    this.loadedResources.forEach(resource => {
      this.renderer2.removeChild(this.head, resource)
    })
  }
}
