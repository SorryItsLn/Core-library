import type { Params } from './params'

export type QueryParams = Params<QueryValue | QueryValue[]>

export type QueryValue = string | number | boolean
