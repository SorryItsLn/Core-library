export type TransformFn<I, O> = (value: I) => O

export const withImplicitDefault =
  <T>(defaultValue: T): TransformFn<T | '', T> =>
  (value: T | ''): T =>
    value === '' ? defaultValue : value
