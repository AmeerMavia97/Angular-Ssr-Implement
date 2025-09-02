import { CommonModule, DOCUMENT, isPlatformBrowser } from "@angular/common";
import { Component, HostListener, inject, input, PLATFORM_ID } from "@angular/core";
import { ViewportScroller } from "@angular/common";
import { WINDOW } from "../../../tokens/window.token";

@Component({
  selector: "app-tap-to-top",
  imports: [CommonModule],
  templateUrl: "./tap-to-top.html",
  styleUrls: ["./tap-to-top.scss"],
})
export class TapToTop {
  private viewScroller = inject(ViewportScroller);

  // SSR guards
  private platformId = inject(PLATFORM_ID);
  private win = inject(WINDOW, { optional: true });
  private doc = inject(DOCUMENT, { optional: true });

  readonly divClass = input<string>();

  public show = false;

  @HostListener("window:scroll", [])
  onWindowScroll() {
    if (!isPlatformBrowser(this.platformId)) return; // ✅ skip on server

    const number =
      this.win?.pageYOffset ??
      this.doc?.documentElement?.scrollTop ??
      this.doc?.body?.scrollTop ??
      0;

    this.show = number > 600;
  }

  tapToTop() {
    // safe on both platforms; runs only on client via click
    this.viewScroller.scrollToPosition([0, 0]);
  }
}
