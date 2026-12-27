import {
  createRootRoute,
  HeadContent,
  Navigate,
  Scripts,
} from "@tanstack/react-router";
import type { ReactElement, ReactNode } from "react";

import { AppLayout } from "../AppLayout.js";
import { seoContent } from "../data/index.js";

import "@styles/index.scss";

type DocumentProps = { children: ReactNode };

function Document({ children }: DocumentProps): ReactElement {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RedirectHome(): ReactElement {
  return <Navigate to="/" replace />;
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "UTF-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { title: seoContent.siteName },
      // Opts out of AI training for crawlers that honor it; search stays on.
      { name: "robots", content: "noai, noimageai" },
      { property: "og:site_name", content: seoContent.siteName },
      { property: "og:locale", content: "es_ES" },
      { property: "og:type", content: "website" },
    ],
  }),
  shellComponent: Document,
  component: AppLayout,
  notFoundComponent: RedirectHome,
});
