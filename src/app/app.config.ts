import { HttpClient, provideHttpClient, withFetch } from "@angular/common/http";
import { ApplicationConfig, importProvidersFrom } from "@angular/core";
import { provideAnimations } from "@angular/platform-browser/animations";
import { provideRouter } from "@angular/router";
import { provideClientHydration, withEventReplay } from "@angular/platform-browser";

import { TranslateLoader, TranslateModule } from "@ngx-translate/core";
import { TranslateHttpLoader } from "@ngx-translate/http-loader";
import { withNgxsStoragePlugin } from "@ngxs/storage-plugin";
import { provideStore } from "@ngxs/store";
import { provideAngularSvgIcon } from "angular-svg-icon";
import { provideToastr } from "ngx-toastr";

import { routes } from "./app.routes";
import { CategoryState } from "./shared/store/states/category.state";
import { CompareState } from "./shared/store/states/compare.state";
import { PropertyState } from "./shared/store/states/property-detail.state";
import { ImageState } from "./shared/store/states/property-images.state";
import { WishlistState } from "./shared/store/states/wishlist.state";

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, "/assets/i18n/", ".json"); // ✅ absolute path
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withFetch()),
    provideAnimations(),
    provideAngularSvgIcon(), 
    provideToastr(),

    provideClientHydration(withEventReplay()), 
    provideStore(
      [WishlistState, CategoryState, CompareState, ImageState, PropertyState],
      withNgxsStoragePlugin({ keys: ["wishlist", "compare"] }),
    ),

    importProvidersFrom(
      TranslateModule.forRoot({
        loader: { provide: TranslateLoader, useFactory: HttpLoaderFactory, deps: [HttpClient] },
      }),
    ),
  ],
};
