import { Navigate } from "react-router-dom";
import Layout from "./Layout.jsx";
import Home from "./pages/Home/Home";
import Event from "./pages/Event/Event";
import Diversity from "./pages/Diversity/Diversity";
import Faqs from "./pages/Faqs/Faqs";
import PreviousEditions from "./pages/PreviousEditions/PreviousEditions";
import PastEdition from "./pages/PastEdition/PastEdition";
import Press from "./pages/Press/Press";
import NotFound from "./pages/NotFound/NotFound";
import { editions } from "./data/editions";

export const routes = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      // Redirect the literal /index.html URL to the home page. React Router
      // strips the basename (e.g. /2027/) and is left with "/index.html",
      // which otherwise wouldn't match any route.
      { path: "index.html", element: <Navigate to="/" replace /> },
      { path: "event", element: <Event /> },
      { path: "diversity", element: <Diversity /> },
      { path: "faqs", element: <Faqs /> },
      { path: "previous-editions", element: <PreviousEditions /> },
      { path: "press", element: <Press /> },
      // One page per past edition, with concrete paths (not ":year") so each
      // one is pre-rendered to its own static file.
      ...editions.map(({ year }) => ({
        path: `previous-editions/${year}`,
        element: <PastEdition year={year} />,
      })),
      // "404" is pre-rendered to a static 404.html (see vite.config.js) that
      // Read the Docs serves for unknown URLs; "*" catches broken links during
      // in-app navigation. Both render the same page.
      { path: "404", element: <NotFound /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];
