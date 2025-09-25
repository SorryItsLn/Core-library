export type KeysToSnakeCase<T> =
  T extends Record<string, unknown>
    ? { [K in keyof T as CamelToSnakeCase<K>]: KeysToSnakeCase<T[K]> }
    : T extends (infer U)[]
      ? KeysToSnakeCase<U>[]
      : T

type CamelToSnakeCase<S> = S extends `${infer T}${infer U}`
  ? `${T extends Capitalize<T> ? '_' : ''}${Lowercase<T>}${CamelToSnakeCase<U>}`
  : S
