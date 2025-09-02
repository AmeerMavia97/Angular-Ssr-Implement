import { InjectionToken, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export const WINDOW = new InjectionToken<Window | null>('WINDOW', {
  factory: () => (isPlatformBrowser(inject(PLATFORM_ID)) ? window : null),
});
