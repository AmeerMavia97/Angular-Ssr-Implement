import { Routes } from '@angular/router';
import { SsrSkipGuard } from '../../shared/guards/ssr-skip.guard';

const routes: Routes = [
  {
    path: 'agent-profile',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./agent-profile/agent-profile').then(m => m.AgentProfile),
  },
  {
    path: 'agent-grid',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./agent-grid/agent-grid').then(m => m.AgentGrid),
  },
  {
    path: 'agent-list',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./agent-list/agent-list').then(m => m.AgentList),
  },
  {
    path: 'submit-property',
    canMatch: [SsrSkipGuard],
    loadComponent: () =>
      import('./submit-property/submit-property').then(m => m.SubmitProperty),
  },
];

export default routes;
