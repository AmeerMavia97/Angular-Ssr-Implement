// src/app/shared/utils/is-browser.ts
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export function useIsBrowser() {
  const pid = inject(PLATFORM_ID);
  return isPlatformBrowser(pid);
}
