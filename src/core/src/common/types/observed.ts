import type { Observable } from 'rxjs'

export type Observed<T> = T extends Observable<infer S> ? S : never
