import { InjectionToken, PLATFORM_ID, inject } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

export const DOCUMENT_TOKEN = new InjectionToken<Document | null>('DOCUMENT_TOKEN', {
  providedIn: 'root',
  factory: () => {
    const platformId = inject(PLATFORM_ID);
    return isPlatformBrowser(platformId) ? inject(DOCUMENT) : null;
  },
});
