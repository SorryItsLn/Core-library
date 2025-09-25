import { isArray, isBoolean, isDefined, isFile, isNumber, isObject, isString } from '../../common'
import type { FormDataParamsInputObject } from '../types'

export class FormDataParams {
  static fromObject(params: FormDataParamsInputObject): FormData {
    return objectToFormData(params)
  }
}

function objectToFormData(
  object: FormDataParamsInputObject,
  formData: FormData = new FormData(),
): FormData {
  for (const key in object) {
    if (!Object.prototype.hasOwnProperty.call(object, key)) continue
    const value = object[key]
    switch (true) {
      case !isDefined(value) || isBoolean(value) || isNumber(value):
        formData.append(key, String(value))
        break
      case isString(value):
        formData.append(key, value)
        break
      case isFile(value):
        formData.append(key, value, value.name)
        break
      case isArray(value):
        value.forEach(item => {
          objectToFormData({ [key]: item }, formData)
        })
        break
      case isObject(value):
        formData.append(key, JSON.stringify(value))
        break
      default:
        throw new Error(`Unhandled value type for transform [${key}]`)
    }
  }
  return formData
}
