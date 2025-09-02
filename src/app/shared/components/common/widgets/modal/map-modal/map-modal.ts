import { Component, inject, input, PLATFORM_ID } from "@angular/core";
import { isPlatformBrowser } from "@angular/common";
import { GoogleMapsModule } from "@angular/google-maps";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";

import { FilterBox } from "../../../home-section-slider/filter-box/filter-box";
import { CommonLeafletMap } from "../../common-leaflet-map/common-leaflet-map";

@Component({
  selector: "app-map-modal",
  imports: [FilterBox, GoogleMapsModule, CommonLeafletMap],
  templateUrl: "./map-modal.html",
  styleUrls: ["./map-modal.scss"],
})
export class MapModal {
  private modal = inject(NgbModal);
  private platformId = inject(PLATFORM_ID);

  /** ✅ template me use hoga: maps sirf browser pe render hon */
  readonly isBrowser = isPlatformBrowser(this.platformId);

  readonly data = input<string>();

  // Type-only usage; SSR me instantiate nahi hoga kyunki template guard laga hoga
  public mapOptions: google.maps.MapOptions = {
    center: { lat: 25.276987, lng: 55.296249 },
    zoom: 6,
  };

  modalClose() {
    this.modal.dismissAll();
  }
}
