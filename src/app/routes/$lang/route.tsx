import { createFileRoute, notFound } from "@tanstack/react-router";

import { isLanguage } from "@i18n";

/** Every page lives under a supported language prefix. */
export const Route = createFileRoute("/$lang")({
  beforeLoad: ({ params }) => {
    if (!isLanguage(params.lang)) {
      throw notFound();
    }
  },
});
