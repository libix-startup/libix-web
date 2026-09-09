import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from './layouts/Navbar';
import Footer from './layouts/Footer';
import Wa from './layouts/Wa';
import Robot1 from './layouts/Robot1';
import Robot2 from './layouts/Robot2';

import flavoryLogo from './assets/logos/flavory-logo.png';
import keyFlavoryLogo from './assets/logos/keyflavory-logo.png';
import isrsLogo from './assets/logos/isrs-logo.jpg';
import vixaticLogo from './assets/logos/vixatic-logo.jpg';
import mineLoveLogo from './assets/logos/minelove-logo.png';
import peNoteLogo from './assets/logos/penote-logo.png';
import jexelLogo from './assets/logos/jexel-logo.jpg';

export default function About() {
  const { t } = useTranslation();

  const divisions = [
    {
      titleKey: 'about_page.div1_title',
      icon: 'fas fa-cloud',
      items: [
        { name: 'Flavory.id', logo: flavoryLogo, descKey: 'about_page.div1_flavory_desc' },
        { name: 'Key.Flavory.id', logo: keyFlavoryLogo, descKey: 'about_page.div1_keyflavory_desc' },
        { name: 'ISRS', logo: isrsLogo, descKey: 'about_page.div1_isrs_desc' },
      ],
    },
    {
      titleKey: 'about_page.div2_title',
      icon: 'fas fa-code',
      descKey: 'about_page.div2_desc',
      techStack: [
        { catKey: 'about_page.div2_frontend', tools: 'React.js, Vue.js, Next.js, HTML, CSS, Vanilla JS, TypeScript' },
        { catKey: 'about_page.div2_backend', tools: 'Node.js, Laravel, Python, Go, PHP' },
        { catKey: 'about_page.div2_fullstack', tools: 'Laravel, Next.js, Flask' },
        { catKey: 'about_page.div2_database', tools: 'MySQL (PhpMyAdmin), PostgreSQL (DBeaver)' },
      ],
    },
    {
      titleKey: 'about_page.div3_title',
      icon: 'fas fa-tools',
      descKey: 'about_page.div3_desc',
      desc2Key: 'about_page.div3_desc2',
    },
    {
      titleKey: 'about_page.div4_title',
      icon: 'fas fa-gamepad',
      items: [
        { name: 'MineLove', logo: mineLoveLogo, descKey: 'about_page.div4_minelove_desc', link: 'minelove.libix.tech' },
        { name: 'PeNote', logo: peNoteLogo, descKey: 'about_page.div4_penote_desc', link: 'penote.libix.tech' },
        { name: 'Game JeXel', logo: jexelLogo, descKey: 'about_page.div4_jexel_desc', link: 'jexel.libix.tech' },
      ],
    },
    {
      titleKey: 'about_page.div5_title',
      icon: 'fas fa-brain',
      items: [
        {
          name: 'VIXATIC',
          logo: vixaticLogo,
          descKey: 'about_page.div5_vixatic_desc',
          customColor: 'text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500',
        },
      ],
    },
  ];

  return (
    <div className="font-sans bg-[#070b14] text-slate-100 min-h-screen selection:bg-cyan-500 selection:text-black">
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden border-b border-cyan-500/10">
        <div className="absolute inset-0 z-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')" }}>
          <div className="absolute inset-0 bg-gradient-to-b from-[#070b14]/90 via-[#070b14]/70 to-[#070b14]"></div>
        </div>

        <div className="relative z-10 px-4 w-full max-w-5xl mx-auto">
          <div
            className="relative bg-slate-900/70 backdrop-blur-md p-8 md:p-14 text-center shadow-[0_0_50px_rgba(6,182,212,0.25)] border-y border-cyan-500/50"
            style={{ clipPath: 'polygon(40px 0, 100% 0, 100% calc(100% - 40px), calc(100% - 40px) 100%, 0 100%, 0 40px)' }}
          >
            <div className="absolute top-0 left-10 w-20 h-[2px] bg-cyan-400 shadow-[0_0_10px_#22d3ee]"></div>
            <div className="absolute bottom-0 right-10 w-20 h-[2px] bg-cyan-400 shadow-[0_0_10px_#22d3ee]"></div>
            <style>{`
              @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&display=swap');
              @keyframes cyberGradient {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
              }
              .animate-cyber-text { background-size: 200% 200%; animation: cyberGradient 6s ease infinite; }
            `}</style>

            <div className="inline-flex flex-col items-center mb-3">
              <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{t('about_page.hero_label')}</span>
              <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M 0 0 L 20 8 L 40 0" />
              </svg>
            </div>
            <h1
              className="animate-cyber-text text-4xl sm:text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-400 to-fuchsia-500 mb-6 tracking-widest drop-shadow-[0_0_25px_rgba(34,211,238,0.8)] py-2 leading-tight [-webkit-text-stroke:1.5px_rgba(255,255,255,0.9)] sm:[-webkit-text-stroke:2px_rgba(255,255,255,0.9)]"
              style={{ fontFamily: "'Orbitron', sans-serif", fontWeight: 900 }}
            >
              LIBIX TECHNOLOGY
            </h1>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full z-20">
          <div className="h-[2px] w-full bg-cyan-400 shadow-[0_0_15px_#06b6d4,0_0_30px_#06b6d4]"></div>
        </div>
      </section>

      {/* PROFIL */}
      <section className="py-20 bg-[#0a0f1d] border-b border-cyan-500/10">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="relative p-8 md:p-12">
            <div className="absolute top-0 left-0 w-20 h-[2px] bg-cyan-400 shadow-[0_0_10px_#22d3ee]"></div>
            <div className="absolute top-0 left-0 w-[2px] h-20 bg-cyan-400 shadow-[0_0_10px_#22d3ee]"></div>
            <div className="absolute bottom-0 right-0 w-20 h-[2px] bg-cyan-400 shadow-[0_0_10px_#22d3ee]"></div>
            <div className="absolute bottom-0 right-0 w-[2px] h-20 bg-cyan-400 shadow-[0_0_10px_#22d3ee]"></div>
            <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8 relative z-10">
              <div>
                <span className="text-cyan-400 font-semibold text-sm tracking-widest uppercase">{t('about_page.founded_label')}</span>
                <h2 className="text-3xl font-bold text-white mt-1">{t('about_page.founded_date')}</h2>
              </div>
              <div className="relative text-cyan-300 text-sm font-medium pb-2 inline-block">
                {t('about_page.b2b')}
                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-cyan-400 shadow-[0_0_10px_#22d3ee]"></div>
              </div>
            </div>

            <p className="text-slate-300 leading-relaxed text-justify hyphens-auto mb-6 relative z-10">
              <strong>Libix Technology</strong> {t('about_page.p1')}
            </p>
            <p className="text-slate-300 leading-relaxed text-justify hyphens-auto mb-6 relative z-10">{t('about_page.p2')}</p>
            <p className="text-slate-300 leading-relaxed text-justify hyphens-auto mb-6 relative z-10">{t('about_page.p3')}</p>
            <p className="text-slate-300 leading-relaxed text-justify hyphens-auto relative z-10">
              {t('about_page.p4')}
            </p>
          </div>
        </div>
      </section>

      {/* DIVISI */}
      <section className="py-24 bg-[#070b14] border-b border-cyan-500/10">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <div className="inline-flex flex-col items-center mb-3">
              <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{t('about_page.ecosystem_label')}</span>
              <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M 0 0 L 20 8 L 40 0" />
              </svg>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
              {t('about_page.ecosystem_title_pre')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">{t('about_page.ecosystem_title_highlight')}</span>
            </h2>
            <div className="w-12 h-1 bg-cyan-400 rounded-full mx-auto shadow-[0_0_10px_#22d3ee]"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {divisions.map((div, idx) => (
              <div
                key={idx}
                className={`relative py-2 flex flex-col justify-start ${
                  idx === 4
                    ? 'md:col-span-2 border-t-[2px] border-cyan-400 pt-8 mt-4'
                    : 'border-l-[2px] border-cyan-400 pl-6 md:pl-8'
                }`}
              >
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <i className={`${div.icon} text-3xl text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]`}></i>
                    <h3 className="text-xl md:text-2xl font-bold text-white tracking-wide">{t(div.titleKey)}</h3>
                  </div>

                  {div.descKey && (
                    <p className="text-slate-300 text-sm leading-relaxed mb-4 text-justify hyphens-auto">{t(div.descKey)}</p>
                  )}
                  {div.desc2Key && (
                    <p className="text-slate-300 text-sm leading-relaxed mb-4 text-justify hyphens-auto">{t(div.desc2Key)}</p>
                  )}

                  {div.items && (
                    <div className="space-y-6 mt-6">
                      {div.items.map((item, itemIdx) => (
                        <div key={itemIdx} className="relative pb-6 border-b border-slate-800/80 last:border-0 last:pb-0">
                          <div className="pr-6">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-3">
                                {item.logo && (
                                  <img
                                    src={item.logo}
                                    alt={item.name}
                                    className="w-8 h-8 rounded-lg object-cover border border-cyan-500/30 shadow-[0_0_8px_rgba(6,182,212,0.3)]"
                                  />
                                )}
                                <span className={`font-bold text-lg tracking-wide ${item.customColor ? item.customColor : 'text-cyan-300'}`}>
                                  {item.name}
                                </span>
                              </div>
                            </div>
                            <p className="text-slate-400 text-sm leading-relaxed">{t(item.descKey)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {div.techStack && (
                    <div className="space-y-3 mt-6 relative pb-2">
                      <div className="pr-6 pt-2">
                        {div.techStack.map((tech, techIdx) => (
                          <div key={techIdx} className="text-sm border-b border-slate-800/60 pb-2 mb-2 last:border-0 last:pb-0 last:mb-0">
                            <span className="text-cyan-400 font-medium">{t(tech.catKey)}: </span>
                            <span className="text-slate-300">{tech.tools}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PENUTUP */}
      <section className="py-20 bg-[#0a0f1d] relative">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <div className="relative p-8 md:p-12">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                {t('about_page.price_title')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">{t('about_page.price_highlight')}</span>
              </h3>
              <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
                {t('about_page.price_desc')}
              </p>
              <a
                href="https://wa.me/6286797574754"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-8 py-3.5 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300 hover:-translate-y-0.5"
              >
                <i className="fab fa-whatsapp text-lg"></i>
                {t('about_page.price_btn')}
              </a>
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
