import {
  Directive,
  ElementRef,
  HostListener,
  inject,
  output,
  PLATFORM_ID,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[clickOutside]',
  standalone: true
})
export class ClickOutsideDirective {
  private elementRef = inject(ElementRef<HTMLElement>);
  private platformId = inject(PLATFORM_ID);

  // Event emit karega (agar param na chahiye ho to output<void>() bhi kar sakte ho)
  readonly clickOutside = output<Event>();

  @HostListener('document:click', ['$event'])
  onDocumentClick(ev: Event): void {
    // ✅ SSR guard: server par DOM access mat karo
    if (!isPlatformBrowser(this.platformId)) return;

    const host = this.elementRef?.nativeElement;
    const target = ev.target as Node | null;
    const clickedInside = !!(host && target && host.contains(target));

    if (!clickedInside) {
      this.clickOutside.emit(ev); // ✅ emit requires a value; we pass the Event
    }
  }
}
