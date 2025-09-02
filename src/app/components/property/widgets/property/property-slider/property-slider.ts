import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, HostListener, inject, input } from '@angular/core';

import { IPropertyDetailsData } from '../../../../../shared/interface/property';
import { Features } from '../../features/features';
import { Gallery } from '../../gallery/gallery';
import { PropertyBrief } from '../../property-brief/property-brief';
import { PropetyDetails } from '../../propety-details/propety-details';
import { PropetyFloorPlan } from '../../propety-floor-plan/propety-floor-plan';
import { PropetyLocation } from '../../propety-location/propety-location';
import { Review } from '../../review/review';
import { Video } from '../../video/video';
import { WINDOW } from '../../../../../shared/tokens/window.token';

@Component({
  selector: 'app-property-slider',
  templateUrl: './property-slider.html',
  styleUrls: ['./property-slider.scss'],
  imports: [
    Features,
    Gallery,
    Video,
    PropetyDetails,
    PropetyFloorPlan,
    CommonModule,
    PropetyLocation,
    Review,
    PropertyBrief,
  ],
})
export class PropertySlider {
  private win = inject(WINDOW);              // Window | null
  private doc = inject(DOCUMENT);            // Document (SSR-safe token)

  readonly propertyData = input<IPropertyDetailsData>();

  public activeClass = 'about';
  public navFixed = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (!this.win) return; // SSR guard

    const y =
      this.win.scrollY ?? this.win.pageYOffset ?? 0;

    this.navFixed = y > 500;

    if (y < 850) this.activeClass = 'about';
    if (y > 850) this.activeClass = 'feature';
    if (y > 1110) this.activeClass = 'gallery';
    if (y > 2000) this.activeClass = 'video';
    if (y > 2750) this.activeClass = 'details';
    if (y > 3120) this.activeClass = 'floor_plan';
    if (y > 3870) this.activeClass = 'location';
    if (y > 4450) this.activeClass = 'review';
  }

  setPage(value: string) {
    if (!this.win) return; // SSR guard (server pe skip)

    this.doc.getElementById(value)
      ?.scrollIntoView({ behavior: 'smooth' });

    this.activeClass = value;
  }
}
