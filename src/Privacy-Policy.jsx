import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from './layouts/Navbar';
import Footer from './layouts/Footer';
import Wa from './layouts/Wa';
import Robot1 from './layouts/Robot1';
import Robot2 from './layouts/Robot2';

export default function PrivacyPolicy() {
  const { t } = useTranslation();

  const sections = [
    { titleKey: 'privacy_page.s1_title', icon: 'fas fa-shield-alt', contentKey: 'privacy_page.s1_content' },
    { titleKey: 'privacy_page.s2_title', icon: 'fas fa-comments', contentKey: 'privacy_page.s2_content' },
    { titleKey: 'privacy_page.s3_title', icon: 'fas fa-exclamation-triangle', contentKey: 'privacy_page.s3_content' },
    {
      titleKey: 'privacy_page.s4_title',
      icon: 'fas fa-address-book',
      contentKey: 'privacy_page.s4_content',
      contacts: [
        { labelKey: 'privacy_page.wa_label', value: '085797574754', href: 'https://wa.me/6285797574754', icon: 'fab fa-whatsapp text-emerald-400' },
        { labelKey: 'privacy_page.email_label', value: 'support@libix.tech', href: 'mailto:support@libix.tech', icon: 'fas fa-envelope text-cyan-400' },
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
              @keyframes cyberGradient {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
              }
              .animate-cyber-text { background-size: 200% 200%; animation: cyberGradient 6s ease infinite; }
            `}</style>

            <div className="inline-flex flex-col items-center mb-3">
              <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{t('privacy_page.hero_label')}</span>
              <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M 0 0 L 20 8 L 40 0" />
              </svg>
            </div>
            <h1 className="animate-cyber-text text-4xl sm:text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-400 to-fuchsia-500 mb-6 tracking-tight drop-shadow-[0_0_25px_rgba(34,211,238,0.6)] py-2 leading-tight">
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
            {sections.map((sec, idx) => (
              <div
                key={idx}
                className="relative pl-6 md:pl-8 py-2 border-l-[2px] border-cyan-400 flex flex-col justify-start"
              >
                <div className="flex items-center gap-4 mb-4">
                  <i className={`${sec.icon} text-3xl text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]`}></i>
                  <h2 className="text-xl md:text-2xl font-bold text-white tracking-wide">{t(sec.titleKey)}</h2>
                </div>

                <p className="text-slate-300 leading-relaxed text-base md:text-lg mb-4 text-justify hyphens-auto">
                  {t(sec.contentKey)}
                </p>

                {sec.contacts && (
                  <div className="grid md:grid-cols-2 gap-4 mt-6">
                    {sec.contacts.map((contact, cIdx) => (
                      <a
                        key={cIdx}
                        href={contact.href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-4 bg-slate-800/50 border border-slate-700/60 p-4 rounded-2xl hover:border-cyan-400 hover:bg-slate-800 transition-all duration-300 group"
                      >
                        <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
                          <i className={contact.icon}></i>
                        </div>
                        <div>
                          <span className="block text-xs text-slate-400 font-medium">{t(contact.labelKey)}</span>
                          <span className="text-white font-bold group-hover:text-cyan-300 transition-colors">{contact.value}</span>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#070b14] relative">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{t('privacy_page.cta_title')}</h3>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            {t('privacy_page.cta_desc')}
          </p>
          <a
            href="https://wa.me/6285797574754"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-8 py-3.5 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300 hover:-translate-y-0.5"
          >
            <i className="fab fa-whatsapp text-lg"></i>
            {t('privacy_page.cta_btn')}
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
