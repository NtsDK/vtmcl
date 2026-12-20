import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import { defaultLang, resources } from "./i18nResources";

const defaultLanguage = globalThis.GLOBAL_DEFAULT_LANG || "en";

function initialLanguage(): "ru" | "en" {
  if (defaultLanguage === "en") return "en";
  try {
    return localStorage.getItem("i18nextLng") === "en" ? "en" : "ru";
  } catch {
    return defaultLanguage;
  }
}

i18n.use(initReactI18next).init({
  resources,
  lng: initialLanguage(),
  fallbackLng: defaultLanguage,
  interpolation: { escapeValue: false },
});

if (typeof document !== "undefined") {
  document.documentElement.lang = i18n.language;
  i18n.on("languageChanged", (language) => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem("i18nextLng", language);
    } catch {
      // Language switching still works when storage is disabled.
    }
  });
}

export { i18n };

// This stuff adds type checking of translation keys
declare module "react-i18next" {
  type DefaultResources2 = (typeof resources)[typeof defaultLang];
  interface Resources extends DefaultResources2 {}
}

declare module "i18next" {
  interface CustomTypeOptions {
    // defaultNS: typeof i18n["defaultNS"];
    resources: (typeof resources)["en"];
  }
}
