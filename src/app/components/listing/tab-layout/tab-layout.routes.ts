import { Routes } from '@angular/router';
import { SsrSkipGuard } from '../../../shared/guards/ssr-skip.guard';

const routes: Routes = [
  {
    path: 'tab-full-width',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./tab-full-width/tab-full-width').then(m => m.TabFullWidth),
  },
  {
    path: 'tab-left-sidebar',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./tab-left-sidebar/tab-left-sidebar').then(m => m.TabLeftSidebar),
  },
  {
    path: 'tab-right-sidebar',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./tab-right-sidebar/tab-right-sidebar').then(m => m.TabRightSidebar),
  },
];

export default routes;
