import type { ReactElement } from "react";
import { BrowserRouter, Navigate, useRoutes } from "react-router-dom";

import { featureRoutes } from "@features";
import { routerBasename } from "@shared";

import { AppLayout } from "./AppLayout.js";

function AppRoutes(): ReactElement | null {
  return useRoutes([
    {
      element: <AppLayout />,
      children: [
        ...featureRoutes,
        { path: "*", element: <Navigate to="/" replace /> },
      ],
    },
  ]);
}

function App(): ReactElement {
  return (
    <BrowserRouter basename={routerBasename}>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
