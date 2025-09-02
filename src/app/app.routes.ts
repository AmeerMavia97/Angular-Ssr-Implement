
import { Routes } from "@angular/router";
import { content } from "./shared/routes/routes";
import { SliderFilterSearch } from "../app/components/home/slider-filter-search/slider-filter-search";

export const routes: Routes = [
  {
    path: "",
    loadComponent: () =>
      import("./shared/components/layouts/layout/layout").then(m => m.Layout),
    children: [
      // Home at "/"
      {
        path: "",
        component: SliderFilterSearch,
        pathMatch: "full",
        title: "Home",
      },

      // keep existing routes
      ...content,

      // old URL -> "/"
      { path: "theme/slider-filter-search", redirectTo: "", pathMatch: "full" },
    ],
  },

  { path: "**", redirectTo: "page/other-pages/404", pathMatch: "full" },
];
