import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from './layouts/Navbar';
import Footer from './layouts/Footer';
import Wa from './layouts/Wa';
import Robot1 from './layouts/Robot1';
import Robot2 from './layouts/Robot2';

export default function TermsConditions() {
  const { t } = useTranslation();

  const terms = [
    {
      titleKey: 'terms_page.t1_title',
      icon: 'fas fa-file-contract',
      contentKey: 'terms_page.t1_content',
    },
    {
      titleKey: 'terms_page.t2_title',
      icon: 'fas fa-wallet',
      contentKey: 'terms_page.t2_content',
      pointKeys: ['terms_page.t2_p1', 'terms_page.t2_p2'],
    },
    {
      titleKey: 'terms_page.t3_title',
      icon: 'fas fa-server',
      contentKey: 'terms_page.t3_content',
    },
    {
      titleKey: 'terms_page.t4_title',
      icon: 'fas fa-briefcase',
      contentKey: 'terms_page.t4_content',
    },
    {
      titleKey: 'terms_page.t5_title',
      icon: 'fas fa-star-half-alt',
      contentKey: 'terms_page.t5_content',
    },
  ];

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
              @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&display=swap');
              @keyframes cyberGradient {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
              }
              .animate-cyber-text { background-size: 200% 200%; animation: cyberGradient 6s ease infinite; }
            `}</style>

            <div className="inline-flex flex-col items-center mb-3">
              <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{t('terms_page.hero_label')}</span>
              <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M 0 0 L 20 8 L 40 0" />
              </svg>
            </div>
            <h1
              className="animate-cyber-text text-3xl sm:text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-400 to-fuchsia-500 mb-6 tracking-wide sm:tracking-widest drop-shadow-[0_0_25px_rgba(34,211,238,0.8)] pt-1 pb-3 leading-none [-webkit-text-stroke:1.5px_rgba(255,255,255,0.9)] sm:[-webkit-text-stroke:2px_rgba(255,255,255,0.9)]"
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

      {/* KONTEN */}
      <section className="py-20 bg-[#0a0f1d] border-b border-cyan-500/10">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid gap-12">
            {terms.map((item, idx) => (
              <div
                key={idx}
                className="relative pl-6 md:pl-8 py-2 border-l-[2px] border-cyan-400 flex flex-col justify-start"
              >
                <div className="flex items-center gap-4 mb-4">
                  <i className={`${item.icon} text-3xl text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]`}></i>
                  <h2 className="text-xl md:text-2xl font-bold text-white tracking-wide">{t(item.titleKey)}</h2>
                </div>

                <p className="text-slate-300 leading-relaxed text-base md:text-lg text-justify hyphens-auto">
                  {t(item.contentKey)}
                </p>

                {item.pointKeys && (
                  <ul className="mt-4 space-y-3">
                    {item.pointKeys.map((pointKey, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-3 text-slate-300">
                        <span className="mt-1 w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0 text-xs border border-cyan-500/40">
                          <i className="fas fa-check"></i>
                        </span>
                        <span className="leading-relaxed text-base md:text-lg text-justify">{t(pointKey)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#070b14] relative">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{t('terms_page.cta_title')}</h3>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            {t('terms_page.cta_desc')}
          </p>
          <a
            href="https://wa.me/6285797574754"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-8 py-3.5 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300 hover:-translate-y-0.5"
          >
            <i className="fab fa-whatsapp text-lg"></i>
            {t('terms_page.cta_btn')}
          </a>
        </div>
      </section>

      <Footer />
      <Wa />
      <Robot1 />
      <Robot2 />
    </div>
  );
}
