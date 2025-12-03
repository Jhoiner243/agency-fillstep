import { useEffect, useState } from "react";
import { translations } from "../translations";

export const useTranslate = () => {
    const [lang, setLang] = useState<'en' | 'es'>('en');
    const t = translations[lang];

  useEffect(() => {
    // Language detection
    const userLang = navigator.language || navigator.languages[0];
    if (userLang.startsWith('es')) {
      setLang('es');
    }
  }, []);

  return { lang, t, setLang };
}