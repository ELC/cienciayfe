import type { router } from "./app/index.js";

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
