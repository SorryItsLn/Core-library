export type FormDataParamsInputObject = {
  [key: string]: FormDataValue | FormDataParamsInputObject
}

export type FormDataValue = undefined | null | boolean | number | string | File | FormDataValue[]
