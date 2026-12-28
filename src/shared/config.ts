/** The brand, the same in every language. */
export const siteName = "Ciencia y Fe";

export const routerBasename =
  import.meta.env.BASE_URL.replace(/\/$/, "") || undefined;

export const measurementId =
  import.meta.env.VITE_GA_MEASUREMENT_ID || undefined;

/** Absolute URL of the site root, ending in a slash. */
export const siteUrl = new URL(
  import.meta.env.BASE_URL,
  import.meta.env.VITE_SITE_ORIGIN,
).href;
