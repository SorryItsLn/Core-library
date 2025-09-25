export type ResourceOptions = ResourceSource & {
  head?: boolean
  onLoaded?: (resource: HTMLScriptElement, event: Event) => void
  onError?: (resource: HTMLScriptElement, event: string | Event) => void
}

type ResourceSource = InlineResource | ExternalResource

type InlineResource = {
  content: string
}

type ExternalResource = {
  src: string
}
