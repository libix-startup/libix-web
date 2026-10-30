import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n/index.js';
import { getLocalizedPath } from '../routing.js';

export default function Navbar() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState('#beranda');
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

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : 'unset';
  }, [mobileMenuOpen]);

  const menuItems = [
    { nameKey: 'nav.beranda', href: '#beranda', id: 'beranda' },
    { nameKey: 'nav.tentang', href: '#tentang', id: 'tentang' },
    //{ nameKey: 'nav.klien', href: '#klien', id: 'klien' },
    { nameKey: 'nav.blog', href: '#blog', id: 'blog' },
    { nameKey: 'nav.support', href: '#support', id: 'support' },
    { nameKey: 'nav.biaya', href: '#biaya', id: 'biaya' },
  ];

  const navigate = useNavigate();
  const location = useLocation();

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

  const produkItems = [
    { name: 'Software As a Service', href: getLocalizedPath('saas', lang) },
    { name: 'Web & App Development', href: getLocalizedPath('development', lang) },
    { name: 'Web & App Maintenance', href: getLocalizedPath('maintenance', lang) },
    { name: 'Apps & Games', href: getLocalizedPath('apps', lang) },
    { name: 'Artificial intelligence (AI)', href: getLocalizedPath('ai', lang) },
  ];

  return (
    <>
      <nav className={`fixed top-0 w-full z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#070b14]/90 backdrop-blur-md border-cyan-500/20 shadow-[0_4px_20px_rgba(6,182,212,0.15)] py-2.5'
          : 'bg-[#070b14]/60 backdrop-blur-md border-cyan-500/10 py-4'
      }`}>
        <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center gap-2">

          {/* Logo */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <img
              src="/libix-logo.png"
              alt="Logo Libix"
              className="w-10 h-10 sm:w-13 sm:h-13 object-contain flex-shrink-0"
            />
            <span className="hidden sm:inline font-extrabold text-base sm:text-xl lg:text-2xl text-white tracking-wider truncate drop-shadow-[0_0_10px_rgba(6,182,212,0.4)]">
              LIBIX
            </span>
          </div>

          {/* Nav Links Desktop */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-300">
            {menuItems.map((item) => (
              <a
                key={item.nameKey}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className={`transition-all hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.6)] ${
                  activeMenu === item.href
                    ? 'text-cyan-400 border-b-2 border-cyan-400 pb-1 drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]'
                    : ''
                }`}
              >
                {t(item.nameKey)}
              </a>
            ))}

            {/* Dropdown Desktop */}
            <div className="relative" ref={dropdownRef} onMouseEnter={() => setDropdownOpen(true)}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.6)] transition-all pb-1 outline-none"
              >
                {t('nav.produk')}
                <i className={`fas fa-chevron-down text-xs transition-transform duration-200 ${dropdownOpen ? 'rotate-180 text-cyan-400' : ''}`}></i>
              </button>

              {dropdownOpen && (
                <div
                  className="absolute top-full left-0 mt-2 w-64 bg-slate-900/95 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] rounded-xl border border-cyan-500/30 overflow-hidden py-2 z-50"
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  {produkItems.map((item, idx) => (
                    <Link
                      key={idx}
                      to={item.href}
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2.5 hover:bg-cyan-500/10 text-slate-300 hover:text-cyan-400 transition-colors text-sm border-l-2 border-transparent hover:border-cyan-400"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Language Switcher & Hamburger */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="bg-slate-900/80 p-1 rounded-full border border-slate-800 flex items-center gap-0.5 shadow-inner">
              <button
                onClick={() => switchLang('id')}
                className={`px-2.5 py-1 rounded-full text-xs transition-all ${
                  lang === 'id'
                    ? 'bg-cyan-500 text-slate-950 font-extrabold shadow-[0_0_10px_rgba(6,182,212,0.6)]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                ID
              </button>
              <button
                onClick={() => switchLang('en')}
                className={`px-2.5 py-1 rounded-full text-xs transition-all ${
                  lang === 'en'
                    ? 'bg-cyan-500 text-slate-950 font-extrabold shadow-[0_0_10px_rgba(6,182,212,0.6)]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden flex flex-col items-center justify-center p-1 text-slate-200 hover:text-cyan-400 focus:outline-none transition-colors"
              aria-label="Open Menu"
            >
              <div className="flex flex-col gap-1 items-end w-6 mb-0.5">
                <span className="w-full h-0.5 bg-current rounded-full"></span>
                <span className="w-full h-0.5 bg-current rounded-full"></span>
                <span className="w-3.5 h-0.5 bg-current rounded-full"></span>
              </div>
              <span className="text-[9px] font-extrabold tracking-widest uppercase leading-none text-slate-400">MENU</span>
            </button>
          </div>

        </div>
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
        className={`fixed top-0 right-0 h-full w-[280px] sm:w-[320px] bg-[#070b14]/95 backdrop-blur-xl border-l border-cyan-500/20 z-50 shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out lg:hidden ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-5 border-b border-cyan-500/10 flex justify-between items-center">
          <span className="font-extrabold text-white text-lg tracking-wider drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]">LIBIX MENU</span>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="w-8 h-8 rounded-full bg-slate-900 border border-cyan-500/20 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400 transition-colors"
          >
            <i className="fas fa-times text-base"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-6 flex flex-col gap-1">
          {menuItems.map((item) => (
            <a
              key={item.nameKey}
              href={item.href}
              onClick={(e) => { handleNavClick(e, item); setMobileMenuOpen(false); }}
              className={`py-2.5 px-3 rounded-lg text-sm font-semibold transition-all ${
                activeMenu === item.href
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.2)]'
                  : 'text-slate-300 hover:bg-slate-900 hover:text-cyan-400'
              }`}
            >
              {t(item.nameKey)}
            </a>
          ))}

          <div className="pt-2">
            <button
              onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
              className="w-full flex justify-between items-center py-2.5 px-3 rounded-lg text-sm font-semibold text-slate-300 hover:bg-slate-900 hover:text-cyan-400 transition-colors"
            >
              <span>{t('nav.produk')}</span>
              <i className={`fas fa-chevron-down text-xs transition-transform duration-200 ${mobileDropdownOpen ? 'rotate-180 text-cyan-400' : ''}`}></i>
            </button>

            {mobileDropdownOpen && (
              <div className="ml-3 mt-1 pl-3 border-l-2 border-cyan-500/30 flex flex-col gap-1">
                {produkItems.map((item, idx) => (
                  <Link
                    key={idx}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2 text-xs font-medium text-slate-400 hover:text-cyan-400 transition-colors"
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
