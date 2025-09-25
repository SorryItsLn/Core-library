import { Validators } from '..'
import { TestBed } from '@angular/core/testing'
import type { FormControl } from '@angular/forms'
import { FormBuilder, ReactiveFormsModule } from '@angular/forms'

describe('Phone Validator', () => {
  let formBuilder: FormBuilder
  let control: FormControl

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
    })

    formBuilder = TestBed.inject(FormBuilder)
    control = formBuilder.control('', [Validators.phone()])
  })
  describe('Should be invalid', () => {
    it('Invalid Code', () => {
      control.setValue('+9991234567')
      expect(control.valid).toBeFalsy()
    })
    it('Too shirt', () => {
      control.setValue('+7916123')
      expect(control.valid).toBeFalsy()
    })
    it('Too long', () => {
      control.setValue('+79161234567890123')
      expect(control.valid).toBeFalsy()
    })

    it('Invalid characters', () => {
      control.setValue('++7(916)ABC-45-67')
      expect(control.valid).toBeFalsy()
    })

    it('Invalid prefix', () => {
      control.setValue('00 44 20 1234 5678')
      expect(control.valid).toBeFalsy()
    })
  })
  describe('Should be valid', () => {
    it('USA', () => {
      control.setValue('+1 213 373 4253')
      expect(control.valid).toBeTruthy()
    })
    it('United Kingdom', () => {
      control.setValue('+44 20 7123 4567')
      expect(control.valid).toBeTruthy()
    })
    it('Germany', () => {
      control.setValue('+49 30 901820')
      expect(control.valid).toBeTruthy()
    })
    it('Japan', () => {
      control.setValue('+81 3 1234 5678')
      expect(control.valid).toBeTruthy()
    })
    it('Australia', () => {
      control.setValue('+61 2 1234 5678')
      expect(control.valid).toBeTruthy()
    })
    it('Brazil', () => {
      control.setValue('+55 11 98765 4321')
      expect(control.valid).toBeTruthy()
    })
    it('India', () => {
      control.setValue('+91 22 1234 5678')
      expect(control.valid).toBeTruthy()

      control.setValue('+91 12 3456 789')
      expect(control.valid).toBeTruthy()
    })
    it('South Africa', () => {
      control.setValue('+27 21 123 4567')
      expect(control.valid).toBeTruthy()
    })
  })
})
