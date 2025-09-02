// pages/page/other-pages/routes.ts
import { Routes } from '@angular/router';

export default [
  {
    path: 'about-us-1',
    loadComponent: () =>
      import('./about-us1/about-us1').then(m => m.AboutUs1),
  },
  {
    path: 'about-us-2',
    loadComponent: () =>
      import('./about-us2/about-us2').then(m => m.AboutUs2),
  },
  {
    path: 'services',
    loadComponent: () =>
      import('./services/services').then(m => m.Services),
  },
  {
    path: 'pricing',
    loadComponent: () =>
      import('./pricing/pricing').then(m => m.Pricing),
  },
  {
    path: 'coming-soon-1',
    loadComponent: () =>
      import('./coming-soon1/coming-soon1').then(m => m.ComingSoon1),
  },
  {
    path: 'coming-soon-2',
    loadComponent: () =>
      import('./coming-soon2/coming-soon2').then(m => m.ComingSoon2),
  },
  {
    path: 'coming-soon-3',
    loadComponent: () =>
      import('./coming-soon3/coming-soon3').then(m => m.ComingSoon3),
  },
  {
    path: '404',
    loadComponent: () =>
      import('./error-page404/error-page404').then(m => m.ErrorPage404),
  },
  {
    path: 'faq',
    loadComponent: () =>
      import('./faq/faq').then(m => m.Faq),
  },
  {
    path: 'log-in',
    loadComponent: () =>
      import('./log-in/log-in').then(m => m.LogIn),
  },
  {
    path: 'sign-up',
    loadComponent: () =>
      import('./sign-up/sign-up').then(m => m.SignUp),
  },
  {
    path: 'sign-up-wizard',
    loadComponent: () =>
      import('./sign-up-wizard/sign-up-wizard').then(m => m.SignUpWizard),
  },
  {
    path: 'forgot-password',
    loadComponent: () =>
      import('./forgot-password/forgot-password').then(m => m.ForgotPassword),
  },
  {
    path: 'terms-conditions',
    loadComponent: () =>
      import('./terms-condition/terms-condition').then(m => m.TermsCondition),
  },
  {
    path: 'privacy-policy',
    loadComponent: () =>
      import('./privacy-policy/privacy-policy').then(m => m.PrivacyPolicy),
  },
] as Routes;
