(function () {
    "use strict";

    const LANGUAGES = [
        "it", "en", "sq", "de", "fr", "es", "pt",
        "nl", "pl", "ro", "el", "tr", "ru", "uk",
        "ar", "he", "zh", "ja", "ko", "hi", "bn",
        "id", "sv"
    ];

    const DEFAULT_LANGUAGE = "it";
    const STORAGE_KEY = "elyzar_language";

    let currentLanguage = DEFAULT_LANGUAGE;

    function getTranslations() {
        return window.ELYZAR_TRANSLATIONS || {};
    }

    function translate(key, variables = {}) {
        const translations = getTranslations();

        let value =
            translations[currentLanguage]?.[key] ??
            translations[DEFAULT_LANGUAGE]?.[key] ??
            key;

        if (typeof value !== "string") return key;

        return value.replace(/\{\{(.*?)\}\}/g, (match, variable) => {
            return variables[variable.trim()] ?? match;
        });
    }

    function applyTranslations() {
        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.getAttribute("data-i18n");
            element.textContent = translate(key);
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
            const key = element.getAttribute("data-i18n-placeholder");
            element.placeholder = translate(key);
        });

        document.querySelectorAll("[data-i18n-title]").forEach(element => {
            const key = element.getAttribute("data-i18n-title");
            element.title = translate(key);
        });

        document.documentElement.lang = currentLanguage;
        document.documentElement.dir =
            ["ar", "he"].includes(currentLanguage) ? "rtl" : "ltr";

        document.querySelectorAll("[data-language-selector], #languageSelect")
            .forEach(selector => {
                selector.value = currentLanguage;
            });

        window.dispatchEvent(new CustomEvent("elyzar:languageChanged", {
            detail: { language: currentLanguage }
        }));
    }

    function setLanguage(language) {
        if (!LANGUAGES.includes(language)) return false;

        currentLanguage = language;

        try {
            localStorage.setItem(STORAGE_KEY, language);
        } catch (error) {
            console.warn("ELYZAR: impossibile salvare la lingua.");
        }

        applyTranslations();
        return true;
    }

    function init() {
        let savedLanguage = DEFAULT_LANGUAGE;

        try {
            savedLanguage = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANGUAGE;
        } catch (error) {}

        if (!LANGUAGES.includes(savedLanguage)) {
            savedLanguage = DEFAULT_LANGUAGE;
        }

        currentLanguage = savedLanguage;
        applyTranslations();

        document.addEventListener("change", event => {
            if (
                event.target.matches("[data-language-selector]") ||
                event.target.matches("#languageSelect")
            ) {
                setLanguage(event.target.value);
            }
        });
    }

    window.ELYZAR_I18N = {
        languages: LANGUAGES,
        translate,
        setLanguage,
        getLanguage: () => currentLanguage,
        applyTranslations
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
