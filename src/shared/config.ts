export const routerBasename =
  import.meta.env.BASE_URL.replace(/\/$/, "") || undefined;

export const measurementId =
  import.meta.env.VITE_GA_MEASUREMENT_ID || undefined;
