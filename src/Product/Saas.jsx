import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layouts/Navbar';
import Footer from '../layouts/Footer';
import Wa from '../layouts/Wa';
import Robot1 from '../layouts/Robot1';
import Robot2 from '../layouts/Robot2';
import flavoryLogo from '../assets/logos/flavory-logo.png';
import keyFlavoryLogo from '../assets/logos/keyflavory-logo.png';
import mineAiLogo from '../assets/logos/mineai-logo.jpg';
import isrsLogo from '../assets/logos/isrs-logo.jpg';
import flavory1 from '../assets/reviews/flavory1.png';
import flavory2 from '../assets/reviews/flavory2.png';
import keyFlavoryPreview from '../assets/reviews/keyflavory.png';
import isrsPreview from '../assets/reviews/isrs.png';

export default function Saas() {
  const { t } = useTranslation();

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [wipOpen, setWipOpen] = useState(false);

  const openModal = (imgSrc) => { setSelectedImage(imgSrc); setIsModalOpen(true); };
  const closeModal = () => { setIsModalOpen(false); setSelectedImage(null); };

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
          `}</style>

          {/* Wrapper — scaleX slide dari kiri, polygon chamfer di panel tidak tertimpa */}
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
                  <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{t('saas_page.hero_label')}</span>
                  <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2"><path d="M 0 0 L 20 8 L 40 0"/></svg>
                </div>
                <svg className="lx-text w-[92%] max-w-xl sm:max-w-2xl md:max-w-4xl mx-auto block" viewBox="0 0 880 155" preserveAspectRatio="xMidYMid meet" role="img" aria-label="LIBIX" style={{ filter:'drop-shadow(0 0 6px rgba(59,130,246,0.55)) drop-shadow(0 0 12px rgba(29,78,216,0.3))' }}>
                  <defs><linearGradient id="lxStrokeSS" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#1d4ed8"><animate attributeName="stop-color" values="#1d4ed8;#e2e8f0;#1d4ed8" dur="5s" repeatCount="indefinite"/></stop><stop offset="40%" stopColor="#94a3b8"><animate attributeName="stop-color" values="#94a3b8;#2563eb;#94a3b8" dur="5s" repeatCount="indefinite"/></stop><stop offset="70%" stopColor="#e2e8f0"><animate attributeName="stop-color" values="#e2e8f0;#1d4ed8;#e2e8f0" dur="5s" repeatCount="indefinite"/></stop><stop offset="100%" stopColor="#1d4ed8"><animate attributeName="stop-color" values="#1d4ed8;#e2e8f0;#1d4ed8" dur="5s" repeatCount="indefinite"/></stop></linearGradient></defs>
                  <text x="50%" y="52%" textAnchor="middle" dominantBaseline="central" fontFamily="'Rajdhani','Orbitron',sans-serif" fontWeight="700" fontSize="118" letterSpacing="16" fill="#ffffff" stroke="url(#lxStrokeSS)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" style={{paintOrder:'stroke'}}>LIBIX</text>
                </svg>
              </div>
            </div>
          </div>
        
        </div>

        <div className="absolute bottom-0 left-0 w-full z-20">
          <div className="h-[2px] w-full bg-cyan-400 shadow-[0_0_15px_#06b6d4,0_0_30px_#06b6d4]"></div>
        </div>
      </section>

      {/* PRODUCT LIST */}
      <section className="py-28">
        <div className="container mx-auto px-6 max-w-6xl space-y-16">

          {/* 1. FLAVORY.ID */}
          <div className="bg-slate-900/60 backdrop-blur-md border border-orange-500/20 rounded-3xl p-8 md:p-12 hover:border-orange-500/40 hover:shadow-[0_0_35px_rgba(249,115,22,0.25)] transition-all duration-300 relative overflow-hidden group">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br from-orange-500/10 to-cyan-500/10 rounded-full blur-3xl group-hover:from-orange-500/20 group-hover:to-cyan-500/20 transition-all duration-500"></div>

            <div className="flex flex-col md:flex-row gap-10 items-start relative z-10">
              <div className="w-full md:w-1/3">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500/10 to-cyan-500/10 border border-orange-500/30 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(249,115,22,0.3)] p-2.5">
                  <img src={flavoryLogo} alt="Flavory Logo" className="w-full h-full object-contain" />
                </div>
                <h2 className="text-3xl font-extrabold text-white mb-3">Flavory.id</h2>
                <p className="text-cyan-400 font-medium mb-4">{t('saas_page.flavory_pos')}</p>
                <p className="text-slate-400 leading-relaxed text-sm mb-6 text-justify hyphens-auto">{t('saas_page.flavory_desc')}</p>

                <div className="mb-6">
                  <h4 className="text-white text-xs font-bold mb-3 border-b border-slate-700/50 pb-2">{t('saas_page.flavory_preview')}</h4>
                  <div className="flex gap-3">
                    <div className="w-1/2 aspect-video rounded-lg border border-orange-500/30 overflow-hidden cursor-pointer hover:border-orange-400 hover:scale-[1.03] transition-all duration-300 shadow-md" onClick={() => openModal(flavory1)}>
                      <img src={flavory1} alt="Preview Flavory 1" className="w-full h-full object-cover" />
                    </div>
                    <div className="w-1/2 aspect-video rounded-lg border border-orange-500/30 overflow-hidden cursor-pointer hover:border-orange-400 hover:scale-[1.03] transition-all duration-300 shadow-md" onClick={() => openModal(flavory2)}>
                      <img src={flavory2} alt="Preview Flavory 2" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-2 italic">{t('saas_page.flavory_click')}</p>
                </div>

                <a href="https://flavory.id" target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-950 via-orange-500 to-orange-500 hover:from-blue-900 hover:via-orange-400 hover:to-orange-400 text-white font-semibold px-6 py-2.5 rounded-full shadow-[0_0_20px_rgba(249,115,22,0.45)] transition-all duration-300">
                  <i className="fas fa-globe"></i> {t('saas_page.flavory_btn')}
                </a>
              </div>

              <div className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-white font-bold mb-3 border-b border-slate-700 pb-2">{t('saas_page.flavory_features_title')}</h4>
                  <ul className="space-y-2 text-sm text-slate-300">
                    {['flavory_f1','flavory_f2','flavory_f3','flavory_f4','flavory_f5','flavory_f6','flavory_f7','flavory_f8','flavory_f9','flavory_f10'].map((k) => (
                      <li key={k}><i className="fas fa-check text-cyan-400 mr-2"></i>{t(`saas_page.${k}`)}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-slate-800/50 p-5 rounded-2xl border border-slate-700">
                  <h4 className="text-white font-bold mb-3">{t('saas_page.flavory_pkg_title')}</h4>
                  <p className="text-xs text-slate-400 mb-3">{t('saas_page.flavory_pkg_note')}</p>
                  <ul className="space-y-2 text-sm font-medium">
                    <li className="flex justify-between"><span className="text-slate-300">{t('saas_page.flavory_pkg_trial')}</span><span className="text-green-400">{t('saas_page.flavory_pkg_trial_price')}</span></li>
                    <li className="flex justify-between"><span className="text-slate-300">{t('saas_page.flavory_pkg_eksklusif')}</span><span className="text-cyan-400">{t('saas_page.flavory_pkg_eksklusif_price')}</span></li>
                    <li className="flex justify-between"><span className="text-slate-300">{t('saas_page.flavory_pkg_super')}</span><span className="text-fuchsia-400">{t('saas_page.flavory_pkg_super_price')}</span></li>
                  </ul>
                  <div className="mt-4 text-xs text-slate-400 flex items-start gap-2">
                    <i className="fas fa-info-circle text-cyan-400 mt-0.5"></i>
                    <span>{t('saas_page.flavory_pkg_training')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. KEY.FLAVORY.ID */}
          <div className="bg-slate-900/60 backdrop-blur-md border border-orange-500/20 rounded-3xl p-8 md:p-12 hover:border-orange-500/40 hover:shadow-[0_0_35px_rgba(249,115,22,0.25)] transition-all duration-300 relative overflow-hidden group">
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-gradient-to-br from-orange-500/10 to-blue-600/10 rounded-full blur-3xl group-hover:from-orange-500/20 group-hover:to-blue-600/20 transition-all duration-500"></div>

            <div className="flex flex-col md:flex-row-reverse gap-10 items-start relative z-10">
              <div className="w-full md:w-1/3">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500/10 to-blue-600/10 border border-orange-500/30 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(249,115,22,0.3)] p-2.5">
                  <img src={keyFlavoryLogo} alt="Key.Flavory Logo" className="w-full h-full object-contain" />
                </div>
                <h2 className="text-3xl font-extrabold text-white mb-3">Key.Flavory.id</h2>
                <p className="text-orange-400 font-medium mb-4">{t('saas_page.key_hrms')}</p>
                <p className="text-slate-400 leading-relaxed text-sm mb-6 text-justify">{t('saas_page.key_desc')}</p>

                <div className="mb-6">
                  <h4 className="text-white text-xs font-bold mb-3 border-b border-slate-700/50 pb-2">{t('saas_page.key_preview')}</h4>
                  <div className="w-full aspect-video rounded-lg border border-orange-500/30 overflow-hidden cursor-pointer hover:border-orange-400 hover:scale-[1.03] transition-all duration-300 shadow-md" onClick={() => openModal(keyFlavoryPreview)}>
                    <img src={keyFlavoryPreview} alt="Preview Key.Flavory.id" className="w-full h-full object-cover" />
                  </div>
                  <p className="text-[10px] text-slate-500 mt-2 italic">{t('saas_page.key_click')}</p>
                </div>

                <a href="https://key.flavory.id" target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-950 via-orange-500 to-orange-500 hover:from-blue-900 hover:via-orange-400 hover:to-orange-400 text-white font-semibold px-6 py-2.5 rounded-full shadow-[0_0_20px_rgba(249,115,22,0.45)] transition-all duration-300">
                  <i className="fas fa-globe"></i> {t('saas_page.key_btn')}
                </a>
              </div>

              <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: 'fas fa-users-cog', titleKey: 'key_c1_title', descKey: 'key_c1_desc' },
                  { icon: 'fas fa-calendar-alt', titleKey: 'key_c2_title', descKey: 'key_c2_desc' },
                  { icon: 'fas fa-user-check', titleKey: 'key_c3_title', descKey: 'key_c3_desc' },
                  { icon: 'fas fa-chart-pie', titleKey: 'key_c4_title', descKey: 'key_c4_desc' },
                  { icon: 'fas fa-receipt', titleKey: 'key_c5_title', descKey: 'key_c5_desc' },
                  { icon: 'fas fa-wallet', titleKey: 'key_c6_title', descKey: 'key_c6_desc' },
                  { icon: 'fas fa-chart-line', titleKey: 'key_c7_title', descKey: 'key_c7_desc' },
                ].map((card, i) => (
                  <div key={i} className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50 hover:border-orange-500/40 transition-all duration-300">
                    <div className="text-orange-400 mb-3"><i className={`${card.icon} text-2xl`}></i></div>
                    <h4 className="text-white font-bold mb-2">{t(`saas_page.${card.titleKey}`)}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{t(`saas_page.${card.descKey}`)}</p>
                  </div>
                ))}

                {/* MineAI Card */}
                <div className="relative bg-gradient-to-br from-pink-500/20 via-orange-500/15 to-pink-600/25 border border-pink-500/40 p-6 rounded-2xl overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:border-pink-400 hover:shadow-[0_0_30px_rgba(236,72,153,0.35)] group/ai">
                  <span className="absolute top-4 right-4 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-pink-500"></span>
                  </span>
                  <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-pink-500/20 rounded-full blur-2xl group-hover/ai:bg-orange-500/30 transition-all duration-500"></div>
                  <div className="mb-3 flex items-center gap-2.5">
                    <img src={mineAiLogo} alt="MineAI Logo" className="w-7 h-7 rounded-lg object-cover border border-pink-400/40 shadow-[0_0_10px_rgba(236,72,153,0.4)]" />
                    <span className="text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded bg-pink-500/20 border border-pink-400/30 text-pink-300">AI Powered</span>
                  </div>
                  <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-orange-300 to-pink-200 font-bold mb-2 text-base">{t('saas_page.key_ai_title')}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed relative z-10">{t('saas_page.key_ai_desc')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* 3. ISRS */}
          <div className="bg-gradient-to-br from-slate-900/80 via-slate-900/90 to-emerald-950/40 backdrop-blur-md border border-emerald-500/30 rounded-3xl p-8 md:p-12 hover:border-emerald-400 hover:shadow-[0_0_35px_rgba(16,185,129,0.25)] transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-br from-blue-500/10 to-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="text-center mb-10 relative z-10">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500/10 to-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-[0_0_20px_rgba(16,185,129,0.3)] p-3">
                <img src={isrsLogo} alt="ISRS Logo" className="w-full h-full object-contain rounded-xl" />
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-2">ISRS</h2>
              <p className="text-emerald-400 font-medium mb-4 tracking-wider">Integrated School Resource System</p>
              <p className="text-slate-400 max-w-3xl mx-auto leading-relaxed text-sm">{t('saas_page.isrs_desc')}</p>

              <div className="max-w-2xl mx-auto mt-8">
                <h4 className="text-white text-xs md:text-sm font-bold mb-3 border-b border-emerald-700/50 pb-2 text-left">{t('saas_page.isrs_preview')}</h4>
                <div className="w-full aspect-video rounded-xl border border-emerald-500/30 overflow-hidden cursor-pointer hover:border-emerald-400 hover:scale-[1.03] transition-all duration-300 shadow-md hover:shadow-[0_0_25px_rgba(16,185,129,0.25)]" onClick={() => openModal(isrsPreview)}>
                  <img src={isrsPreview} alt="Preview ISRS" className="w-full h-full object-cover" />
                </div>
                <p className="text-[10px] text-slate-500 mt-2 italic text-left">{t('saas_page.isrs_click')}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 relative z-10 mb-10">
              <div className="md:col-span-1">
                <h4 className="text-white font-bold mb-4 border-b border-slate-700 pb-2">{t('saas_page.isrs_features_title')}</h4>
                <ul className="space-y-2 text-sm text-slate-300 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                  {['isrs_f1','isrs_f2','isrs_f3','isrs_f4','isrs_f5','isrs_f6','isrs_f7','isrs_f8','isrs_f9','isrs_f10'].map((k) => (
                    <li key={k}><i className="fas fa-check text-emerald-400 mr-2"></i>{t(`saas_page.${k}`)}</li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-2 grid sm:grid-cols-2 gap-6">
                <div className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700">
                  <h4 className="text-white font-bold mb-3 text-sm"><i className="fas fa-route text-emerald-400 mr-2"></i>{t('saas_page.isrs_process_title')}</h4>
                  <ol className="list-decimal list-inside space-y-1.5 text-xs text-slate-400 leading-relaxed">
                    {['isrs_process_1','isrs_process_2','isrs_process_3','isrs_process_4','isrs_process_5','isrs_process_6'].map((k) => (
                      <li key={k}>{t(`saas_page.${k}`)}</li>
                    ))}
                  </ol>
                  <p className="mt-3 text-[10px] text-slate-500 italic">{t('saas_page.isrs_process_note')}</p>
                </div>

                <div className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700 flex flex-col justify-between">
                  <div>
                    <h4 className="text-white font-bold mb-3 text-sm"><i className="fas fa-tags text-emerald-400 mr-2"></i>{t('saas_page.isrs_pkg_title')}</h4>
                    <div className="space-y-4">
                      <div>
                        <p className="text-slate-200 text-xs font-semibold mb-1">{t('saas_page.isrs_pkg_sub')}</p>
                        <p className="text-xs text-slate-400 leading-relaxed">{t('saas_page.isrs_pkg_sub_desc')}</p>
                      </div>
                      <div>
                        <p className="text-slate-200 text-xs font-semibold mb-1">{t('saas_page.isrs_pkg_owner')}</p>
                        <p className="text-xs text-slate-400 leading-relaxed">{t('saas_page.isrs_pkg_owner_desc')}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center relative z-10">
              <button
                onClick={() => setWipOpen(true)}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-700 via-teal-600 to-emerald-500 hover:from-blue-600 hover:via-teal-500 hover:to-emerald-400 text-white font-semibold px-8 py-3 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all duration-300">
                <i className="fas fa-globe text-lg"></i> {t('saas_page.isrs_btn')}
              </button>
            </div>
          </div>

        </div>
      </section>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(15, 23, 42, 0.5); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(6, 182, 212, 0.3); border-radius: 10px; }
      `}</style>

      {isModalOpen && selectedImage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={closeModal}>
          <div className="relative w-full max-w-5xl flex justify-center items-center">
            <button className="absolute -top-12 right-0 text-white hover:text-orange-400 text-4xl font-bold transition-colors z-10 focus:outline-none" onClick={closeModal} title="Close">
              &times;
            </button>
            <div className="relative rounded-2xl overflow-hidden border-2 border-orange-500/50 shadow-[0_0_30px_rgba(249,115,22,0.3)]" onClick={(e) => e.stopPropagation()}>
              <img src={selectedImage} alt="Full Preview" className="max-h-[85vh] w-auto max-w-full object-contain" />
            </div>
          </div>
        </div>
      )}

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
