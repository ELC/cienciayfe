import type { ReactElement } from "react";
import { BrowserRouter } from "react-router-dom";

import { AppRoutes } from "./AppRoutes.js";

function App(): ReactElement {
  return (
    <BrowserRouter
      basename={import.meta.env.BASE_URL.replace(/\/$/, "") || undefined}
    >
      <main>
        <AppRoutes />
      </main>
    </BrowserRouter>
  );
}

export default App;
