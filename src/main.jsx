import { createBrowserRouter } from "react-router-dom";
import { ViteReactSSG } from "vite-react-ssg";
// Global styles first, so the styles of pages and components can override them.
import "./styles/fonts.css";
import "./styles/variables.css";
import "./styles/global.css";
import { routes } from "./App.jsx";

// BASE_URL is "/" in dev and the value of `vite build --base` in production.
// On Read the Docs that's the canonical URL (e.g. https://pycamp.es/2026/),
// so we extract the pathname for the router's basename.
const basename = new URL(
  import.meta.env.BASE_URL,
  typeof window !== "undefined" ? window.location.origin : "http://localhost"
).pathname;

// vite-react-ssg gives every route a loader that, on the first click to
// another page, downloads static-loader-data-manifest-<hash>.json. The hash
// is random on each build, so a tab opened before a new deploy asks for a
// file that no longer exists, gets 404.html back and crashes with
// "Unexpected Application Error! JSON.parse...". No page uses loaders, so we
// drop them and navigation never needs anything from the server.
const withoutLoaders = (routes) =>
  routes.map((route) => ({
    ...route,
    loader: undefined,
    children: route.children && withoutLoaders(route.children),
  }));

export const createRoot = ViteReactSSG({
  routes,
  basename,
  customCreateRouter: (routes, options) =>
    createBrowserRouter(withoutLoaders(routes), options),
});
