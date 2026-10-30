import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { getLocalizedPath } from '../routing.js';

export default function Footer() {
  const { t, i18n } = useTranslation();
  const language = i18n.language?.startsWith('id') ? 'id' : 'en';

  return (
    <footer className="relative bg-[#070b14] text-slate-400 border-t border-cyan-500/20 overflow-hidden">
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_#22d3ee]"></div>

      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.15) 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}
      ></div>

      <div className="pt-16 pb-0 relative z-10">
        <div className="container mx-auto px-6 max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-12 pb-16">

          {/* Brand */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-900 border border-cyan-500/30 rounded-xl flex items-center justify-center shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                <img src="/libix-logo.png" alt="Logo Libix" className="w-7 h-7 object-contain rounded" />
              </div>
              <span className="font-extrabold text-lg text-white tracking-widest drop-shadow-[0_0_10px_rgba(6,182,212,0.3)]">
                LIBIX
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs text-justify hyphens-auto">
              {t('footer.desc')}
            </p>
            <div className="flex items-center gap-3 mt-1">
              <a
                href="https://wa.me/6286797574754"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-400 hover:text-cyan-400 hover:shadow-[0_0_15px_rgba(34,211,238,0.3)] flex items-center justify-center transition-all duration-300 text-slate-300"
                aria-label="WhatsApp"
              >
                <i className="fab fa-whatsapp text-lg"></i>
              </a>
              <a
                href="mailto:support@libix.tech"
                className="w-10 h-10 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-fuchsia-400 hover:text-fuchsia-400 hover:shadow-[0_0_15px_rgba(217,70,239,0.3)] flex items-center justify-center transition-all duration-300 text-slate-300"
                aria-label="Email"
              >
                <i className="fas fa-envelope text-base"></i>
              </a>
            </div>
          </div>

          {/* Navigasi */}
          <div className="flex flex-col gap-3">
            <h4 className="text-cyan-400 font-bold text-xs tracking-[0.2em] uppercase mb-2">{t('footer.nav_title')}</h4>
            {[
              { labelKey: 'footer.about', page: 'about' },
              { labelKey: 'footer.terms', page: 'terms' },
              { labelKey: 'footer.privacy', page: 'privacy' },
              { labelKey: 'footer.faq', page: 'faq' },
            ].map((link) => (
              <Link
                key={link.labelKey}
                to={getLocalizedPath(link.page, language)}
                className="text-sm text-slate-400 hover:text-cyan-300 transition-colors duration-200 w-fit flex items-center gap-2 group"
              >
                <i className="fas fa-chevron-right text-[9px] text-cyan-500/50 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all"></i>
                {t(link.labelKey)}
              </Link>
            ))}
          </div>

          {/* Kontak */}
          <div className="flex flex-col gap-4">
            <h4 className="text-cyan-400 font-bold text-xs tracking-[0.2em] uppercase mb-2">{t('footer.contact_title')}</h4>

            <a href="https://wa.me/6285797574754" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-slate-400 hover:text-cyan-300 transition-colors group">
              <span className="w-8 h-8 rounded-lg bg-slate-900 border border-cyan-500/20 group-hover:border-cyan-400 flex items-center justify-center flex-shrink-0 transition-all text-cyan-400">
                <i className="fab fa-whatsapp text-sm"></i>
              </span>
              <span>+62 857-9757-4754</span>
            </a>

            <a href="mailto:support@libix.tech" className="flex items-center gap-3 text-sm text-slate-400 hover:text-fuchsia-300 transition-colors group">
              <span className="w-8 h-8 rounded-lg bg-slate-900 border border-fuchsia-500/20 group-hover:border-fuchsia-400 flex items-center justify-center flex-shrink-0 transition-all text-fuchsia-400">
                <i className="fas fa-envelope text-sm"></i>
              </span>
              <span>support@libix.tech</span>
            </a>

            <div className="flex items-center gap-3 text-sm text-slate-400">
              <span className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center flex-shrink-0 text-slate-400">
                <i className="fas fa-map-marker-alt text-sm"></i>
              </span>
              <span>{t('footer.location')}</span>
            </div>

            <div className="flex items-center gap-3 mt-2 bg-slate-900/80 border border-cyan-500/30 rounded-2xl p-3.5 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.1)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400"></span>
              </span>
              <div>
                <p className="text-white text-xs font-semibold">{t('footer.support_active')}</p>
                <p className="text-slate-400 text-[11px]">{t('footer.support_hours')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-cyan-500/10 bg-[#05080f]">
          <div className="container mx-auto px-6 max-w-6xl py-5 justify-center items-center gap-2 text-xs text-slate-500">
            <span>&copy; {new Date().getFullYear()} LIBIX. {t('footer.copyright')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
