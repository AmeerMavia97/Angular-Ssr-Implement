import { CommonModule, isPlatformBrowser } from "@angular/common";
import { Component, inject, output, input, PLATFORM_ID, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { LayoutService } from "../../../../shared/services/layout.service";
import { FeatherIcons } from "../feather-icons/feather-icons";
import { StorageService } from "../../../../core/platform/storage.service";

/** ✅ SSR-safe storage */

@Component({
  selector: "app-customizer",
  imports: [FeatherIcons, FormsModule, CommonModule],
  templateUrl: "./customizer.html",
  styleUrls: ["./customizer.scss"],
})
export class Customizer implements OnInit {
  layout = inject(LayoutService);
  private storage = inject(StorageService);
  private platformId = inject(PLATFORM_ID);

  readonly themeColor1 = input<string>();
  readonly themeColor2 = input<string>();
  readonly divClass = input<string>();

  readonly color1 = output<string>();
  readonly color2 = output<string>();

  public isOpen = false;
  public themeColor = false;
  public themeDirection = false;
  public ThemeColor!: string;

  public layout_version: string | null = null;
  public layout_type: string | null = null;

  /** ✅ constructor me DOM/storage access na karein */
  ngOnInit(): void {
    // restore saved options (SSR-safe)
    this.layout_version = this.storage.getItem("layout_version");
    this.layout_type = this.storage.getItem("layout_type");

    if (this.layout_version === "dark-layout") {
      this.themeColor = true;
      this.layout.config.settings.layout_version = "dark-layout";
      if (isPlatformBrowser(this.platformId)) {
        document.body.classList.add("dark-layout");
      }
    }

    if (this.layout_type === "rtl") {
      this.themeDirection = true;
      this.layout.config.settings.layout_type = "rtl";
      if (isPlatformBrowser(this.platformId)) {
        document.getElementsByTagName("html")[0].setAttribute("dir", "rtl");
        document.body.classList.add("rtl");
      }
    }
  }

  openCustomizer() { this.isOpen = true; }
  closeCustomizer() { this.isOpen = false; }

  changeThemeColor(dark: boolean) {
    if (!isPlatformBrowser(this.platformId)) return; // ✅ SSR guard
    if (dark) {
      document.body.classList.add("dark-layout");
      this.storage.setItem("layout_version", "dark-layout");  // ✅ storage service
      this.layout.config.settings.layout_version = "dark-layout";
    } else {
      document.body.classList.remove("dark-layout");
      this.storage.setItem("layout_version", "");              // ✅
      this.layout.config.settings.layout_version = "";
    }
  }

  changedDirection(rtl: boolean) {
    if (!isPlatformBrowser(this.platformId)) return; // ✅ SSR guard
    const html = document.getElementsByTagName("html")[0];

    if (rtl) {
      html.setAttribute("dir", "rtl");
      document.body.classList.add("rtl");
      this.storage.setItem("layout_type", "rtl");             // ✅
      this.layout.config.settings.layout_type = "rtl";
    } else {
      html.removeAttribute("dir");
      document.body.classList.remove("rtl");
      this.storage.setItem("layout_type", "");                 // ✅
      this.layout.config.settings.layout_type = "";
    }
  }

  changedColor1(color: string) { this.color1.emit(color); }
  changedColor2(color: string) { this.color2.emit(color); }
}
