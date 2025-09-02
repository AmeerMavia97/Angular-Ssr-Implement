import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { CanMatch } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class SsrSkipGuard implements CanMatch {
  private platformId = inject(PLATFORM_ID);
  canMatch() {
    // Server pe false => route match hi nahi hoga; browser pe true
    return isPlatformBrowser(this.platformId);
  }
}
