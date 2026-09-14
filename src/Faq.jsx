import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from './layouts/Navbar';
import Footer from './layouts/Footer';
import Wa from './layouts/Wa';
import Robot1 from './layouts/Robot1';
import Robot2 from './layouts/Robot2';

export default function Faq() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { key: 'all', labelKey: 'faq_page.filter_all' },
    { key: 'general', labelKey: 'faq_page.filter_general' },
    { key: 'payment', labelKey: 'faq_page.filter_payment' },
    { key: 'technical', labelKey: 'faq_page.filter_technical' },
  ];

  const faqData = [
    { category: 'general', questionKey: 'faq_page.q1', answerKey: 'faq_page.a1' },
    { category: 'general', questionKey: 'faq_page.q2', answerKey: 'faq_page.a2' },
    { category: 'payment', questionKey: 'faq_page.q3', answerKey: 'faq_page.a3' },
    { category: 'payment', questionKey: 'faq_page.q4', answerKey: 'faq_page.a4' },
    { category: 'payment', questionKey: 'faq_page.q5', answerKey: 'faq_page.a5' },
    { category: 'technical', questionKey: 'faq_page.q6', answerKey: 'faq_page.a6' },
    { category: 'technical', questionKey: 'faq_page.q7', answerKey: 'faq_page.a7' },
    { category: 'technical', questionKey: 'faq_page.q8', answerKey: 'faq_page.a8' },
    { category: 'general', questionKey: 'faq_page.q9', answerKey: 'faq_page.a9' },
  ];

  const filteredFaq = activeCategory === 'all'
    ? faqData
    : faqData.filter((item) => item.category === activeCategory);

  const toggleAccordion = (index) => setOpenIndex(openIndex === index ? null : index);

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
              <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{t('faq_page.hero_label')}</span>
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

      {/* FAQ CONTENT */}
      <section className="py-20 bg-[#0a0f1d] border-b border-cyan-500/10">
        <div className="container mx-auto px-6 max-w-4xl">

          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => { setActiveCategory(cat.key); setOpenIndex(null); }}
                className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat.key
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                    : 'bg-slate-900/80 border border-cyan-500/20 text-slate-400 hover:text-white hover:border-cyan-400'
                }`}
              >
                {t(cat.labelKey)}
              </button>
            ))}
          </div>

          {/* Accordion */}
          <div className="space-y-4">
            {filteredFaq.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className={`bg-slate-900/60 border backdrop-blur-md rounded-2xl transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.15)]'
                      : 'border-cyan-500/20 hover:border-cyan-500/40'
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full p-6 text-left flex justify-between items-center gap-4 transition-colors focus:outline-none"
                  >
                    <span className="font-bold text-base md:text-lg text-white flex items-center gap-3">
                      <i className="fas fa-question-circle text-cyan-400 text-lg flex-shrink-0"></i>
                      {t(item.questionKey)}
                    </span>
                    <span className={`w-8 h-8 rounded-full bg-slate-800 border border-cyan-500/30 flex items-center justify-center text-cyan-400 transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180 bg-cyan-500/20' : ''}`}>
                      <i className="fas fa-chevron-down text-xs"></i>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 border-t border-slate-800/80 text-slate-300 text-sm md:text-base leading-relaxed">
                      <p>{t(item.answerKey)}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#070b14] relative">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <div className="bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-cyan-950/40 border border-cyan-500/30 p-8 md:p-12 rounded-3xl backdrop-blur-md shadow-[0_0_35px_rgba(6,182,212,0.15)]">
            <div className="w-14 h-14 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-headset text-2xl"></i>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{t('faq_page.cta_title')}</h3>
            <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
              {t('faq_page.cta_desc')}
            </p>
            <a
              href="https://wa.me/6285797574754"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-8 py-3.5 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300 hover:-translate-y-0.5"
            >
              <i className="fab fa-whatsapp text-lg"></i>
              {t('faq_page.cta_btn')}
            </a>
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
