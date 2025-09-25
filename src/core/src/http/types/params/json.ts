import type { Params } from './params'

export type JSONParams = Params<JSONValue>

export type JSONValue = null | boolean | number | string | JSONValue[] | { [k: string]: JSONValue }
