import { TestBed } from '@angular/core/testing'

import { CookieService } from '../../index'

describe('CookieService', () => {
  let cookie: CookieService

  beforeEach(() => {
    TestBed.configureTestingModule({})

    cookie = TestBed.inject(CookieService)
  })

  it('should be created', () => {
    expect(cookie).toBeInstanceOf(CookieService)
  })

  it('#set should sets correctly value in cookies and #get should return correct value', () => {
    cookie.set('key', 'value')
    const setValue = cookie.get('key')
    expect(setValue).toBe('value')
  })

  it("#check should return fact of cookie's existence", () => {
    cookie.set('key', 'value')
    expect(cookie.exists('key')).toBe(true)
    expect(cookie.exists('non-existing-key')).toBe(false)
  })

  it('#remove should remove cookie', () => {
    cookie.set('key', 'value')
    cookie.remove('key')
    expect(cookie.exists('key')).toBe(false)
  })
})
