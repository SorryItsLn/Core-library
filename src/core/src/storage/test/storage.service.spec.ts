import { TestBed } from '@angular/core/testing'

import { StorageService } from '../../index'

describe('StorageService', () => {
  let storage: StorageService

  beforeEach(() => {
    TestBed.configureTestingModule({})
    storage = TestBed.inject(StorageService)
  })

  it('#set/#get should sets correct value and gets correct value', () => {
    storage.set('null', null)
    storage.set('boolean', true)
    storage.set('number', 42)
    storage.set('string', 'value')
    storage.set('object', { name: 'John Doe', age: 42 })

    expect(storage.get('null')).toBe(null)
    expect(storage.get('boolean')).toBe(true)
    expect(storage.get('number')).toBe(42)
    expect(storage.get('string')).toBe('value')
    expect(storage.get('object')).toEqual({ name: 'John Doe', age: 42 })
  })

  it('#remove should remove key-value pair', () => {
    storage.set('key', 'value')
    storage.remove('key')
    expect(storage.get('key')).toBeNull()
  })

  it('#clear should remove all key-value pairs', () => {
    storage.set('key-a', 'value')
    storage.set('key-b', 'value')
    storage.clear()
    expect(storage.get('key-a') ?? storage.get('key-b')).toBeNull()
  })
})
