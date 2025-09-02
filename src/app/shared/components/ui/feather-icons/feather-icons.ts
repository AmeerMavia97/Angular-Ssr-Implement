// src/app/shared/components/ui/feather-icons/feather-icons.ts
import { Component, AfterViewInit, Inject, NgZone, PLATFORM_ID, input } from "@angular/core";
import { isPlatformBrowser } from "@angular/common";
// Try default import first; if TS error aay, neeche wali commented line use kar lena
import feather from "feather-icons";
// import * as feather from "feather-icons";

@Component({
  selector: "app-feather-icons",
  standalone: true,                 // ⬅️ IMPORTANT: isko standalone rakho (aap imports me include karte ho)
  imports: [],
  templateUrl: "./feather-icons.html",
  styleUrls: ["./feather-icons.scss"],
})
export class FeatherIcons implements AfterViewInit {
  // signal input — template me icon()
  public readonly icon = input<string>();

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private zone: NgZone
  ) {}

  ngAfterViewInit() {
    // 🚫 Server pe feather.replace() kabhi mat chalao
    if (!isPlatformBrowser(this.platformId)) return;

    // DOM/hydration settle hone do phir replace karo
    this.zone.runOutsideAngular(() => {
      // microtask/next frame
      setTimeout(() => {
        try { (feather as any).replace?.(); } catch {}
      }, 0);
    });
  }
}
