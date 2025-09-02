import { Routes } from '@angular/router';
import { SsrSkipGuard } from '../../../shared/guards/ssr-skip.guard';

const routes: Routes = [
  { path: 'left-sidebar',
    canMatch: [SsrSkipGuard],
    loadComponent: () => import('./blog-page-left-sidebar/blog-page-left-sidebar')
      .then(m => m.BlogPageLeftSidebar),
  },
  { path: 'right-sidebar',
    canMatch: [SsrSkipGuard],
    loadComponent: () => import('./blog-page-right-sidebar/blog-page-right-sidebar')
      .then(m => m.BlogPageRightSidebar),
  },
  { path: 'no-sidebar',
    canMatch: [SsrSkipGuard],
    loadComponent: () => import('./blog-page-no-sidebar/blog-page-no-sidebar')
      .then(m => m.BlogPageNoSidebar),
  },

  { path: 'creative-left-sidebar',
    canMatch: [SsrSkipGuard],
    loadComponent: () => import('./blog-page-creative-left-sidebar/blog-page-creative-left-sidebar')
      .then(m => m.BlogPageCreativeLeftSidebar),
  },
  { path: 'creative-right-sidebar',
    canMatch: [SsrSkipGuard],
    loadComponent: () => import('./blog-page-creative-right-sidebar/blog-page-creative-right-sidebar')
      .then(m => m.BlogPageCreativeRightSidebar),
  },
  { path: 'creative-no-sidebar',
    canMatch: [SsrSkipGuard],
    loadComponent: () => import('./blog-page-creative-no-sidebar/blog-page-creative-no-sidebar')
      .then(m => m.BlogPageCreativeNoSidebar),
  },

  { path: 'list-left-sidebar',
    canMatch: [SsrSkipGuard],
    loadComponent: () => import('./blog-page-list-left-sidebar/blog-page-list-left-sidebar')
      .then(m => m.BlogPageListLeftSidebar),
  },
  { path: 'list-right-sidebar',
    canMatch: [SsrSkipGuard],
    loadComponent: () => import('./blog-page-list-right-sidebar/blog-page-list-right-sidebar')
      .then(m => m.BlogPageListRightSidebar),
  },
  { path: 'list-no-sidebar',
    canMatch: [SsrSkipGuard],
    loadComponent: () => import('./blog-page-list-no-sidebar/blog-page-list-no-sidebar')
      .then(m => m.BlogPageListNoSidebar),
  },

  { path: 'masonry-left-sidebar',
    canMatch: [SsrSkipGuard],
    loadComponent: () => import('./blog-page-masonry-left-sidebar/blog-page-masonry-left-sidebar')
      .then(m => m.BlogPageMasonryLeftSidebar),
  },
  { path: 'masonry-right-sidebar',
    canMatch: [SsrSkipGuard],
    loadComponent: () => import('./blog-page-masonry-right-sidebar/blog-page-masonry-right-sidebar')
      .then(m => m.BlogPageMasonryRightSidebar),
  },
  { path: 'masonry-no-sidebar',
    canMatch: [SsrSkipGuard],
    loadComponent: () => import('./blog-page-masonry-no-sidebar/blog-page-masonry-no-sidebar')
      .then(m => m.BlogPageMasonryNoSidebar),
  },

  { path: 'mix-list-left-sidebar',
    canMatch: [SsrSkipGuard],
    loadComponent: () => import('./blog-page-mix-list-left-sidebar/blog-page-mix-list-left-sidebar')
      .then(m => m.BlogPageMixListLeftSidebar),
  },
  { path: 'mix-list-right-sidebar',
    canMatch: [SsrSkipGuard],
    loadComponent: () => import('./blog-page-mix-list-right-sidebar/blog-page-mix-list-right-sidebar')
      .then(m => m.BlogPageMixListRightSidebar),
  },
  { path: 'mix-grid-left-sidebar',
    canMatch: [SsrSkipGuard],
    loadComponent: () => import('./blog-page-mix-grid-left-sidebar/blog-page-mix-grid-left-sidebar')
      .then(m => m.BlogPageMixGridLeftSidebar),
  },
  { path: 'mix-grid-right-sidebar',
    canMatch: [SsrSkipGuard],
    loadComponent: () => import('./blog-page-mix-grid-right-sidebar/blog-page-mix-grid-right-sidebar')
      .then(m => m.BlogPageMixGridRightSidebar),
  },
];

export default routes;
