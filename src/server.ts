import './ssr-polyfills';
// at the very top
const g: any = globalThis;
const noopStorage = () => ({
  getItem: (_: string) => null,
  setItem: (_: string, __: string) => {},
  removeItem: (_: string) => {},
  clear: () => {},
  key: (_: number) => null,
  get length() { return 0; },
});
function defineIfMissing(name: string, value: any) {
  if (name in g) return;
  Object.defineProperty(g, name, { value, configurable: true, enumerable: false, writable: false });
}
defineIfMissing('localStorage', noopStorage());
defineIfMissing('sessionStorage', noopStorage());
defineIfMissing('navigator', { userAgent: 'node' });
// ✅ new line to fix "self is not defined"
defineIfMissing('self', g);


import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';


const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
app.set('trust proxy', 1); // ✅ if behind Nginx/Load Balancer

const angularApp = new AngularNodeAppEngine();

/** Optional REST endpoints
 * app.get('/api/{*splat}', (req, res) => { ... });
 */

/** ✅ Health check (useful for PM2 / uptime monitors) */
app.get('/healthz', (_req, res) => res.status(200).send('ok'));

/** ✅ Serve static files from /browser (assets, JS, CSS) */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/** (Optional) If you want i18n JSONs to be less aggressively cached:
 * app.use('/assets/i18n', express.static(join(browserDistFolder, 'assets/i18n'), {
 *   maxAge: '1h',
 *   index: false,
 *   redirect: false,
 * }));
 */

/** ✅ All other requests → render Angular app */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/** ✅ Centralized error handler (don’t leak stack traces in prod) */
app.use((err: any, req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('[SSR]', req.method, req.url, '\n', err?.stack || err);
  res.status(500).send('Internal Server Error');
});

/** ✅ Start the server when run directly */
if (isMainModule(import.meta.url)) {
  const port = Number(process.env['PORT'] || 4000);
  app.listen(port, (error?: unknown) => {
    if (error) throw error;
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/** ✅ Request handler used by Angular CLI / functions */
export const reqHandler = createNodeRequestHandler(app);
