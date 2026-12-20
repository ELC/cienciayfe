import type { ReactElement } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import { features } from "@features";

import { HomePage } from "./HomePage.js";

export function AppRoutes(): ReactElement {
  return (
    <Routes>
      <Route index element={<HomePage />} />
      {features.routeElements()}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
