import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";

import App from "./App";
import { Provider } from "./charSheets/root/services/store";
import { CURRENT_VERSION } from "./constants";
import { i18n } from "./i18n";

export const render = (url: string, lang: "ru" | "en"): string => {
  globalThis.GLOBAL_DEFAULT_LANG = lang;
  i18n.changeLanguage(lang);
  return renderToString(
    <StaticRouter location={url}>
      <Provider>
        <App />
      </Provider>
    </StaticRouter>,
  );
};

export { CURRENT_VERSION };
