import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n/index.js';
import { getLocalizedPath } from '../routing.js';

// --- KOMPONEN BANTU (bahasa visual sama dengan halaman utama) ---
const CHAMFER_SM = 'polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)';
const CHAMFER_XS = 'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)';
const GLOW_LINE = 'bg-cyan-400 shadow-[0_0_15px_#22d3ee,0_0_30px_#22d3ee]';

function Marker({ className = '' }) {
  return (
    <span className={`text-cyan-400 font-bold drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] whitespace-nowrap ${className}`}>
      &lt;-&gt;
    </span>
  );
}

// Wordmark: "LIBI" + logo LIBIX (yang berbentuk X) sebagai huruf terakhir.
// Logo PNG punya padding transparan, jadi gambar dibuat lebih besar dari huruf lalu
// dikompensasi margin negatif. Atur di <img> di bawah:
//   h-[1.8em]    → ukuran X (naikkan kalau masih kecil)
//   -ml-[0.45em] → kerapatan dengan huruf I (lebih negatif = lebih dempet)
//   -my-[0.375em] → agar tinggi navbar tidak ikut membesar
function Wordmark({ className = '' }) {
  return (
    <span
      className={`inline-flex items-center font-bold text-white tracking-wider drop-shadow-[0_0_10px_rgba(6,182,212,0.4)] ${className}`}
      style={{ fontFamily: "'Rajdhani','Orbitron',sans-serif" }}
      aria-label="LIBIX"
    >
      <span aria-hidden="true">LIBI</span>
      <img src="/libix-logo.png" alt="" aria-hidden="true" className="h-[1.9em] w-auto object-contain -ml-[0.43em] -my-[0.375em]" />
    </span>
  );
}

function LangButton({ active, onClick, children }) {
  return (
    <div style={{ filter: active ? 'drop-shadow(0 0 8px rgba(34,211,238,0.55))' : 'none' }}>
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        className={`px-3 py-1 text-xs transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 ${
          active ? 'bg-cyan-400 text-[#070b14] font-extrabold' : 'text-slate-400 hover:text-white font-semibold'
        }`}
        style={{ clipPath: CHAMFER_XS }}
      >
        {children}
      </button>
    </div>
  );
}

