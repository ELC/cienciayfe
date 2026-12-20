import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { measurementId } from "./config.js";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function usePageViewTracking(): void {
  const { pathname, search } = useLocation();

  useEffect(() => {
    if (!measurementId || window.gtag) {
      return;
    }
    const dataLayer = (window.dataLayer ??= []);
    window.gtag = function gtag() {
      // gtag.js only processes the `arguments` object, not a spread array.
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
  }, [pathname, search]);
}
