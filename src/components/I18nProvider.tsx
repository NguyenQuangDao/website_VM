"use client";

import React, { useEffect, useState } from "react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n";

export default function I18nProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Detect and apply language on the client side after mounting.
    // This avoids hydration mismatches because the initial render always uses the default "vi" language.
    const savedLang = window.localStorage.getItem("vinmoc_lang");
    if (savedLang && (savedLang === "vi" || savedLang === "en")) {
      if (i18n.language !== savedLang) {
        i18n.changeLanguage(savedLang);
      }
    } else {
      // Fallback to browser language detector
      const navLang = window.navigator.language || "";
      const detected = navLang.startsWith("vi") ? "vi" : navLang.startsWith("en") ? "en" : "vi";
      if (i18n.language !== detected) {
        i18n.changeLanguage(detected);
      }
    }
    setMounted(true);
  }, []);

  // Prevent server-client rendering mismatches on initial load by rendering children
  // with the default fallback language context.
  if (!mounted) {
    return <>{children}</>;
  }

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
