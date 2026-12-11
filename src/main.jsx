// The shared styles go first, so each component's CSS can override them.
import "./styles/fonts.css";
import "./styles/variables.css";
import "./styles/global.css";
// Propuestas de diseño: se eligen con ?tema=b, c o d en la URL.
import "./proposals/tema-b-editorial.css";
import "./proposals/tema-c-bento.css";
import "./proposals/tema-d-campamento.css";
if (typeof window !== "undefined") {
  const tema = new URLSearchParams(window.location.search).get("tema");
  if (tema) document.documentElement.dataset.tema = tema;
}
import { ViteReactSSG } from "vite-react-ssg";
import { routes } from "./App.jsx";

// BASE_URL is "/" in dev and the value of `vite build --base` in production.
// On Read the Docs that's the canonical URL (e.g. https://pycamp.es/2026/),
// so we extract the pathname for the router's basename.
const basename = new URL(
  import.meta.env.BASE_URL,
  typeof window !== "undefined" ? window.location.origin : "http://localhost"
).pathname;

export const createRoot = ViteReactSSG({ routes, basename });
