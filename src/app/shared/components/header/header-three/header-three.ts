import { CommonModule, isPlatformBrowser } from "@angular/common";
import { Component, inject, input, PLATFORM_ID } from "@angular/core";
import { Router, RouterModule } from "@angular/router";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";

import { LayoutService } from "../../../../shared/services/layout.service";
import { LogInModal } from "../../common/modal/log-in-modal/log-in-modal";
import { Menu } from "../../menu/menu";
import { FeatherIcons } from "../../ui/feather-icons/feather-icons";
import { Search } from "../widgets/search/search";
import { WINDOW } from "../../../tokens/window.token";

// 👇 apne WINDOW token ka sahi relative path lagao

@Component({
  selector: "app-header-three",
  imports: [RouterModule, CommonModule, Menu, Search, FeatherIcons],
  templateUrl: "./header-three.html",
  styleUrls: ["./header-three.scss"],
})
export class HeaderThree {
  layout = inject(LayoutService);
  private modal = inject(NgbModal);
  private router = inject(Router);

  // SSR guards
  private platformId = inject(PLATFORM_ID);
  private win = inject(WINDOW, { optional: true });

  readonly headerLogo = input<string>();
  readonly darkHeaderLogo = input<string>();
  readonly headerClass = input<string>();

  public darkFooterLogo = "assets/images/logo/9.png";

  public loginModal = false;
  public buttonClass = "";
  public tagClass = "";
  public theme!: number;
  public imageURL!: string;

  // ❗ window ko constructor me use NAHIN karna
  ngOnInit() {
    // current path ko SSR-safe tarike se lao
    const pathname =
      this.router.url ||
      (isPlatformBrowser(this.platformId) ? this.win?.location?.pathname ?? "" : "");

    const isTheme =
      pathname.includes("/theme/classic") ||
      pathname.includes("/theme/search-tab") ||
      pathname.includes("/theme/modern-video") ||
      pathname.includes("/theme/map-v-search") ||
      pathname.includes("/theme/map-h-search");

    if (isTheme) {
      this.loginModal = true;
      this.buttonClass = "btn-gradient color-4";
      this.tagClass = "color-4";
      this.theme = 4;
      this.imageURL = "assets/images/property/15.jpg";
    }
  }

  openModal() {
    if (this.loginModal) {
      const modalRef = this.modal.open(LogInModal, { centered: true, size: "lg" });
      modalRef.componentInstance.buttonClass = this.buttonClass;
      modalRef.componentInstance.tagClass = this.tagClass;
      modalRef.componentInstance.theme = this.theme;
      modalRef.componentInstance.imageURL = this.imageURL;
    } else {
      void this.router.navigate(["/page/other-pages/log-in"]);
    }
  }
}
