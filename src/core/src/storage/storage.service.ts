import { Injectable, inject } from '@angular/core';
import { WA_LOCAL_STORAGE } from '@ng-web-apis/common';

import type { LocalStorageValue } from './types';

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  private readonly localStorage = inject(WA_LOCAL_STORAGE);

  exists(key: string): boolean {
    return !!this.get(key);
  }

  get<T>(key: string): T | null {
    const value = this.localStorage.getItem(key);
    if (value === null) return null;
    return JSON.parse(value);
  }

  set(key: string, value: LocalStorageValue): void {
    this.localStorage.setItem(key, JSON.stringify(value));
  }

  clear(): void {
    this.localStorage.clear();
  }

  remove(key: string): void {
    this.localStorage.removeItem(key);
  }
}
