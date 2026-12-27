import {
  createRootRoute,
  HeadContent,
  Navigate,
  Scripts,
} from "@tanstack/react-router";
import type { ReactElement, ReactNode } from "react";

import { AppLayout } from "../AppLayout.js";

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
      { title: "Ciencia y Fe" },
    ],
  }),
  shellComponent: Document,
  component: AppLayout,
  notFoundComponent: RedirectHome,
});
