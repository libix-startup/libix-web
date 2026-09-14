import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layouts/Navbar';
import Footer from '../layouts/Footer';
import Wa from '../layouts/Wa';
import Robot1 from '../layouts/Robot1';
import Robot2 from '../layouts/Robot2';

export default function Maintenance() {
  const { t } = useTranslation();

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="font-sans bg-[#070b14] text-slate-100 min-h-screen selection:bg-cyan-500 selection:text-black">
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden border-b border-cyan-500/10">
        <div className="absolute inset-0 z-0 bg-cover bg-center" style={{ backgroundImage: "url('/hero.gif')" }}>
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#070b14]/80 via-[#070b14]/60 to-[#070b14]"></div>
        </div>
        <div className="relative z-10 px-4 w-full max-w-5xl mx-auto">
          <div
            className="relative bg-slate-900/70 backdrop-blur-md p-8 md:p-14 text-center shadow-[0_0_50px_rgba(6,182,212,0.25)] border-y border-cyan-500/50"
            style={{ clipPath: 'polygon(40px 0, 100% 0, 100% calc(100% - 40px), calc(100% - 40px) 100%, 0 100%, 0 40px)' }}
          >
            <div className="absolute top-0 left-10 w-20 h-[2px] bg-cyan-400 shadow-[0_0_10px_#22d3ee]"></div>
            <div className="absolute bottom-0 right-10 w-20 h-[2px] bg-cyan-400 shadow-[0_0_10px_#22d3ee]"></div>
            <style>{`
              @keyframes cyberGradient {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
              }
              .animate-cyber-text { background-size: 200% 200%; animation: cyberGradient 6s ease infinite; }
            `}</style>
            <div className="inline-flex flex-col items-center mb-3">
              <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{t('maintenance_page.hero_label')}</span>
              <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M 0 0 L 20 8 L 40 0" />
              </svg>
            </div>
            <h1 className="animate-cyber-text text-3xl sm:text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-400 to-fuchsia-500 mb-6 tracking-wide sm:tracking-tight drop-shadow-[0_0_25px_rgba(34,211,238,0.6)] pt-1 pb-3 leading-none">
              LIBIX TECHNOLOGY
            </h1>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full z-20">
          <div className="h-[2px] w-full bg-cyan-400 shadow-[0_0_15px_#06b6d4,0_0_30px_#06b6d4]"></div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="py-28">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="bg-gradient-to-r from-amber-900/30 via-slate-900/80 to-amber-900/30 border border-amber-500/40 rounded-2xl p-5 flex items-start sm:items-center gap-4 shadow-[0_0_20px_rgba(245,158,11,0.15)] backdrop-blur-md">
            <div className="w-12 h-12 flex-shrink-0 bg-amber-500/20 text-amber-400 rounded-full flex items-center justify-center text-2xl border border-amber-500/50">
              <i className="fas fa-info-circle"></i>
            </div>
            <div>
              <h4 className="text-amber-400 font-bold mb-1">{t('maintenance_page.notice_title')}</h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed text-justify hyphens-auto">
                {t('maintenance_page.notice_desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LIST LAYANAN */}
      <section className="pb-28">
        <div className="container mx-auto px-6 max-w-5xl space-y-8">

          {/* 1. BUG / ERROR */}
          <div className="bg-slate-900/60 backdrop-blur-md border border-red-500/30 rounded-3xl p-8 hover:shadow-[0_0_30px_rgba(239,68,68,0.15)] transition-all relative overflow-hidden group">
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-red-500/10 rounded-full blur-3xl group-hover:bg-red-500/20 transition-all duration-500"></div>
            <div className="flex items-center gap-4 mb-8 relative z-10">
              <div className="w-14 h-14 bg-red-500/10 text-red-400 border border-red-500/40 rounded-2xl flex items-center justify-center text-2xl shadow-[0_0_15px_rgba(239,68,68,0.2)]">
                <i className="fas fa-bug"></i>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white">{t('maintenance_page.bug_title')}</h2>
                <p className="text-red-400 text-sm">{t('maintenance_page.bug_subtitle')}</p>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-6 relative z-10">
              <div className="bg-slate-800/50 border border-slate-700 p-5 rounded-2xl hover:border-red-400/50 transition-colors">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-white font-bold">{t('maintenance_page.bug_light')}</span>
                  <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded font-mono">~ Rp 50.000</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed text-justify hyphens-auto">{t('maintenance_page.bug_light_desc')}</p>
              </div>
              <div className="bg-slate-800/50 border border-slate-700 p-5 rounded-2xl hover:border-red-400/50 transition-colors">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-white font-bold">{t('maintenance_page.bug_complex')}</span>
                  <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded font-mono">~ Rp 100.000</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed text-justify hyphens-auto">{t('maintenance_page.bug_complex_desc')}</p>
              </div>
              <div className="bg-slate-800/80 border border-red-500/40 p-5 rounded-2xl relative shadow-[0_0_15px_rgba(239,68,68,0.15)]">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-red-400 font-bold">{t('maintenance_page.bug_supercomplex')}</span>
                  <span className="text-xs bg-red-500 text-white px-2 py-1 rounded font-mono">~ Rp 210.000</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed text-justify hyphens-auto">{t('maintenance_page.bug_supercomplex_desc')}</p>
              </div>
            </div>
          </div>

          {/* 2. REFACTORING */}
          <div className="bg-slate-900/60 backdrop-blur-md border border-blue-500/30 rounded-3xl p-8 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all relative overflow-hidden group">
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all duration-500"></div>
            <div className="flex items-center gap-4 mb-8 relative z-10">
              <div className="w-14 h-14 bg-blue-500/10 text-blue-400 border border-blue-500/40 rounded-2xl flex items-center justify-center text-2xl shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                <i className="fas fa-project-diagram"></i>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white">{t('maintenance_page.refactor_title')}</h2>
                <p className="text-blue-400 text-sm">{t('maintenance_page.refactor_subtitle')}</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6 relative z-10">
              <div className="bg-slate-800/40 border border-slate-700/60 p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  <h4 className="text-white font-bold flex items-center gap-2 mb-3">
                    <i className="fas fa-folder-tree text-blue-400"></i> {t('maintenance_page.refactor_file_title')}
                  </h4>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4 text-justify hyphens-auto">{t('maintenance_page.refactor_file_desc')}</p>
                </div>
                <div className="inline-flex items-center w-fit border border-blue-500/30 bg-blue-500/10 rounded-lg px-3 py-1.5 mt-2">
                  <span className="text-xs text-blue-300 font-mono">Range: Rp 65.000 - Rp 700.000</span>
                </div>
              </div>
              <div className="bg-slate-800/40 border border-slate-700/60 p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  <h4 className="text-white font-bold flex items-center gap-2 mb-3">
                    <i className="fas fa-database text-blue-400"></i> {t('maintenance_page.refactor_db_title')}
                  </h4>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4 text-justify hyphens-auto">{t('maintenance_page.refactor_db_desc')}</p>
                </div>
                <div className="inline-flex items-center w-fit border border-blue-500/30 bg-blue-500/10 rounded-lg px-3 py-1.5 mt-2">
                  <span className="text-xs text-blue-300 font-mono">Range: Rp 50.000 - Rp 800.000</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3. FITUR BARU */}
          <div className="bg-slate-900/60 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-8 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all relative overflow-hidden group">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-cyan-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-500/10 transition-all duration-700"></div>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
              <div className="flex items-start gap-4 max-w-2xl">
                <div className="w-14 h-14 bg-cyan-500/10 text-cyan-400 border border-cyan-500/40 rounded-2xl flex-shrink-0 flex items-center justify-center text-2xl shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                  <i className="fas fa-plus-circle"></i>
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2">{t('maintenance_page.feature_title')}</h2>
                  <p className="text-slate-400 text-sm leading-relaxed mb-3 text-justify hyphens-auto">{t('maintenance_page.feature_desc')}</p>
                  <div className="flex flex-wrap gap-2">
                    {['Payment Gateway', 'Integrasi API', 'Fitur AI', '...'].map((tag) => (
                      <span key={tag} className="text-xs bg-slate-800 border border-slate-700 text-slate-300 px-2 py-1 rounded">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="w-full md:w-auto text-left md:text-right flex-shrink-0 border-t md:border-t-0 md:border-l border-slate-700 pt-5 md:pt-0 md:pl-8">
                <p className="text-slate-400 text-xs font-semibold mb-1 uppercase tracking-wider">{t('maintenance_page.feature_range_label')}</p>
                <p className="text-2xl font-bold text-cyan-400 font-mono mb-3">100k <span className="text-slate-500 text-lg">-</span> 2jt</p>
                <a
                  href="https://wa.me/6286797574754"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-5 py-2 text-sm rounded-full shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all duration-300"
                >
                  <i className="fab fa-whatsapp"></i> {t('maintenance_page.feature_btn')}
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      <Footer />
      <Wa />
      <Robot1 />
      <Robot2 />
    </div>
  );
}
