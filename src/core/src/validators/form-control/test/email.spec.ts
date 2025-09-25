import { TestBed } from '@angular/core/testing'
import type { FormControl } from '@angular/forms'
import { FormBuilder, ReactiveFormsModule } from '@angular/forms'

import { Validators } from '../index'

describe('Email Validator', () => {
  let formBuilder: FormBuilder
  let control: FormControl

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
    })

    formBuilder = TestBed.inject(FormBuilder)
    control = formBuilder.control('', [Validators.email()])
  })

  describe('Should be invalid', () => {
    it('Missing "@" Symbol', () => {
      control.setValue('emaildomain.com')
      expect(control.valid).toBeFalsy()
    })

    it('Missing Domain', () => {
      control.setValue('user@')
      expect(control.valid).toBeFalsy()
    })

    it('Missing Local Part', () => {
      control.setValue('@example.com')
      expect(control.valid).toBeFalsy()
    })

    it('Multiple "@" Symbols', () => {
      control.setValue('user@@example.com')
      expect(control.valid).toBeFalsy()
    })

    it('Spaces in Email', () => {
      control.setValue('user name@example.com')
      expect(control.valid).toBeFalsy()
      control.setValue('user@ example.com')
      expect(control.valid).toBeFalsy()
    })

    it('Special Characters Not Allowed', () => {
      control.setValue("user!#$%&'*+/=?^_{|}~@example.com")
      expect(control.valid).toBeFalsy()
    })

    // fixme: remove `.skip` make it work
    it.skip('Consecutive Dots in Local Part', () => {
      control.setValue('user..name@example.com')
      expect(control.valid).toBeFalsy()
    })

    it('Consecutive Dots in Domain Part', () => {
      control.setValue('user@example..com')
      expect(control.valid).toBeFalsy()
    })

    // fixme: remove `.skip` make it work
    it.skip('Invalid Top-Level Domain (TLD)', () => {
      control.setValue('user@example.c')
      expect(control.valid).toBeFalsy()
      control.setValue('user@example.123')
      expect(control.valid).toBeFalsy()
    })

    it('TLD Missing', () => {
      control.setValue('user@example.')
      expect(control.valid).toBeFalsy()
    })

    it('Invalid Characters in Domain', () => {
      control.setValue('user@example_domain.com')
      control.setValue('user@example#domain.com')
      expect(control.valid).toBeFalsy()
    })

    // fixme: remove `.skip` make it work
    it.skip('Starting or Ending with Special Characters', () => {
      control.setValue('-username@example.com')
      expect(control.valid).toBeFalsy()
      control.setValue('username-@example.com')
      expect(control.valid).toBeFalsy()
      control.setValue('username@-example.com')
      expect(control.valid).toBeFalsy()
      control.setValue('username@example-.com')
      expect(control.valid).toBeFalsy()
    })
  })

  describe('Should be valid', () => {
    it('Basic Format', () => {
      control.setValue('user@example.com')
      expect(control.valid).toBeTruthy()
    })

    it('Subdomain Inclusion', () => {
      control.setValue('user@mail.example.com')
      expect(control.valid).toBeTruthy()
    })

    it('With Dots in Local Part', () => {
      control.setValue('user.name@example.com')
      expect(control.valid).toBeTruthy()
      control.setValue('one.two.three@example.com')
      expect(control.valid).toBeTruthy()
      control.setValue('one.two.three.four@example.com')
      expect(control.valid).toBeTruthy()
    })

    it('With Numbers in Local Part', () => {
      control.setValue('user123@example.com')
      expect(control.valid).toBeTruthy()
    })

    it('With Plus Sign for Aliasing', () => {
      control.setValue('user+alias@example.com')
      expect(control.valid).toBeTruthy()
      control.setValue('user+alias+alias2@example.com')
      expect(control.valid).toBeTruthy()
    })

    it('With Hyphens and Underscores', () => {
      control.setValue('user-name@example.com')
      expect(control.valid).toBeTruthy()
      control.setValue('user_name@example.com')
      expect(control.valid).toBeTruthy()
    })

    it('Longer Domain Names', () => {
      control.setValue('user@subdomain.example.edu.com')
      expect(control.valid).toBeTruthy()
    })

    it('Numeric Domains', () => {
      control.setValue('user@1234567890.com')
      expect(control.valid).toBeTruthy()
    })

    it('Using Different TLDs', () => {
      control.setValue('user@example.org')
      expect(control.valid).toBeTruthy()
      control.setValue('user@example.net')
      expect(control.valid).toBeTruthy()
      control.setValue('user@example.info')
      expect(control.valid).toBeTruthy()
      control.setValue('user@example.ru')
      expect(control.valid).toBeTruthy()
    })

    it('Short Local Part with Valid Domain', () => {
      control.setValue('x@y.z')
      expect(control.valid).toBeTruthy()
    })
  })

  describe('Should be pass found bugs', () => {
    it('Alla', () => {
      control.setValue('ponomareva.alla.2020@gmail.com')
      expect(control.valid).toBeTruthy()
    })

    it('Andreu', () => {
      control.setValue('andreu@multi.dev')
      expect(control.valid).toBeTruthy()
    })
  })
})
