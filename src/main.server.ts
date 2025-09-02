import { bootstrapApplication } from "@angular/platform-browser";
import { serverConfig } from "./app/app.config.server";

import { App } from "./app/app";

export default function bootstrap() {
  return bootstrapApplication(App, serverConfig);
}
