import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { HashRouter as Router } from "react-router-dom";

import App from "./App";
import { Provider } from "./charSheets/root/services/store";
import { ErrorBoundry } from "./uiLib/ErrorBoundry";
import { getCharSheetFromLS } from "./charSheets/root/infrastructure/lsDbService";

const root = document.getElementById("root")!;
const saved = getCharSheetFromLS();
const app = (
  <Provider saved={saved}>
    <React.StrictMode>
      <ErrorBoundry>
        <Router>
          <App />
        </Router>
      </ErrorBoundry>
    </React.StrictMode>
  </Provider>
);

// Only the default route with an empty sheet matches the static HTML.
if (
  root.firstElementChild &&
  !saved.sheet &&
  !saved.unreadable &&
  !location.hash &&
  document.documentElement.lang === globalThis.GLOBAL_DEFAULT_LANG
) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
