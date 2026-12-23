import { useEffect } from "react";
import { useLocation } from "@tanstack/react-router";

import { measurementId } from "./config.js";

export function usePageViewTracking(): void {
  const { pathname, searchStr } = useLocation();

  useEffect(() => {
    if (!measurementId || window.gtag) {
      return;
    }
    const dataLayer = (window.dataLayer ??= []);
    window.gtag = function gtag() {
      // gtag.js only processes the `arguments` object, not a spread array.
      // eslint-disable-next-line prefer-rest-params
      dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    // Page views are sent manually on route changes.
    window.gtag("config", measurementId, { send_page_view: false });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    window.gtag?.("event", "page_view", {
      page_path: `${window.location.pathname}${window.location.search}`,
      page_title: document.title,
      page_location: window.location.href,
    });
  }, [pathname, searchStr]);
}
