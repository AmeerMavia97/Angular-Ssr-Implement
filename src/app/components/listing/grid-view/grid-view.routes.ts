import { Routes } from '@angular/router';
import { SsrSkipGuard } from '../../../shared/guards/ssr-skip.guard';

const routes: Routes = [
  // 2-grid
  {
    path: '2-grid/left-sidebar',
    loadComponent: () =>
      import('./2-grid/grid2-left-sidebar/grid2-left-sidebar')
        .then(m => m.Grid2LeftSidebar),
  },
  {
    path: '2-grid/right-sidebar',
    loadComponent: () =>
      import('./2-grid/grid2-right-sidebar/grid2-right-sidebar')
        .then(m => m.Grid2RightSidebar),
  },
  {
    path: '2-grid/no-sidebar',
    loadComponent: () =>
      import('./2-grid/grid2-no-sidebar/grid2-no-sidebar')
        .then(m => m.Grid2NoSidebar),
  },

  // 3-grid
  {
    path: '3-grid/left-sidebar',
    loadComponent: () =>
      import('./3-grid/grid3-left-sidebar/grid3-left-sidebar')
        .then(m => m.Grid3LeftSidebar),
  },
  {
    path: '3-grid/right-sidebar',
    loadComponent: () =>
      import('./3-grid/grid3-right-sidebar/grid3-right-sidebar')
        .then(m => m.Grid3RightSidebar),
  },
  {
    path: '3-grid/no-sidebar',
    loadComponent: () =>
      import('./3-grid/grid3-no-sidebar/grid3-no-sidebar')
        .then(m => m.Grid3NoSidebar),
  },

  // Slider (likely DOM-heavy) → skip on server
  {
    path: 'slider',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./slider/slider').then(m => m.Slider),
  },

  // Maps (DOM-only) → skip on server
  {
    path: 'map/google-map',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./map/google-map/google-map').then(m => m.GoogleMap),
  },
  {
    path: 'map/leaflet-map',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./map/leaflet-map/leaflet-map').then(m => m.LeafletMap),
  },

  // Map modals (DOM-only) → skip on server
  {
    path: 'map-modal/google-map',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./map-modal/google-map-modal/google-map-modal')
        .then(m => m.GoogleMapModal),
  },
  {
    path: 'map-modal/leaflet-map',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./map-modal/leaflet-map-modal/leaflet-map-modal')
        .then(m => m.LeafletMapModal),
  },

  // Left-side map (DOM-only) → skip on server
  {
    path: 'left-side-map/google-map',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./left-side-map/left-side-google-map/left-side-google-map')
        .then(m => m.LeftSideGoogleMap),
  },
  {
    path: 'left-side-map/leaflet-map',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./left-side-map/left-side-leaflet-map/left-side-leaflet-map')
        .then(m => m.LeftSideLeafletMap),
  },

  // On click map (DOM-only) → skip on server
  {
    path: 'on-click-map/google-map',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./on-click-map/on-click-google-map/on-click-google-map')
        .then(m => m.OnClickGoogleMap),
  },
  {
    path: 'on-click-map/leaflet-map',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./on-click-map/on-click-leaflet-map/on-click-leaflet-map')
        .then(m => m.OnClickLeafletMap),
  },

  // Map header pages (DOM-only) → skip on server
  {
    path: 'map-header/google-map',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./map-header/map-header-google-map/map-header-google-map')
        .then(m => m.MapHeaderGoogleMap),
  },
  {
    path: 'map-header/leaflet-map',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./map-header/map-header-leaflet-map/map-header-leaflet-map')
        .then(m => m.MapHeaderLeafletMap),
  },
];

export default routes;
