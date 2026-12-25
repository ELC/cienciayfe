import { createRootRoute, Navigate } from "@tanstack/react-router";
import type { ReactElement } from "react";

import { AppLayout } from "../AppLayout.js";

function RedirectHome(): ReactElement {
  return <Navigate to="/" replace />;
}

export const Route = createRootRoute({
  component: AppLayout,
  notFoundComponent: RedirectHome,
});
