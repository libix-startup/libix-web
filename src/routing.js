export const PAGE_PATHS = {
  about: { id: '/tentang-kami', en: '/about-us' },
  faq: { id: '/pertanyaan-umum', en: '/frequently-asked-questions' },
  privacy: { id: '/kebijakan-privasi', en: '/privacy-policy' },
  terms: { id: '/syarat-dan-ketentuan', en: '/terms-and-conditions' },
  saas: { id: '/aplikasi-langganan', en: '/subscription-software' },
  development: { id: '/pengembangan-web-aplikasi', en: '/web-app-development' },
  maintenance: { id: '/pemeliharaan-web-aplikasi', en: '/web-app-maintenance' },
  apps: { id: '/aplikasi-dan-game', en: '/apps-and-games' },
  ai: { id: '/kecerdasan-buatan', en: '/artificial-intelligence' },
  partnership: { id: '/program-kemitraan', en: '/partnership-program' },
};

export const LEGACY_PATHS = {
  '/about': 'about',
  '/faq': 'faq',
  '/terms-conditions': 'terms',
  '/product/saas': 'saas',
  '/product/development': 'development',
  '/product/maintenance': 'maintenance',
  '/product/app-and-game': 'apps',
  '/product/ai': 'ai',
  '/partnership': 'partnership',
};

export function getLocalizedPath(page, language) {
  if (page === 'home') return '/';
  return PAGE_PATHS[page]?.[language === 'id' ? 'id' : 'en'] ?? '/';
}

export function getPageForPath(pathname) {
  if (pathname === '/') return 'home';
  if (LEGACY_PATHS[pathname]) return LEGACY_PATHS[pathname];

  return Object.entries(PAGE_PATHS).find(([, paths]) =>
    Object.values(paths).includes(pathname)
  )?.[0] ?? null;
}

export function getLocalizedPathForPath(pathname, language) {
  const page = getPageForPath(pathname);
  return page ? getLocalizedPath(page, language) : pathname;
}
