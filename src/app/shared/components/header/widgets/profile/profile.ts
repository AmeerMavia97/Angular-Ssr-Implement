import { Component, inject, PLATFORM_ID } from "@angular/core";
import { isPlatformBrowser } from "@angular/common";
import { Router } from "@angular/router";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";

import { LogInModal } from "../../../common/modal/log-in-modal/log-in-modal";
import { FeatherIcons } from "../../../ui/feather-icons/feather-icons";
import { WINDOW } from "../../../../tokens/window.token";

@Component({
  selector: "app-profile",
  imports: [FeatherIcons],
  templateUrl: "./profile.html",
  styleUrls: ["./profile.scss"],
})
export class Profile {
  private modal = inject(NgbModal);
  private router = inject(Router);

  // SSR guards
  private platformId = inject(PLATFORM_ID);
  private win = inject(WINDOW, { optional: true });

  public loginModal = false;
  public buttonClass = "";
  public tagClass = "";
  public theme!: number;
  public imageURL = "";

  // ⬇️ do NOT touch `window` in constructor during SSR
  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    const pathname = this.win?.location?.pathname ?? "";

    if (pathname.includes("theme/corporate")) {
      this.loginModal = true;
      this.buttonClass = "btn-solid color-3";
      this.tagClass = "color-3";
      this.theme = 3;
      this.imageURL = "assets/images/property/11.jpg";
    } else if (pathname.includes("theme/corporate")) {
      // NOTE: this condition duplicates the first one; keeping as-is since you asked to just guard.
      this.loginModal = true;
      this.buttonClass = "btn-solid color-7";
      this.tagClass = "color-7";
      this.theme = 5;
      this.imageURL = "assets/images/property/25.jpg";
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
