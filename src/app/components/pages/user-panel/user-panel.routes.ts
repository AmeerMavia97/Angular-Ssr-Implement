import { Routes } from '@angular/router';
import { SsrSkipGuard } from '../../../shared/guards/ssr-skip.guard';

const routes: Routes = [
  {
    path: 'user-dashboard',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./user-dashboard/user-dashboard').then(m => m.UserDashboard),
  },
  {
    path: 'my-listing',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./my-listing/my-listing').then(m => m.MyListing),
  },
  {
    path: 'create-property',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./create-property/create-property').then(m => m.CreateProperty),
  },
  {
    path: 'my-profile',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./my-profile/my-profile').then(m => m.MyProfile),
  },
  {
    path: 'favourite',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./favourites/favourites').then(m => m.Favourites),
  },
  {
    path: 'compare-property',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./compare-property/compare-property').then(m => m.CompareProperty),
  },
  {
    path: 'cards-payment',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./cards-payment/cards-payment').then(m => m.CardsPayment),
  },
  {
    path: 'privacy',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./privacy/privacy').then(m => m.Privacy),
  },
];

export default routes;
