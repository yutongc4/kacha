import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Onboarding } from "./components/Onboarding";
import { Home } from "./components/Home";
import { Scan } from "./components/Scan";
import { DocumentDetail } from "./components/DocumentDetail";
import { Records } from "./components/Records";
import { Settings } from "./components/Settings";
import { Family } from "./components/Family";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: Root,
      children: [
        { index: true, Component: Onboarding },
        { path: "home", Component: Home },
        { path: "scan", Component: Scan },
        { path: "document/:id", Component: DocumentDetail },
        { path: "records", Component: Records },
        { path: "settings", Component: Settings },
        { path: "family", Component: Family },
      ],
    },
  ],
  {
    basename: "/kacha",
  }
);
