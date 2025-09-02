import { Component, inject, OnInit } from "@angular/core";
import { Router, RouterModule, NavigationEnd } from "@angular/router";
import { filter } from "rxjs/operators";

import * as layoutOption from "../../../data/layout";
import { ILayout } from "../../../interface/layout";
import { Footer } from "../../footer/footer";
import { Header } from "../../header/header";
import { Content } from "../../ui/content/content";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-layout",
  imports: [Header, Footer, RouterModule, Content , CommonModule],
  templateUrl: "./layout.html",
  styleUrl: "./layout.scss",
})
export class Layout implements OnInit {
  public data!: ILayout;
  private router = inject(Router);

  ngOnInit(): void {
    // initial resolve (SSR-safe)
    this.updateLayout(this.router.url);

    // resolve again on client-side navigations
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(e => this.updateLayout(e.urlAfterRedirects));
  }

  /** ✅ SSR-safe (no window.*) */
  private updateLayout(url: string) {
    const has = (s: string) => url.includes(s);

    if (has("/theme/slider-filter-search"))      this.data = layoutOption.layoutOne;
    else if (has("/theme/corporate"))            this.data = layoutOption.layoutTwo;
    else if (has("/theme/enterprise"))           this.data = layoutOption.layoutThree;
    else if (has("/theme/classic"))              this.data = layoutOption.layoutFour;
    else if (has("/theme/image-content"))        this.data = layoutOption.layoutFive;
    else if (has("/theme/modern"))               this.data = layoutOption.layoutSix;
    else if (has("/theme/parallax-image"))       this.data = layoutOption.layoutSeven;
    else if (has("/theme/search-tab"))           this.data = layoutOption.layoutEight;
    else if (has("/theme/typed-image"))          this.data = layoutOption.layoutNine;
    else if (has("/theme/morden-video"))         this.data = layoutOption.layoutTen;
    else if (has("/theme/map-v-search"))         this.data = layoutOption.layoutEleven;
    else if (has("/theme/map-h-search"))         this.data = layoutOption.layoutTwelve;

    else if (
      has("/page/portfolio/center-slide") ||
      has("/page/portfolio/parallax") ||
      has("/property/image-box") ||
      has("/property/image-slider") ||
      has("/property/info-tab")
    ) {
      this.data = layoutOption.lightHeaderLayout;
    }

    else if (
      has("/property/modal-details") ||
      has("/property/thumbnail-image") ||
      has("/property/without-top")
    ) {
      this.data = layoutOption.shadowClsLayout;
    }

    else if (
      has("listing/grid-view/map-header/google-map") ||
      has("listing/grid-view/map-header/leaflet-map")
    ) {
      this.data = layoutOption.layoutStandHeader;
    }

    else if (has("/page/other-pages/coming-soon-2") || has("/page/other-pages/404")) {
      this.data = layoutOption.noFooter;
    }

    else if (has("/page/other-pages/coming-soon-1") || has("/page/other-pages/coming-soon-3")) {
      this.data = layoutOption.noHeaderFooter;
    }

    else if (has("/modules/footer")) {
      // avoid mutating shared object between SSR requests
      this.data = { ...layoutOption.innerPageLayout, footerStyle: "" } as ILayout;
    }

    else {
      this.data = { ...layoutOption.innerPageLayout, footerStyle: "basic" } as ILayout;
    }
  }
}
