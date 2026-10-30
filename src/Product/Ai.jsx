import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layouts/Navbar';
import Footer from '../layouts/Footer';
import Wa from '../layouts/Wa';
import Robot1 from '../layouts/Robot1';
import Robot2 from '../layouts/Robot2';
import vixaticLogo from '../assets/logos/vixatic-logo.jpg';

export default function Ai() {
  const { t } = useTranslation();
  const [wipOpen, setWipOpen] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="font-sans bg-[#070b14] text-slate-100 min-h-screen selection:bg-violet-500 selection:text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden border-b border-cyan-500/10">
        <div className="absolute inset-0 z-0 bg-cover bg-center" style={{ backgroundImage: "url('/hero.gif')" }}>
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#070b14]/80 via-[#070b14]/60 to-[#070b14]"></div>
        </div>
        <div className="relative z-10 px-4 w-full max-w-5xl mx-auto">
          <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@600;700&family=Orbitron:wght@700;900&display=swap');
            @keyframes lxWrapSlide { 0%{transform:scaleX(0);opacity:0} 8%{opacity:1} 100%{transform:scaleX(1);opacity:1} }
            @keyframes lxLineDraw  { 0%{transform:scaleX(0);opacity:0} 100%{transform:scaleX(1);opacity:1} }
            @keyframes lxContentIn { 0%{opacity:0;transform:scale(0.94)} 100%{opacity:1;transform:scale(1)} }
            @keyframes lxNeonPulse { 0%,100%{filter:drop-shadow(0 0 5px rgba(59,130,246,.5)) drop-shadow(0 0 10px rgba(29,78,216,.28))} 50%{filter:drop-shadow(0 0 9px rgba(59,130,246,.7)) drop-shadow(0 0 18px rgba(29,78,216,.4))} }
            .lx-wrap { transform-origin:left center; animation:lxWrapSlide .6s cubic-bezier(.22,.61,.36,1) both }
            .lx-line-t{ transform-origin:left center; animation:lxLineDraw .45s ease .55s both }
            .lx-line-b{ transform-origin:right center; animation:lxLineDraw .45s ease .55s both }
            .lx-content { animation:lxContentIn .5s ease .45s both }
            .lx-text { animation:lxNeonPulse 3.5s ease-in-out 1.2s infinite }
            @media(prefers-reduced-motion:reduce){.lx-wrap,.lx-line-t,.lx-line-b,.lx-content,.lx-text{animation:none!important;opacity:1!important;transform:none!important}}
            @keyframes gradientShift { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
            .animate-gradient-active { background-size:200% 200%; animation:gradientShift 5s ease infinite; }
          `}</style>
          <div className="lx-wrap relative">
            {/* Frame neon polygon chamfer */}
            <div
              className="absolute inset-0 pointer-events-none z-20"
              style={{ clipPath:'polygon(40px 0,100% 0,100% calc(100% - 40px),calc(100% - 40px) 100%,0 100%,0 40px)', background:'linear-gradient(90deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) top/100% 2px no-repeat,linear-gradient(90deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) bottom/100% 2px no-repeat,linear-gradient(180deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) left/2px 100% no-repeat,linear-gradient(180deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) right/2px 100% no-repeat', boxShadow:'0 0 16px rgba(29,78,216,0.5), 0 0 30px rgba(29,78,216,0.2)' }}
            />
            {/* Panel — polygon chamfer terjaga karena animasi ada di wrapper */}
            <div
              className="relative bg-slate-900/75 backdrop-blur-md p-8 md:p-14 text-center overflow-hidden"
              style={{ clipPath:'polygon(40px 0,100% 0,100% calc(100% - 40px),calc(100% - 40px) 100%,0 100%,0 40px)' }}
            >
              <div className="lx-line-t absolute top-0 left-10 w-20 h-[2px] bg-gradient-to-r from-blue-500 to-slate-300/80" style={{ boxShadow:'0 0 8px rgba(59,130,246,0.7)' }}></div>
              <div className="lx-line-b absolute bottom-0 right-10 w-20 h-[2px] bg-gradient-to-l from-blue-500 to-slate-300/80" style={{ boxShadow:'0 0 8px rgba(148,163,184,0.6)' }}></div>
              <div className="lx-content">
                <div className="inline-flex flex-col items-center mb-3">
                  <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{t('ai_page.hero_label')}</span>
                  <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2"><path d="M 0 0 L 20 8 L 40 0"/></svg>
                </div>
                <svg className="lx-text w-[92%] max-w-xl sm:max-w-2xl md:max-w-4xl mx-auto block" viewBox="0 0 880 155" preserveAspectRatio="xMidYMid meet" role="img" aria-label="LIBIX" style={{ filter:'drop-shadow(0 0 6px rgba(59,130,246,0.55)) drop-shadow(0 0 12px rgba(29,78,216,0.3))' }}>
                  <defs><linearGradient id="lxStrokeAI" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#1d4ed8"><animate attributeName="stop-color" values="#1d4ed8;#e2e8f0;#1d4ed8" dur="5s" repeatCount="indefinite"/></stop><stop offset="40%" stopColor="#94a3b8"><animate attributeName="stop-color" values="#94a3b8;#2563eb;#94a3b8" dur="5s" repeatCount="indefinite"/></stop><stop offset="70%" stopColor="#e2e8f0"><animate attributeName="stop-color" values="#e2e8f0;#1d4ed8;#e2e8f0" dur="5s" repeatCount="indefinite"/></stop><stop offset="100%" stopColor="#1d4ed8"><animate attributeName="stop-color" values="#1d4ed8;#e2e8f0;#1d4ed8" dur="5s" repeatCount="indefinite"/></stop></linearGradient></defs>
                  <text x="50%" y="52%" textAnchor="middle" dominantBaseline="central" fontFamily="'Rajdhani','Orbitron',sans-serif" fontWeight="700" fontSize="118" letterSpacing="16" fill="#ffffff" stroke="url(#lxStrokeAI)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" style={{paintOrder:'stroke'}}>LIBIX</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full z-20">
          <div className="h-[2px] w-full bg-cyan-400 shadow-[0_0_15px_#06b6d4,0_0_30px_#06b6d4]"></div>
        </div>
      </section>

      {/* FITUR VIXATIC */}
      <section className="py-28 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="bg-slate-900/70 backdrop-blur-md border border-green-500/30 rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-[0_0_40px_rgba(34,197,94,0.15)] hover:shadow-[0_0_50px_rgba(20,184,166,0.25)] transition-all duration-500 group">
            <div className="absolute -top-20 -left-20 w-80 h-80 bg-green-500/20 rounded-full blur-3xl animate-pulse pointer-events-none"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-teal-500/15 rounded-full blur-3xl animate-pulse delay-700 pointer-events-none"></div>
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl animate-pulse delay-1000 pointer-events-none"></div>

            {/* Header */}
            <div className="text-center mb-12 relative z-10 flex flex-col items-center">
              <div className="p-[2px] rounded-2xl bg-gradient-to-r from-green-400 via-teal-400 to-blue-500 animate-gradient-active mb-5 shadow-[0_0_25px_rgba(34,197,94,0.4)] group-hover:scale-105 transition-transform duration-300">
                <div className="w-20 h-20 bg-slate-950 rounded-2xl p-2 flex items-center justify-center">
                  <img src={vixaticLogo} alt="VIXATIC Logo" className="w-full h-full object-cover rounded-xl" />
                </div>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-teal-400 to-blue-400 animate-gradient-active mb-2 tracking-tight">
                VIXATIC
              </h2>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{t('ai_page.vixatic_subtitle')}</h3>
              <p className="text-slate-400 text-sm md:text-base max-w-xl">
                {t('ai_page.vixatic_desc').replace('VIXATIC', '')}
                <span className="text-green-400 font-semibold">VIXATIC</span>
                {t('ai_page.vixatic_desc').split('VIXATIC')[1]}
              </p>
            </div>

            {/* Grid Features */}
            <div className="grid md:grid-cols-2 gap-8 relative z-10">
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/80 p-7 rounded-2xl hover:border-green-500/60 hover:shadow-[0_0_25px_rgba(34,197,94,0.25)] transition-all duration-300 group/card">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-teal-500/20 text-green-400 rounded-xl flex items-center justify-center text-2xl mb-5 border border-green-500/30 group-hover/card:scale-110 transition-transform">
                  <i className="fas fa-chart-pie"></i>
                </div>
                <h4 className="text-xl font-bold text-white mb-4">{t('ai_page.card1_title')}</h4>
                <ul className="space-y-3 text-sm text-slate-300">
                  {['card1_f1','card1_f2','card1_f3','card1_f4'].map((k) => (
                    <li key={k} className="flex items-start gap-2.5">
                      <i className="fas fa-check-circle text-blue-400 mt-1 shrink-0"></i>
                      <span>{t(`ai_page.${k}`)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/80 p-7 rounded-2xl hover:border-blue-500/60 hover:shadow-[0_0_25px_rgba(59,130,246,0.25)] transition-all duration-300 group/card">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500/20 to-blue-500/20 text-teal-400 rounded-xl flex items-center justify-center text-2xl mb-5 border border-teal-500/30 group-hover/card:scale-110 transition-transform">
                  <i className="fas fa-lightbulb"></i>
                </div>
                <h4 className="text-xl font-bold text-white mb-4">{t('ai_page.card2_title')}</h4>
                <ul className="space-y-3 text-sm text-slate-300">
                  {['card2_f1','card2_f2','card2_f3','card2_f4'].map((k) => (
                    <li key={k} className="flex items-start gap-2.5">
                      <i className="fas fa-check-circle text-blue-400 mt-1 shrink-0"></i>
                      <span>{t(`ai_page.${k}`)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAKET HARGA */}
      <section className="pb-20 relative">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-white mb-3">{t('ai_page.pkg_title')}</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-green-500 via-teal-400 to-blue-500 rounded-full mx-auto mb-4 shadow-[0_0_12px_rgba(34,197,94,0.5)]"></div>
            <p className="text-slate-400 text-sm">{t('ai_page.pkg_subtitle')}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* GRATIS */}
            <div className="bg-slate-900/50 border border-slate-800 hover:border-blue-500/50 hover:shadow-[0_0_25px_rgba(59,130,246,0.15)] rounded-3xl p-8 flex flex-col transition-all duration-300 group">
              <h4 className="text-white font-bold text-xl mb-2">{t('ai_page.pkg_free')}</h4>
              <p className="text-3xl font-extrabold text-blue-400 font-mono mb-1">Rp 0</p>
              <p className="text-xs text-slate-500 mb-6 pb-6 border-b border-slate-800">{t('ai_page.pkg_free_note')}</p>
              <ul className="space-y-4 text-sm text-slate-300 flex-grow mb-8">
                <li className="flex items-start gap-3"><i className="fas fa-file-upload text-blue-400 mt-1"></i><span>{t('ai_page.pkg_free_limit1')}</span></li>
                <li className="flex items-start gap-3">
                  <i className="fas fa-comments text-blue-400 mt-1"></i>
                  <span>{t('ai_page.pkg_free_limit2')}<br/><span className="text-[10px] text-slate-500">{t('ai_page.pkg_free_note2')}</span></span>
                </li>
              </ul>
              <div className="mt-auto">
                <div className="w-full text-center py-2.5 rounded-xl border border-slate-700 text-slate-400 group-hover:text-white group-hover:border-blue-500 transition-all duration-300 cursor-default">
                  {t('ai_page.pkg_free_btn')}
                </div>
              </div>
            </div>

            {/* PREMIUM */}
            <div className="bg-slate-900/80 border border-green-500/50 hover:border-green-400 rounded-3xl p-8 flex flex-col shadow-[0_0_30px_rgba(34,197,94,0.2)] relative transform md:-translate-y-4 transition-all duration-300 group">
              <div className="absolute top-0 right-0 bg-gradient-to-r from-green-500 to-teal-500 text-white text-[10px] font-bold px-4 py-1.5 rounded-bl-xl rounded-tr-3xl tracking-wider shadow-[0_0_10px_rgba(34,197,94,0.4)]">
                {t('ai_page.pkg_popular')}
              </div>
              <h4 className="text-white font-bold text-xl mb-2">{t('ai_page.pkg_premium')}</h4>
              <div className="flex items-baseline gap-2 mb-1">
                <p className="text-3xl font-extrabold text-white font-mono">Rp 110rb</p>
                <span className="text-sm text-slate-400">/bln</span>
              </div>
              <p className="text-[11px] text-green-300/80 mb-6 pb-6 border-b border-slate-800">{t('ai_page.pkg_premium_yearly')}</p>
              <ul className="space-y-4 text-sm text-slate-300 flex-grow mb-8">
                <li className="flex items-start gap-3"><i className="fas fa-file-upload text-green-400 mt-1"></i><span>{t('ai_page.pkg_premium_limit1')}</span></li>
                <li className="flex items-start gap-3">
                  <i className="fas fa-comments text-green-400 mt-1"></i>
                  <span>{t('ai_page.pkg_premium_limit2')}<br/><span className="text-[10px] text-slate-500">{t('ai_page.pkg_free_note2')}</span></span>
                </li>
              </ul>
              <div className="mt-auto">
                <div className="w-full text-center py-2.5 rounded-xl bg-gradient-to-r from-green-600 via-teal-500 to-green-600 hover:from-green-500 hover:to-teal-400 text-white font-semibold shadow-[0_0_20px_rgba(34,197,94,0.35)] transition-all duration-300 cursor-pointer">
                  {t('ai_page.pkg_premium_btn')}
                </div>
              </div>
            </div>

            {/* SUPER */}
            <div className="bg-slate-900/50 border border-slate-800 hover:border-teal-500/50 hover:shadow-[0_0_25px_rgba(20,184,166,0.15)] rounded-3xl p-8 flex flex-col transition-all duration-300 group">
              <h4 className="text-white font-bold text-xl mb-2">{t('ai_page.pkg_super')}</h4>
              <div className="flex items-baseline gap-2 mb-1">
                <p className="text-3xl font-extrabold text-teal-400 font-mono">Rp 235rb</p>
                <span className="text-sm text-slate-400">/bln</span>
              </div>
              <p className="text-[11px] text-slate-400 mb-6 pb-6 border-b border-slate-800">{t('ai_page.pkg_super_yearly')}</p>
              <ul className="space-y-4 text-sm text-slate-300 flex-grow mb-8">
                <li className="flex items-start gap-3"><i className="fas fa-file-upload text-teal-400 mt-1"></i><span>{t('ai_page.pkg_super_limit1')}</span></li>
                <li className="flex items-start gap-3">
                  <i className="fas fa-comments text-teal-400 mt-1"></i>
                  <span>{t('ai_page.pkg_super_limit2')}<br/><span className="text-[10px] text-slate-500">{t('ai_page.pkg_free_note2')}</span></span>
                </li>
              </ul>
              <div className="mt-auto">
                <div className="w-full text-center py-2.5 rounded-xl border border-slate-700 text-slate-400 group-hover:text-white group-hover:border-teal-500 transition-all duration-300 cursor-pointer">
                  {t('ai_page.pkg_super_btn')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRESS */}
      <section className="pb-28">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="bg-gradient-to-r from-green-950/40 via-slate-900/90 to-blue-950/40 border border-green-500/30 rounded-2xl p-8 text-center backdrop-blur-md shadow-[0_0_35px_rgba(34,197,94,0.15)] hover:border-green-500/50 hover:shadow-[0_0_40px_rgba(20,184,166,0.2)] transition-all duration-500">
            <h3 className="text-2xl font-bold text-white mb-3">{t('ai_page.progress_title')}</h3>
            <p className="text-slate-300 text-sm mb-6 max-w-lg mx-auto leading-relaxed">{t('ai_page.progress_desc')}</p>
            <button
              onClick={() => setWipOpen(true)}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 via-teal-500 to-blue-600 animate-gradient-active text-white font-semibold px-8 py-3 rounded-full shadow-[0_0_25px_rgba(34,197,94,0.4)] hover:shadow-[0_0_35px_rgba(20,184,166,0.6)] hover:scale-105 transition-all duration-300"
            >
              <i className="fas fa-rocket"></i> {t('ai_page.progress_btn')}
            </button>
          </div>
        </div>
      </section>

      {wipOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={() => setWipOpen(false)}>
          <div
            className="relative w-full max-w-sm bg-slate-900 rounded-2xl border border-cyan-500/40 shadow-[0_0_50px_rgba(6,182,212,0.2)] p-8 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setWipOpen(false)} className="absolute top-4 right-4 bg-slate-800 text-slate-400 w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-700 hover:text-white transition-colors border border-slate-700">
              <i className="fas fa-times text-xs"></i>
            </button>
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto mb-5">
              <i className="fas fa-tools text-cyan-400 text-2xl"></i>
            </div>
            <h3 className="text-xl font-extrabold text-white mb-3">{t('appgame_page.wip_title')}</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">{t('appgame_page.wip_desc')}</p>
            <button
              onClick={() => setWipOpen(false)}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-6 py-2.5 rounded-full transition-all duration-300 text-sm"
            >
              <i className="fas fa-check"></i>
              OK
            </button>
          </div>
        </div>
      )}

      <Footer />
      <Wa />
      <Robot1 />
      <Robot2 />
    </div>
  );
}
