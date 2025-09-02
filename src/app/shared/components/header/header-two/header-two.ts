import { CommonModule, isPlatformBrowser } from "@angular/common";
import { Component, HostListener, inject, input, PLATFORM_ID } from "@angular/core";
import { RouterModule } from "@angular/router";

import { LayoutService } from "../../../../shared/services/layout.service";
import { Menu } from "../../menu/menu";
import { Contact } from "../widgets/contact/contact";
import { Currency } from "../widgets/currency/currency";
import { Language } from "../widgets/language/language";
import { Profile } from "../widgets/profile/profile";
import { SearchTwo } from "../widgets/search-two/search-two";
import { Wishlist } from "../widgets/wishlist/wishlist";
import { WINDOW } from "../../../tokens/window.token";

// ✅ apne WINDOW token ka sahi path use karein

@Component({
  selector: "app-header-two",
  imports: [
    RouterModule,
    CommonModule,
    Menu,
    Language,
    Wishlist,
    Currency,
    Profile,
    Contact,
    SearchTwo,
  ],
  templateUrl: "./header-two.html",
  styleUrls: ["./header-two.scss"],
})
export class HeaderTwo {
  layout = inject(LayoutService);

  // SSR guards
  private platformId = inject(PLATFORM_ID);
  private win = inject(WINDOW, { optional: true });

  readonly headerFix = input<boolean | undefined>(false);
  readonly headerLogo = input<string>();
  readonly darkHeaderLogo = input<string>();
  readonly darkFooterLogo = input<string>();
  readonly darkThemeHeaderLogo = input<string>();

  public headerFixed = false;
  public isOpenSearch = false;

  @HostListener("window:scroll", [])
  onWindowScroll() {
    if (!isPlatformBrowser(this.platformId)) return; // ⛑️ server pe skip
    const y = this.win?.pageYOffset ?? 0;
    this.headerFixed = y > 400;
  }

  openSearch() {
    this.isOpenSearch = !this.isOpenSearch;
  }
}
