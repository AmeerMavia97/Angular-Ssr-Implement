import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { WINDOW } from '../../shared/tokens/window.token';

@Injectable({ providedIn: 'root' })
export class StorageService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly win = inject(WINDOW);       // Window | null (SSR pe null)
  private memory = new Map<string, string>();

  private get isBrowser() { return isPlatformBrowser(this.platformId); }

  getItem(key: string): string | null {
    if (this.isBrowser && this.win?.localStorage) {
      try { return this.win.localStorage.getItem(key); } catch { return null; }
    }
    return this.memory.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    if (this.isBrowser && this.win?.localStorage) {
      try { this.win.localStorage.setItem(key, value); } catch {}
    } else {
      this.memory.set(key, value);
    }
  }

  removeItem(key: string): void {
    if (this.isBrowser && this.win?.localStorage) {
      try { this.win.localStorage.removeItem(key); } catch {}
    } else {
      this.memory.delete(key);
    }
  }
}
