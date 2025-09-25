import type { Signal } from '@angular/core'

export type StateSetter<S> = {
  readonly [Property in keyof S as `set${Capitalize<Property & string>}`]?: (
    value: S[Property],
  ) => void
}

export type StateGetter<S> = {
  readonly [Property in keyof S as `${Uncapitalize<Property & string>}`]:
    | null
    | S[Property]
    | Signal<S[Property] | null>
}

export type StateCleaner<S> = {
  readonly [Property in keyof S as `reset${Capitalize<Property & string>}`]?: () => void
}

export type StateManager<State> = StateGetter<State> & StateSetter<State> & StateCleaner<State>
