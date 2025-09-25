export type Mandatory<Type> = {
  [Prop in keyof Type]-?: Type[Prop]
}
