import { ApplicationConfig } from "@angular/core";
import { provideServerRendering } from "@angular/platform-server";

// ⬅️ yahan .ts extension NA lagao
import { appConfig } from "./app.config";

export const serverConfig: ApplicationConfig = {
  providers: [
    ...(appConfig.providers ?? []),
    provideServerRendering(), // server-only providers
  ],
};
