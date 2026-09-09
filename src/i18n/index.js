import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import id from './id.json';
import en from './en.json';

const PREF_KEY = 'libix_lang_pref'; // preferensi bahasa, persisten (localStorage)
const GEO_KEY  = 'libix_geo_done';  // flag geo selesai per page-load (sessionStorage)

function getBrowserLang() {
  const lang = navigator.language || navigator.userLanguage || '';
  return lang.startsWith('id') ? 'id' : 'en';
}

const savedLang = localStorage.getItem(PREF_KEY);
const initLang  = savedLang || getBrowserLang();

i18n
  .use(initReactI18next)
  .init({
    resources: {
      id: { translation: id },
      en: { translation: en },
    },
    lng: initLang,
    fallbackLng: 'id',
    interpolation: { escapeValue: false },
  });

if (savedLang) {
  // Preferensi sudah ada — tidak perlu geo, tandai selesai langsung
  sessionStorage.setItem(GEO_KEY, '1');
} else {
  // Pertama kali visit: jalankan geo-detection
  const controller = new AbortController();
  const timeoutId  = setTimeout(() => controller.abort(), 5000);

  fetch('https://ipapi.co/json/', { signal: controller.signal })
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => {
      const detected = data.country_code === 'ID' ? 'id' : 'en';
      localStorage.setItem(PREF_KEY, detected);
      i18n.changeLanguage(detected);
    })
    .catch(() => {
      const fallback = getBrowserLang();
      localStorage.setItem(PREF_KEY, fallback);
      i18n.changeLanguage(fallback);
    })
    .finally(() => {
      clearTimeout(timeoutId);
      sessionStorage.setItem(GEO_KEY, '1');
    });
}

export { PREF_KEY, GEO_KEY };
export default i18n;
