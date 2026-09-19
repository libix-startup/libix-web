import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layouts/Navbar';
import Footer from '../layouts/Footer';
import Wa from '../layouts/Wa';
import Robot1 from '../layouts/Robot1';
import Robot2 from '../layouts/Robot2';
import mineloveLogo from '../assets/logos/minelove-logo.png';
import penoteLogo from '../assets/logos/penote-logo.png';
import jexelLogo from '../assets/logos/jexel-logo.jpg';
import minelove1 from '../assets/reviews/minelove1.jpeg';
import minelove2 from '../assets/reviews/minelove2.jpeg';

export default function AppAndGame() {
  const { t } = useTranslation();
  const [modalData, setModalData] = useState({ isOpen: false, type: '', src: '' });
  const [wipOpen, setWipOpen] = useState(false);
  const [downloadCount, setDownloadCount] = useState(1121);

  const COUNTER_URL = 'https://libix.tech/counter.php';

  const openModal = (type, src) => setModalData({ isOpen: true, type, src });
  const closeModal = () => setModalData({ isOpen: false, type: '', src: '' });
  const openWip = () => setWipOpen(true);
  const closeWip = () => setWipOpen(false);

  // Fetch angka saat halaman load
  useEffect(() => {
    window.scrollTo(0, 0);
    fetch(COUNTER_URL)
      .then(res => res.json())
      .then(data => { if (data.count) setDownloadCount(data.count); })
      .catch(() => {}); // fallback ke default 1121
  }, []);

  // Klik download: POST ke counter lalu trigger download
  const handleDownload = () => {
    fetch(COUNTER_URL, { method: 'POST' })
      .then(res => res.json())
      .then(data => { if (data.count) setDownloadCount(data.count); })
      .catch(() => {});
    // Trigger download langsung tanpa menunggu response
    const link = document.createElement('a');
    link.href = '/apk/minelove-app.apk';
    link.download = 'MineLove.apk';
    link.click();
  };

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
              <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{t('appgame_page.hero_label')}</span>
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

      {/* LIST APP & GAME */}
      <section className="py-28">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">

            {/* 1. MINELOVE */}
            <div className="bg-slate-900/60 backdrop-blur-md border border-fuchsia-500/30 rounded-3xl p-8 hover:shadow-[0_0_30px_rgba(217,70,239,0.15)] transition-all duration-300 relative overflow-hidden group flex flex-col">
              <div className="absolute -top-16 -right-16 w-40 h-40 bg-fuchsia-500/10 rounded-full blur-3xl group-hover:bg-fuchsia-500/20 transition-all duration-500"></div>
              <div className="relative z-10 flex-grow">
                <div className="w-16 h-16 bg-fuchsia-500/10 border border-fuchsia-500/40 rounded-2xl flex items-center justify-center p-2.5 mb-6 shadow-[0_0_15px_rgba(217,70,239,0.2)] group-hover:scale-110 transition-transform overflow-hidden">
                  <img src={mineloveLogo} alt="MineLove Logo" className="w-full h-full object-contain rounded-xl" />
                </div>
                <h2 className="text-2xl font-extrabold text-white mb-2">MineLove</h2>
                <div className="flex items-center gap-2 mb-4">
                  <span className="inline-block text-[10px] font-mono bg-slate-800 text-slate-300 px-2 py-1 rounded border border-slate-700">{t('appgame_page.offline_tag')}</span>
                  <span className="inline-block text-[10px] font-mono bg-slate-800 text-slate-300 px-1 py-1 rounded border border-slate-700">{t('appgame_page.minelove_lang')}</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 text-justify hyphens-auto">{t('appgame_page.minelove_desc')}</p>

                <div className="mt-2 mb-6">
                  <h4 className="text-white text-xs font-bold mb-3 border-b border-fuchsia-500/50 pb-2">{t('appgame_page.minelove_preview')}</h4>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="w-full aspect-[9/16] rounded-lg border border-fuchsia-500/30 overflow-hidden cursor-pointer hover:border-fuchsia-400 hover:scale-105 transition-all shadow-md" onClick={() => openModal('image', minelove1)}>
                      <img src={minelove1} alt="Preview 1" className="w-full h-full object-cover" />
                    </div>
                    <div className="w-full aspect-[9/16] rounded-lg border border-fuchsia-500/30 overflow-hidden cursor-pointer hover:border-fuchsia-400 hover:scale-105 transition-all shadow-md" onClick={() => openModal('image', minelove2)}>
                      <img src={minelove2} alt="Preview 2" className="w-full h-full object-cover" />
                    </div>
                    <div className="w-full aspect-[9/16] rounded-lg border border-fuchsia-500/30 overflow-hidden cursor-pointer hover:border-fuchsia-400 hover:scale-105 transition-all shadow-md relative group" onClick={() => openModal('video', 'https://www.youtube.com/embed/LChwTxw-wBc')}>
                      <iframe
                        src="https://www.youtube.com/embed/LChwTxw-wBc?autoplay=1&mute=1&loop=1&playlist=LChwTxw-wBc&controls=0"
                        title="MineLove Video"
                        className="w-full h-full object-cover pointer-events-none scale-150"
                        frameBorder="0"
                        allow="autoplay; encrypted-media"
                      ></iframe>
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex items-center justify-center">
                        <div className="w-8 h-8 rounded-full bg-fuchsia-600/80 flex items-center justify-center text-white backdrop-blur-sm">
                          <i className="fas fa-play text-xs ml-1"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative z-10 mt-auto pt-6 border-t border-slate-800">
                <p className="text-center mb-3 flex items-center justify-center gap-1.5">
                  <i className="fas fa-download text-fuchsia-400 text-sm"></i>
                  <span className="text-fuchsia-300 font-extrabold text-lg">{downloadCount.toLocaleString()}</span>
                  <span className="text-slate-400 text-sm">{t('appgame_page.download_count_label')}</span>
                </p>
                <button
                  onClick={handleDownload}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-fuchsia-600 to-pink-600 hover:from-fuchsia-500 hover:to-pink-500 text-white font-semibold px-5 py-3 rounded-xl shadow-[0_0_15px_rgba(217,70,239,0.3)] transition-all duration-300">
                  <i className="fas fa-download"></i> {t('appgame_page.minelove_btn')}
                </button>
              </div>
            </div>

            {/* 2. PENOTE */}
            <div className="bg-slate-900/60 backdrop-blur-md border border-amber-500/30 rounded-3xl p-8 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)] transition-all duration-300 relative overflow-hidden group flex flex-col">
              <div className="absolute -bottom-16 -left-16 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl group-hover:bg-amber-500/20 transition-all duration-500"></div>
              <div className="relative z-10 flex-grow">
                <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/40 rounded-2xl flex items-center justify-center p-2.5 mb-6 shadow-[0_0_15px_rgba(245,158,11,0.2)] group-hover:scale-110 transition-transform overflow-hidden">
                  <img src={penoteLogo} alt="PeNote Logo" className="w-full h-full object-contain rounded-xl" />
                </div>
                <h2 className="text-2xl font-extrabold text-white mb-2">PeNote</h2>
                <div className="flex gap-2 mb-4">
                  <span className="inline-block text-[10px] font-mono bg-slate-800 text-slate-300 px-2 py-1 rounded border border-slate-700">{t('appgame_page.offline_tag')}</span>
                  <span className="inline-block text-[10px] font-mono bg-slate-800 text-slate-300 px-2 py-1 rounded border border-slate-700">{t('appgame_page.penote_lang')}</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 text-justify hyphens-auto">{t('appgame_page.penote_desc')}</p>
              </div>
              <div className="relative z-10 mt-auto pt-6 border-t border-slate-800">
                <button
                  onClick={openWip}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-semibold px-5 py-3 rounded-xl shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-all duration-300">
                  <i className="fas fa-download"></i> {t('appgame_page.penote_btn')}
                </button>
              </div>
            </div>

            {/* 3. JEXEL */}
            <div className="bg-slate-900/60 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-8 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all duration-300 relative overflow-hidden group flex flex-col">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-cyan-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-500/10 transition-all duration-700"></div>
              <div className="relative z-10 flex-grow">
                <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/40 rounded-2xl flex items-center justify-center p-2.5 mb-6 shadow-[0_0_15px_rgba(6,182,212,0.2)] group-hover:scale-110 transition-transform overflow-hidden">
                  <img src={jexelLogo} alt="JeXel Logo" className="w-full h-full object-contain rounded-xl" />
                </div>
                <h2 className="text-2xl font-extrabold text-white mb-2">JeXel</h2>
                <div className="flex items-center gap-2 mb-4">
                  <span className="inline-block text-[10px] font-mono bg-slate-800 text-slate-300 px-2 py-1 rounded border border-slate-700">{t('appgame_page.offline_tag')}</span>
                  <span className="inline-block text-[10px] font-mono bg-slate-800 text-slate-300 px-1 py-1 rounded border border-slate-700">{t('appgame_page.jexel_lang')}</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 text-justify hyphens-auto">{t('appgame_page.jexel_desc')}</p>
              </div>
              <div className="relative z-10 mt-auto pt-6 border-t border-slate-800">
                <button
                  onClick={openWip}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold px-5 py-3 rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all duration-300">
                  <i className="fas fa-gamepad"></i> {t('appgame_page.jexel_btn')}
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {modalData.isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={closeModal}>
          <div
            className="relative w-full max-w-xs md:max-w-sm aspect-[9/16] bg-slate-900 rounded-2xl border border-fuchsia-500/50 overflow-hidden shadow-[0_0_50px_rgba(217,70,239,0.3)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={closeModal} className="absolute top-4 right-4 z-10 bg-black/60 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-fuchsia-600 transition-colors backdrop-blur-md border border-white/20">
              <i className="fas fa-times"></i>
            </button>
            {modalData.type === 'image' ? (
              <img src={modalData.src} alt="Preview Full" className="w-full h-full object-cover" />
            ) : (
              <iframe src={modalData.src} title="Video Preview" className="w-full h-full" frameBorder="0" allow="autoplay; fullscreen; encrypted-media" allowFullScreen></iframe>
            )}
          </div>
        </div>
      )}

      {wipOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={closeWip}>
          <div
            className="relative w-full max-w-sm bg-slate-900 rounded-2xl border border-cyan-500/40 shadow-[0_0_50px_rgba(6,182,212,0.2)] p-8 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={closeWip} className="absolute top-4 right-4 bg-slate-800 text-slate-400 w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-700 hover:text-white transition-colors border border-slate-700">
              <i className="fas fa-times text-xs"></i>
            </button>
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto mb-5">
              <i className="fas fa-tools text-cyan-400 text-2xl"></i>
            </div>
            <h3 className="text-xl font-extrabold text-white mb-3">{t('appgame_page.wip_title')}</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">{t('appgame_page.wip_desc')}</p>
            <button
              onClick={closeWip}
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
