import { Routes } from '@angular/router';
import { SsrSkipGuard } from '../../../shared/guards/ssr-skip.guard';

const routes: Routes = [
  {
    path: 'basic',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('../../listing/grid-view/2-grid/grid2-left-sidebar/grid2-left-sidebar')
        .then(m => m.Grid2LeftSidebar),
  },
  {
    path: 'image-with-effect',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./image-with-effect/image-with-effect')
        .then(m => m.ImageWithEffect),
  },
  {
    path: 'right-content',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./breadcrumb-right/breadcrumb-right')
        .then(m => m.BreadcrumbRight),
  },
  {
    path: 'only-image',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('../../property/sticky-tab/sticky-tab')
        .then(m => m.StickyTab),
  },
  {
    path: 'small',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('../../listing/list-view/map/list-view-leaflet-map/list-view-leaflet-map')
        .then(m => m.ListViewLeafletMap),
  },
  {
    path: 'gradient',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('../../listing/list-view/map/list-view-google-map/list-view-google-map')
        .then(m => m.ListViewGoogleMap),
  },
];

export default routes;
