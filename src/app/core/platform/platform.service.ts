import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, isPlatformServer } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class PlatformService {
  private readonly platformId = inject(PLATFORM_ID);

  get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  get isServer(): boolean {
    return isPlatformServer(this.platformId);
  }

  get windowRef(): (Window & typeof globalThis) | undefined {
    return this.isBrowser ? window : undefined;
  }

  get documentRef(): Document | undefined {
    return this.isBrowser ? document : undefined;
  }
}
