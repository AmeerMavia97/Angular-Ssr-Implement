import { Routes } from '@angular/router';
import { SsrSkipGuard } from '../../../shared/guards/ssr-skip.guard';

const routes: Routes = [
  {
    path: 'agency-profile',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./agency-profile/agency-profile').then(m => m.AgencyProfile),
  },
  {
    path: 'agency-grid',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./agency-grid/agency-grid').then(m => m.AgencyGrid),
  },
  {
    path: 'agency-list',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./agency-list/agency-list').then(m => m.AgencyList),
  },
];

export default routes;
