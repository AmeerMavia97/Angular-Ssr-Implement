import { Routes } from '@angular/router';
import { SsrSkipGuard } from '../../../shared/guards/ssr-skip.guard';

const routes: Routes = [
  // Listing layouts — likely DOM heavy → skip on server
  {
    path: 'listing/left-sidebar',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./listing/listing-left-sidebar/listing-left-sidebar')
        .then(m => m.ListingLeftSidebar),
  },
  {
    path: 'listing/right-sidebar',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./listing/listing-right-sidebar/listing-right-sidebar')
        .then(m => m.ListingRightSidebar),
  },
  {
    path: 'listing/no-sidebar',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./listing/listing-no-sidebar/listing-no-sidebar')
        .then(m => m.ListingNoSidebar),
  },

  // Maps — DOM only → skip on server
  {
    path: 'map/google-map',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./map/list-view-google-map/list-view-google-map')
        .then(m => m.ListViewGoogleMap),
  },
  {
    path: 'map/leaflet-map',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./map/list-view-leaflet-map/list-view-leaflet-map')
        .then(m => m.ListViewLeafletMap),
  },

  // Slider/Thumb/Video — likely DOM plugins → skip on server
  {
    path: 'slider',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./list-view-slider/list-view-slider')
        .then(m => m.ListViewSlider),
  },
  {
    path: 'thumbnail-image',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./list-view-thumbnail-image/list-view-thumbnail-image')
        .then(m => m.ListViewThumbnailImage),
  },
  {
    path: 'video',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./list-view-video/list-view-video')
        .then(m => m.ListViewVideo),
  },
];

export default routes;
