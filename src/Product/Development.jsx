import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layouts/Navbar';
import Footer from '../layouts/Footer';
import Wa from '../layouts/Wa';
import Robot1 from '../layouts/Robot1';
import Robot2 from '../layouts/Robot2';

export default function Development() {
  const { t } = useTranslation();

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const techStack = [
    { name: 'HTML', icon: 'devicon-html5-plain colored' },
    { name: 'CSS', icon: 'devicon-css3-plain colored' },
    { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
    { name: 'TypeScript', icon: 'devicon-typescript-plain colored' },
    { name: 'PHP', icon: 'devicon-php-plain colored' },
    { name: 'MySQL', icon: 'devicon-mysql-plain colored' },
    { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored' },
    { name: 'Go', icon: 'devicon-go-original-wordmark colored' },
    { name: 'Dart', icon: 'devicon-dart-plain colored' },
    { name: 'Python', icon: 'devicon-python-plain colored' },
    { name: 'Svelte', icon: 'devicon-svelte-plain colored' },
    { name: 'Laravel', icon: 'devicon-laravel-plain colored' },
    { name: 'Flask', icon: 'devicon-flask-original text-slate-300' },
    { name: 'Flutter', icon: 'devicon-flutter-plain colored' },
    { name: 'Next.js', icon: 'devicon-nextjs-plain text-slate-300' },
    { name: 'Node.js', icon: 'devicon-nodejs-plain colored' },
    { name: 'React.js', icon: 'devicon-react-original colored' },
    { name: 'Vue.js', icon: 'devicon-vuejs-plain colored' },
    { name: 'Redis', icon: 'devicon-redis-plain colored' },
    { name: 'Java', icon: 'devicon-java-plain colored' },
    { name: 'Spring Boot', icon: 'devicon-spring-plain colored' },
    { name: 'C++', icon: 'devicon-cplusplus-plain colored' },
    { name: 'Qt', icon: 'devicon-qt-original colored' },
  ];

  const timelineSimple = [
    { stepKey: 'dev_page.timeline_s1', time: '1 Hari' },
    { stepKey: 'dev_page.timeline_s2', time: '1-2 Hari' },
    { stepKey: 'dev_page.timeline_s3', time: '5-10 Hari' },
    { stepKey: 'dev_page.timeline_s4', time: '1 Hari' },
    { stepKey: 'dev_page.timeline_s5', time: '1 Hari' },
    { stepKey: 'dev_page.timeline_s6', finalKey: 'dev_page.timeline_final' },
  ];
  const timelineComplex = [
    { stepKey: 'dev_page.timeline_s1', time: '1-2 Hari' },
    { stepKey: 'dev_page.timeline_s2', time: '2-3 Hari' },
    { stepKey: 'dev_page.timeline_s3', time: '14-21 Hari' },
    { stepKey: 'dev_page.timeline_s4', time: '1-2 Hari' },
    { stepKey: 'dev_page.timeline_s5', time: '1-2 Hari' },
    { stepKey: 'dev_page.timeline_s6', finalKey: 'dev_page.timeline_final' },
  ];
  const timelineSuper = [
    { stepKey: 'dev_page.timeline_s1', time: '2-4 Hari' },
    { stepKey: 'dev_page.timeline_s2', time: '3-4 Hari' },
    { stepKey: 'dev_page.timeline_s3', time: '30-60 Hari' },
    { stepKey: 'dev_page.timeline_s4', time: '4-5 Hari' },
    { stepKey: 'dev_page.timeline_s5', time: '5-7 Hari' },
    { stepKey: 'dev_page.timeline_s6', finalKey: 'dev_page.timeline_final' },
  ];

  const TimelineList = ({ steps, color = 'cyan' }) => (
    <ul className="space-y-3 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-cyan-500 before:via-slate-700 before:to-transparent">
      {steps.map((step, i) => (
        <li key={i} className="relative flex items-center justify-between pl-6 text-sm">
          <span className={`absolute left-0 w-4 h-4 bg-[#070b14] border-2 border-${color}-400 rounded-full`}></span>
          <span className="text-slate-300">{t(step.stepKey)}</span>
          <span className={`text-xs font-mono text-${color}-400 bg-${color}-500/10 px-2 py-0.5 rounded`}>
            {step.finalKey ? t(step.finalKey) : step.time}
          </span>
        </li>
      ))}
    </ul>
  );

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
                  <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{t('dev_page.hero_label')}</span>
                  <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2"><path d="M 0 0 L 20 8 L 40 0"/></svg>
                </div>
                <svg className="lx-text w-[92%] max-w-xl sm:max-w-2xl md:max-w-4xl mx-auto block" viewBox="0 0 880 155" preserveAspectRatio="xMidYMid meet" role="img" aria-label="LIBIX" style={{ filter:'drop-shadow(0 0 6px rgba(59,130,246,0.55)) drop-shadow(0 0 12px rgba(29,78,216,0.3))' }}>
                  <defs><linearGradient id="lxStrokeDV" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#1d4ed8"><animate attributeName="stop-color" values="#1d4ed8;#e2e8f0;#1d4ed8" dur="5s" repeatCount="indefinite"/></stop><stop offset="40%" stopColor="#94a3b8"><animate attributeName="stop-color" values="#94a3b8;#2563eb;#94a3b8" dur="5s" repeatCount="indefinite"/></stop><stop offset="70%" stopColor="#e2e8f0"><animate attributeName="stop-color" values="#e2e8f0;#1d4ed8;#e2e8f0" dur="5s" repeatCount="indefinite"/></stop><stop offset="100%" stopColor="#1d4ed8"><animate attributeName="stop-color" values="#1d4ed8;#e2e8f0;#1d4ed8" dur="5s" repeatCount="indefinite"/></stop></linearGradient></defs>
                  <text x="50%" y="52%" textAnchor="middle" dominantBaseline="central" fontFamily="'Rajdhani','Orbitron',sans-serif" fontWeight="700" fontSize="118" letterSpacing="16" fill="#ffffff" stroke="url(#lxStrokeDV)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" style={{paintOrder:'stroke'}}>LIBIX</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full z-20">
          <div className="h-[2px] w-full bg-cyan-400 shadow-[0_0_15px_#06b6d4,0_0_30px_#06b6d4]"></div>
        </div>
      </section>

      {/* BIAYA & PEMBAYARAN */}
      <section className="py-28">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-900/60 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-8 hover:shadow-[0_0_25px_rgba(6,182,212,0.15)] transition-all">
              <div className="w-12 h-12 bg-cyan-500/10 text-cyan-400 rounded-xl flex items-center justify-center mb-5 text-2xl border border-cyan-500/30">
                <i className="fas fa-hand-holding-usd"></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{t('dev_page.price_title')}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4 text-justify hyphens-auto">{t('dev_page.price_desc')}</p>
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 space-y-3">
                <div className="flex justify-between items-center pb-2 border-b border-slate-700">
                  <span className="text-sm font-semibold text-slate-300">{t('dev_page.dp')}</span>
                  <span className="text-cyan-400 font-bold">{t('dev_page.dp_val')}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-slate-700">
                  <span className="text-sm font-semibold text-slate-300">{t('dev_page.pelunasan')}</span>
                  <span className="text-green-400 font-bold">{t('dev_page.pelunasan_val')}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-slate-300">{t('dev_page.cicilan')}</span>
                  <span className="text-blue-400 font-bold">{t('dev_page.cicilan_val')}</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900/80 to-red-950/20 backdrop-blur-md border border-red-500/30 rounded-3xl p-8 hover:shadow-[0_0_25px_rgba(239,68,68,0.15)] transition-all">
              <div className="w-12 h-12 bg-red-500/10 text-red-400 rounded-xl flex items-center justify-center mb-5 text-2xl border border-red-500/30">
                <i className="fas fa-exclamation-triangle"></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{t('dev_page.handover_title')}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4 text-justify hyphens-auto">{t('dev_page.handover_desc')}</p>
              <div className="bg-red-500/10 border border-red-500/30 p-4 rounded-xl text-xs text-red-200 leading-relaxed">
                <strong className="text-red-400 block mb-1">{t('dev_page.handover_warning_title')}</strong>
                {t('dev_page.handover_warning')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="pb-20 relative">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-white mb-4">{t('dev_page.timeline_title')}</h2>
            <div className="w-10 h-1 bg-cyan-400 rounded-full mx-auto mb-4"></div>
            <p className="text-slate-400 text-sm">{t('dev_page.timeline_subtitle')}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* SEDERHANA */}
            <div className="bg-slate-900/50 border border-slate-700 hover:border-cyan-400/50 rounded-2xl p-6 transition-colors">
              <h4 className="text-cyan-400 font-bold mb-1">{t('dev_page.timeline_simple')}</h4>
              <p className="text-xs text-slate-400 mb-5 pb-4 border-b border-slate-700">{t('dev_page.timeline_simple_note')}</p>
              <TimelineList steps={timelineSimple} color="cyan" />
            </div>

            {/* KOMPLEKS */}
            <div className="bg-slate-900/80 border border-cyan-500/30 hover:border-cyan-400 rounded-2xl p-6 shadow-[0_0_20px_rgba(6,182,212,0.1)] relative">
              <div className="absolute top-0 right-0 bg-cyan-500 text-black text-[10px] font-bold px-3 py-1 rounded-bl-lg rounded-tr-2xl">{t('dev_page.timeline_popular')}</div>
              <h4 className="text-cyan-400 font-bold mb-1">{t('dev_page.timeline_complex')}</h4>
              <p className="text-xs text-slate-400 mb-5 pb-4 border-b border-slate-700">{t('dev_page.timeline_complex_note')}</p>
              <TimelineList steps={timelineComplex} color="cyan" />
            </div>

            {/* SUPER KOMPLEKS */}
            <div className="bg-gradient-to-b from-slate-900/50 to-fuchsia-950/20 border border-fuchsia-500/30 hover:border-fuchsia-400 rounded-2xl p-6 transition-colors">
              <h4 className="text-fuchsia-400 font-bold mb-1">{t('dev_page.timeline_supercomplex')}</h4>
              <p className="text-xs text-slate-400 mb-5 pb-4 border-b border-slate-700">{t('dev_page.timeline_supercomplex_note')}</p>
              <ul className="space-y-3 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-fuchsia-500 before:via-slate-700 before:to-transparent">
                {timelineSuper.map((step, i) => (
                  <li key={i} className="relative flex items-center justify-between pl-6 text-sm">
                    <span className="absolute left-0 w-4 h-4 bg-[#070b14] border-2 border-fuchsia-400 rounded-full"></span>
                    <span className="text-slate-300">{t(step.stepKey)}</span>
                    <span className="text-xs font-mono text-fuchsia-400 bg-fuchsia-500/10 px-2 py-0.5 rounded">
                      {step.finalKey ? t(step.finalKey) : step.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERABLES */}
      <section className="pb-20">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl overflow-hidden backdrop-blur-md">
            <div className="grid md:grid-cols-2">
              <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-slate-800">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <i className="fas fa-box-open text-cyan-400"></i> {t('dev_page.deliverable_title')}
                </h3>
                <ul className="space-y-4">
                  {[
                    { titleKey: 'dev_page.d1_title', descKey: 'dev_page.d1_desc' },
                    { titleKey: 'dev_page.d2_title', descKey: 'dev_page.d2_desc' },
                    { titleKey: 'dev_page.d3_title', descKey: 'dev_page.d3_desc' },
                    { titleKey: 'dev_page.d4_title', descKey: 'dev_page.d4_desc' },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <i className="fas fa-check-circle text-cyan-400 mt-1"></i>
                      <div>
                        <p className="text-slate-200 font-medium">{t(item.titleKey)}</p>
                        <p className="text-xs text-slate-400">{t(item.descKey)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-8 md:p-12 bg-gradient-to-br from-slate-900/40 to-blue-900/20 relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-bl-full blur-2xl"></div>
                <h3 className="text-2xl font-bold text-white mb-3 flex items-center gap-3">
                  <i className="fas fa-gift text-blue-400"></i> {t('dev_page.bonus_title')}
                </h3>
                <p className="text-sm text-slate-300 mb-6 leading-relaxed">{t('dev_page.bonus_desc')}</p>

                <div className="space-y-4">
                  <div className="bg-slate-800/70 border border-cyan-500/30 rounded-2xl p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                      <h4 className="font-bold text-white">{t('dev_page.bonus_tier1_title')}</h4>
                      <span className="text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-3 py-1 w-fit">
                        {t('dev_page.bonus_tier1_threshold')}
                      </span>
                    </div>
                    <ul className="space-y-2 text-sm text-slate-300">
                      <li><i className="fas fa-check text-cyan-400 mr-2"></i>{t('dev_page.bonus_shirt')}</li>
                      <li><i className="fas fa-check text-cyan-400 mr-2"></i>{t('dev_page.bonus_card')}</li>
                      <li><i className="fas fa-check text-cyan-400 mr-2"></i>{t('dev_page.bonus_cert')}</li>
                    </ul>
                    <div className="mt-4 rounded-xl bg-blue-500/10 border border-blue-500/20 p-3 text-sm text-blue-100">
                      <i className="fas fa-globe text-blue-300 mr-2"></i>
                      {t('dev_page.bonus_web_hosting')}
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-blue-950/70 to-slate-800/80 border border-blue-400/40 rounded-2xl p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                      <h4 className="font-bold text-white">{t('dev_page.bonus_tier2_title')}</h4>
                      <span className="text-xs font-semibold text-amber-200 bg-amber-500/10 border border-amber-400/30 rounded-full px-3 py-1 w-fit">
                        {t('dev_page.bonus_tier2_threshold')}
                      </span>
                    </div>
                    <div className="grid sm:grid-cols-[1fr_auto] items-center gap-4">
                      <ul className="space-y-2 text-sm text-slate-300">
                        <li><i className="fas fa-check text-cyan-400 mr-2"></i>{t('dev_page.bonus_shirt')}</li>
                        <li><i className="fas fa-check text-cyan-400 mr-2"></i>{t('dev_page.bonus_card')}</li>
                        <li><i className="fas fa-check text-cyan-400 mr-2"></i>{t('dev_page.bonus_cert')}</li>
                        <li className="font-semibold text-blue-200"><i className="fas fa-gift text-blue-300 mr-2"></i>{t('dev_page.bonus_phone')}</li>
                      </ul>
                      <img
                        src="/tecno.webp"
                        alt={t('dev_page.bonus_phone_image_alt')}
                        loading="lazy"
                        className="w-32 h-32 object-contain mx-auto drop-shadow-[0_8px_12px_rgba(0,0,0,0.45)]"
                      />
                    </div>
                    <div className="mt-4 rounded-xl bg-blue-500/10 border border-blue-500/20 p-3 text-sm text-blue-100">
                      <i className="fas fa-globe text-blue-300 mr-2"></i>
                      {t('dev_page.bonus_web_hosting')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GARANSI */}
      <section className="pb-20 relative">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="bg-slate-900/80 border border-cyan-500/40 rounded-3xl p-8 md:p-10 shadow-[0_0_30px_rgba(6,182,212,0.1)] flex flex-col md:flex-row items-center gap-8">
            <div className="w-24 h-24 flex-shrink-0 bg-cyan-500/10 border border-cyan-500/50 rounded-full flex items-center justify-center text-4xl text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
              <i className="fas fa-file-signature"></i>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-3">{t('dev_page.warranty_title')}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">{t('dev_page.warranty_desc')}</p>
              <div className="text-xs text-slate-300 space-y-1">
                <p><i className="fas fa-check text-green-400 mr-2"></i><strong>{t('dev_page.warranty_1').split(':')[0]}:</strong> {t('dev_page.warranty_1').split(':').slice(1).join(':')}</p>
                <p><i className="fas fa-info-circle text-blue-400 mr-2"></i><strong>{t('dev_page.warranty_2').split(':')[0]}:</strong> {t('dev_page.warranty_2').split(':').slice(1).join(':')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PASCA SERAH TERIMA */}
      <section className="pb-20 relative">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="bg-gradient-to-br from-slate-900/80 to-orange-950/20 border border-orange-500/30 rounded-3xl p-8 md:p-10 shadow-[0_0_30px_rgba(249,115,22,0.08)]">
            <div className="flex flex-col md:flex-row items-start gap-6 mb-6">
              <div className="flex-shrink-0 w-14 h-14 bg-orange-500/10 border border-orange-500/40 rounded-2xl flex items-center justify-center text-2xl text-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.2)]">
                <i className="fas fa-hand-paper"></i>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-3">{t('dev_page.handover_post_title')}</h3>
                <p className="text-slate-400 text-sm leading-relaxed text-justify hyphens-auto">{t('dev_page.handover_post_desc')}</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 flex items-start gap-3">
                <i className="fas fa-clipboard-check text-cyan-400 mt-0.5 flex-shrink-0"></i>
                <p className="text-slate-300 text-sm leading-relaxed">{t('dev_page.handover_post_note')}</p>
              </div>
              <div className="bg-cyan-500/5 border border-cyan-500/30 rounded-xl p-5 flex items-start gap-3">
                <i className="fas fa-headset text-cyan-400 mt-0.5 flex-shrink-0"></i>
                <p className="text-slate-300 text-sm leading-relaxed">{t('dev_page.handover_post_support')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="pb-28">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4">{t('dev_page.tech_title')}</h2>
          <div className="w-10 h-1 bg-cyan-400 rounded-full mx-auto mb-10"></div>
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 items-start">
            {techStack.map((tech, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2.5 group">
                <div className="w-16 h-16 bg-slate-900/80 rounded-2xl flex items-center justify-center border border-slate-800 group-hover:border-cyan-400 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] group-hover:-translate-y-2 transition-all duration-300">
                  <i className={`${tech.icon} text-4xl`}></i>
                </div>
                <span className="text-slate-400 text-xs font-medium group-hover:text-cyan-300 transition-colors">{tech.name}</span>
              </div>
            ))}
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
