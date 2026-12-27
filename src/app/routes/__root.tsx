import {
  createRootRoute,
  HeadContent,
  Navigate,
  Scripts,
} from "@tanstack/react-router";
import type { ReactElement, ReactNode } from "react";

import { useLanguage } from "@i18n";

import { AppLayout } from "../AppLayout.js";
import { dictionaries } from "../data/index.js";

import "@styles/index.scss";

type DocumentProps = { children: ReactNode };

function Document({ children }: DocumentProps): ReactElement {
  const language = useLanguage();
  return (
    <html lang={language}>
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

const { siteName } = dictionaries.en.seo;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "UTF-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { title: siteName },
      // Opts out of AI training for crawlers that honor it; search stays on.
      { name: "robots", content: "noai, noimageai" },
      { property: "og:site_name", content: siteName },
      { property: "og:type", content: "website" },
    ],
  }),
  shellComponent: Document,
  component: AppLayout,
  notFoundComponent: RedirectHome,
});
