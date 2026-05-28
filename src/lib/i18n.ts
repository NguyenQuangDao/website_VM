import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import viTranslations from "@/locales/vi.json";
import enTranslations from "@/locales/en.json";

// We initialize i18n with "vi" as the default language.
// This ensures that the server and the client render the exact same content
// during the initial hydration render, preventing any hydration mismatch.
i18n
  .use(initReactI18next)
  .init({
    resources: {
      vi: {
        translation: viTranslations
      },
      en: {
        translation: enTranslations
      }
    },
    lng: "vi", // Default language for SSR and initial client load
    fallbackLng: "vi",
    interpolation: {
      escapeValue: false // React already safes from XSS
    },
    react: {
      useSuspense: false // Avoid hydration mismatch issues with Suspense
    }
  });

// Save language preference to localStorage whenever it changes
if (typeof window !== "undefined") {
  i18n.on("languageChanged", (lng) => {
    window.localStorage.setItem("vinmoc_lang", lng);
  });
}

export default i18n;