export default function Navbar() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Menu aktif: "Beranda" hanya di halaman utama (atau sesuai target scroll dari halaman lain).
  // Di halaman lain tidak ada menu anchor yang menyala.
  const [activeMenu, setActiveMenu] = useState(() => {
    if (location.pathname !== '/') return '';
    const pending = sessionStorage.getItem('scrollTarget');
    return pending ? `#${pending}` : '#beranda';
  });

  // Sinkronkan state tombol dengan bahasa aktif i18n (termasuk hasil deteksi geo)
  const [lang, setLang] = useState(i18n.language?.startsWith('id') ? 'id' : 'en');

  const dropdownRef = useRef(null);

  const switchLang = (l) => {
    setLang(l);
    i18n.changeLanguage(l);
    // Simpan pilihan manual ke localStorage agar persisten antar reload
    localStorage.setItem('libix_lang_pref', l);
  };

  // Sinkronkan tombol saat bahasa berubah dari luar (deteksi geo)
  useEffect(() => {
    const handleLangChange = (lng) => {
      setLang(lng.startsWith('id') ? 'id' : 'en');
    };
    i18n.on('languageChanged', handleLangChange);
    return () => i18n.off('languageChanged', handleLangChange);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Escape menutup dropdown dan sidebar mobile
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const menuItems = [
    { nameKey: 'nav.beranda', href: '#beranda', id: 'beranda' },
    { nameKey: 'nav.tentang', href: '#tentang', id: 'tentang' },
    { nameKey: 'nav.klien', href: '#klien', id: 'klien' },
    { nameKey: 'nav.blog', href: '#blog', id: 'blog' },
    { nameKey: 'nav.support', href: '#support', id: 'support' },
    { nameKey: 'nav.biaya', href: '#biaya', id: 'biaya' },
  ];

  const produkItems = [
    { name: 'Software As a Service', href: getLocalizedPath('saas', lang) },
    { name: 'Web & App Development', href: getLocalizedPath('development', lang) },
    { name: 'Web & App Maintenance', href: getLocalizedPath('maintenance', lang) },
    { name: 'Apps & Games', href: getLocalizedPath('apps', lang) },
    { name: 'Artificial intelligence (AI)', href: getLocalizedPath('ai', lang) },
  ];

  // "Produk" menyala saat sedang berada di salah satu halaman produk
  const isProdukActive = produkItems.some((p) => p.href === location.pathname);

  const handleNavClick = (e, item) => {
    e.preventDefault();
    setActiveMenu(item.href);
    setMobileMenuOpen(false);

    if (location.pathname !== '/') {
      sessionStorage.setItem('scrollTarget', item.id);
      navigate('/');
    } else {
      const target = document.getElementById(item.id);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Logo → beranda. Kalau sudah di beranda, scroll ke atas.
  const handleLogoClick = (e) => {
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      e.preventDefault();
      setActiveMenu('#beranda');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const desktopLinkBase = 'transition-all hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.6)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300';
  const desktopLinkActive = 'text-cyan-400 border-b-2 border-cyan-400 pb-1 drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]';

  return (
    <>
      <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#070b14]/90 backdrop-blur-md py-2.5'
          : 'bg-[#070b14]/60 backdrop-blur-md py-4'
      }`}>
        <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center gap-2">

          {/* Logo */}
          <Link
            to="/"
            onClick={handleLogoClick}
            aria-label="LIBIX — Beranda"
            className="flex items-center min-w-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
          >
            <Wordmark className="text-2xl sm:text-3xl" />
          </Link>

          {/* Nav Links Desktop */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-300">
            {menuItems.map((item) => (
              <a
                key={item.nameKey}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className={`${desktopLinkBase} ${activeMenu === item.href ? desktopLinkActive : ''}`}
              >
                {t(item.nameKey)}
              </a>
            ))}

            {/* Link Portofolio */}
            <Link
              to="/portofolio"
              className={`${desktopLinkBase} ${location.pathname === '/portofolio' ? desktopLinkActive : ''}`}
            >
              Portofolio
            </Link>

            {/* Dropdown Desktop */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                className={`flex items-center gap-1.5 ${desktopLinkBase} ${isProdukActive ? desktopLinkActive : 'pb-1'}`}
              >
                {t('nav.produk')}
                <i className={`fas fa-chevron-down text-xs transition-transform duration-200 ${dropdownOpen ? 'rotate-180 text-cyan-400' : ''}`}></i>
              </button>

              {dropdownOpen && (
                <div className="absolute top-full left-0 pt-2 w-72 z-50">
                  <div style={{ filter: 'drop-shadow(0 0 10px rgba(34,211,238,0.3))' }}>
                    <div
                      className="relative bg-slate-900/95 backdrop-blur-xl py-3"
                      style={{ clipPath: CHAMFER_SM }}
                    >
                      <div className="absolute top-0 left-4 right-0 h-[2px] bg-gradient-to-r from-blue-500 to-slate-300/80"></div>
                      {produkItems.map((item) => (
                        <Link
                          key={item.href}
                          to={item.href}
                          onClick={() => setDropdownOpen(false)}
                          className={`group flex items-center gap-3 px-5 py-2.5 text-sm border-l-2 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cyan-300 ${
                            location.pathname === item.href
                              ? 'border-cyan-400 text-cyan-400'
                              : 'border-transparent text-slate-300 hover:border-cyan-400 hover:text-cyan-400'
                          }`}
                        >
                          <Marker className={`text-xs transition-opacity duration-200 ${location.pathname === item.href ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Language Switcher & Hamburger */}
          <div className="flex items-center gap-4 flex-shrink-0">
            <div className="flex items-center gap-1" role="group" aria-label="Language">
              <LangButton active={lang === 'id'} onClick={() => switchLang('id')}>ID</LangButton>
              <span className="w-px h-4 bg-cyan-500/30" aria-hidden="true"></span>
              <LangButton active={lang === 'en'} onClick={() => switchLang('en')}>EN</LangButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden flex flex-col items-center justify-center p-1 text-slate-200 hover:text-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 transition-colors"
              aria-label="Open Menu"
            >
              <div className="flex flex-col gap-1 items-end w-6 mb-0.5">
                <span className="w-full h-0.5 bg-current"></span>
                <span className="w-full h-0.5 bg-current"></span>
                <span className="w-3.5 h-0.5 bg-current"></span>
              </div>
              <span className="text-[9px] font-extrabold tracking-widest uppercase leading-none text-slate-400">MENU</span>
            </button>
          </div>

        </div>

        {/* Garis glow di dasar navbar (sama seperti dasar hero) */}
        <div
          className={`absolute bottom-0 left-0 w-full h-[2px] transition-opacity duration-300 ${GLOW_LINE} ${scrolled ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden="true"
        ></div>
        <div
          className={`absolute bottom-0 left-0 w-full h-px bg-cyan-500/10 transition-opacity duration-300 ${scrolled ? 'opacity-0' : 'opacity-100'}`}
          aria-hidden="true"
        ></div>
      </nav>

      {/* Overlay Mobile */}
      <div
        className={`fixed inset-0 bg-black/70 backdrop-blur-sm z-50 transition-opacity duration-300 lg:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Sidebar Mobile */}
      <aside
        aria-hidden={!mobileMenuOpen}
        className={`fixed top-0 right-0 h-full w-[280px] sm:w-[320px] bg-[#070b14]/95 backdrop-blur-xl z-50 shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out lg:hidden ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Garis glow di sisi kiri sidebar */}
        <div className={`absolute left-0 top-0 h-full w-[2px] ${GLOW_LINE}`} aria-hidden="true"></div>

        <div className="p-5 pl-6 border-b border-cyan-500/10 flex justify-between items-center">
          <span className="flex items-baseline gap-3">
            <Wordmark className="text-2xl" />
            <span className="text-[10px] font-extrabold tracking-widest uppercase text-slate-400">MENU</span>
          </span>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close Menu"
            className="w-9 h-9 bg-slate-900 text-slate-400 hover:bg-cyan-400 hover:text-[#070b14] flex items-center justify-center transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            style={{ clipPath: CHAMFER_XS }}
          >
            <i className="fas fa-times text-base"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4 pl-6 pr-6 flex flex-col gap-1">
          {menuItems.map((item) => (
            <a
              key={item.nameKey}
              href={item.href}
              onClick={(e) => handleNavClick(e, item)}
              className={`py-3 px-4 text-sm font-semibold border-l-2 transition-colors duration-200 ${
                activeMenu === item.href
                  ? 'border-cyan-400 text-cyan-400'
                  : 'border-transparent text-slate-300 hover:border-cyan-500/40 hover:text-cyan-400'
              }`}
            >
              {t(item.nameKey)}
            </a>
          ))}

          {/* Link Portofolio Mobile */}
          <Link
            to="/portofolio"
            onClick={() => setMobileMenuOpen(false)}
            className={`py-3 px-4 text-sm font-semibold border-l-2 transition-colors duration-200 ${
              location.pathname === '/portofolio'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-300 hover:border-cyan-500/40 hover:text-cyan-400'
            }`}
          >
            Portofolio
          </Link>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
              aria-expanded={mobileDropdownOpen}
              className={`w-full flex justify-between items-center py-3 px-4 text-sm font-semibold border-l-2 transition-colors duration-200 ${
                isProdukActive
                  ? 'border-cyan-400 text-cyan-400'
                  : 'border-transparent text-slate-300 hover:border-cyan-500/40 hover:text-cyan-400'
              }`}
            >
              <span>{t('nav.produk')}</span>
              <i className={`fas fa-chevron-down text-xs transition-transform duration-200 ${mobileDropdownOpen ? 'rotate-180 text-cyan-400' : ''}`}></i>
            </button>

            {mobileDropdownOpen && (
              <div className="ml-4 mt-1 pl-4 border-l-2 border-cyan-500/30 flex flex-col gap-1">
                {produkItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`py-2 text-xs font-medium transition-colors duration-200 ${
                      location.pathname === item.href ? 'text-cyan-400' : 'text-slate-400 hover:text-cyan-400'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="p-5 border-t border-cyan-500/10 bg-slate-950/50 text-center">
          <p className="text-xs text-slate-500">© LIBIX</p>
        </div>
      </aside>
    </>
  );
}