import i18next from "i18next";
import i18nextBrowserLanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import resources from "./translations";

const i18nInstance = i18next
    .use(i18nextBrowserLanguageDetector)
    .use(initReactI18next);

i18nInstance.init({
    resources,
    fallbackLng: "en",
    interpolation: { escapeValue: false }
});

export default i18nInstance;