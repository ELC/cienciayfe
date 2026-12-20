import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./app/index.js";
import "@styles/index.scss";

const root = document.getElementById("root");
if (!root) {
  throw new Error("Root element #root not found");
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
