(function () {
"use strict";

const LANGUAGES = [
{code:"it",name:"Italiano",locale:"it-IT"},
{code:"en",name:"English",locale:"en-US"},
{code:"sq",name:"Shqip",locale:"sq-AL"},
{code:"de",name:"Deutsch",locale:"de-DE"},
{code:"fr",name:"Français",locale:"fr-FR"},
{code:"es",name:"Español",locale:"es-ES"},
{code:"pt",name:"Português",locale:"pt-PT"},
{code:"nl",name:"Nederlands",locale:"nl-NL"},
{code:"pl",name:"Polski",locale:"pl-PL"},
{code:"ro",name:"Română",locale:"ro-RO"},
{code:"el",name:"Ελληνικά",locale:"el-GR"},
{code:"tr",name:"Türkçe",locale:"tr-TR"},
{code:"ru",name:"Русский",locale:"ru-RU"},
{code:"uk",name:"Українська",locale:"uk-UA"},
{code:"ar",name:"العربية",locale:"ar-SA"},
{code:"he",name:"עברית",locale:"he-IL"},
{code:"zh",name:"中文",locale:"zh-CN"},
{code:"ja",name:"日本語",locale:"ja-JP"},
{code:"ko",name:"한국어",locale:"ko-KR"},
{code:"hi",name:"हिन्दी",locale:"hi-IN"},
{code:"bn",name:"বাংলা",locale:"bn-BD"},
{code:"id",name:"Bahasa Indonesia",locale:"id-ID"},
{code:"sv",name:"Svenska",locale:"sv-SE"}
];

const DEFAULT_LANGUAGE = "en";
const STORAGE_KEY = "elyzar_language";

const RTL_LANGUAGES = ["ar","he"];

function getDictionaries() {
return {
...(window.ELYZAR_TRANSLATIONS || {}),
...(window.ELYZAR_EXTRA_TRANSLATIONS || {})
};
}

function getLanguage() {
try {
const saved = localStorage.getItem(STORAGE_KEY);
return LANGUAGES.some(l => l.code === saved) ? saved : DEFAULT_LANGUAGE;
} catch(e) {
return DEFAULT_LANGUAGE;
}
}

let currentLanguage = getLanguage();

function translate(key, variables = {}) {
const dictionaries = getDictionaries();

const dictionary =
dictionaries[currentLanguage] ||
dictionaries[DEFAULT_LANGUAGE] ||
{};

const fallback =
dictionaries[DEFAULT_LANGUAGE] || {};

let value =
dictionary[key] ??
fallback[key] ??
key;

if (typeof value !== "string") {
value = String(value);
}

Object.keys(variables).forEach(variable => {
value = value.replaceAll(
"{{" + variable + "}}",
String(variables[variable])
);
});

return value;
}

function applyTranslations(root = document) {

root.querySelectorAll("[data-i18n]").forEach(element => {
const key = element.getAttribute("data-i18n");
if(key) element.textContent = translate(key);
});

root.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
const key = element.getAttribute("data-i18n-placeholder");
if(key) element.setAttribute("placeholder",translate(key));
});

root.querySelectorAll("[data-i18n-title]").forEach(element => {
const key = element.getAttribute("data-i18n-title");
if(key) element.setAttribute("title",translate(key));
});

root.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
const key = element.getAttribute("data-i18n-aria-label");
if(key) element.setAttribute("aria-label",translate(key));
});

root.querySelectorAll("[data-i18n-value]").forEach(element => {
const key = element.getAttribute("data-i18n-value");
if(key) element.value = translate(key);
});

if(root === document || root === document.documentElement) {
document.documentElement.lang = currentLanguage;
document.documentElement.dir =
RTL_LANGUAGES.includes(currentLanguage) ? "rtl" : "ltr";
}

updateLanguageSelectors();
}

function updateLanguageSelectors() {
document.querySelectorAll("[data-language-selector]").forEach(selector => {
selector.value = currentLanguage;
});
}

function setLanguage(code) {
if(!LANGUAGES.some(language => language.code === code)) {
return false;
}

currentLanguage = code;

try {
localStorage.setItem(STORAGE_KEY,code);
} catch(e) {}

applyTranslations();

document.dispatchEvent(
new CustomEvent("elyzar:languageChanged",{
detail:{language:code}
})
);

return true;
}

function init() {

applyTranslations();

document.querySelectorAll("[data-language-selector]").forEach(selector => {
selector.addEventListener("change",function() {
setLanguage(this.value);
});
});

document.querySelectorAll("[data-language-selector]").forEach(selector => {
selector.innerHTML = LANGUAGES.map(language =>
`<option value="${language.code}">${language.name}</option>`
).join("");

selector.value = currentLanguage;
});

applyTranslations();

}

window.ELYZAR_I18N = {
languages:LANGUAGES,
translate,
setLanguage,
getLanguage:()=>currentLanguage,
getLocale:()=>{
const language = LANGUAGES.find(l=>l.code===currentLanguage);
return language ? language.locale : "it-IT";
},
applyTranslations
};

window.t = translate;

if(document.readyState === "loading") {
document.addEventListener("DOMContentLoaded",init);
} else {
init();
}

})();