import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import viTranslations from "@/locales/vi.json";
import enTranslations from "@/locales/en.json";

// Check if window is defined (client-side)
const isClient = typeof window !== "undefined";

i18n
  .use(LanguageDetector)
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
    fallbackLng: "vi",
    detection: {
      order: ["localStorage", "navigator"],
      lookupLocalStorage: "vinmoc_lang",
      caches: ["localStorage"]
    },
    interpolation: {
      escapeValue: false // React already safes from XSS
    },
    react: {
      useSuspense: false // Avoid hydration mismatch issues with Suspense
    }
  });

export default i18n;
