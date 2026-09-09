import React from 'react';

/**
 * Loading screen bertema cyberpunk — konsisten dengan desain utama web Libix.
 * Ditampilkan saat:
 *  - Initial page load / browser reload
 *  - Navigasi antar halaman (route change)
 *  - Menunggu deteksi bahasa via geo IP
 */
export default function Loading() {
  return (
    <div className="fixed inset-0 z-[999999] flex flex-col items-center justify-center bg-[#070b14] select-none">

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&display=swap');

        /* Rotasi ring luar */
        @keyframes spinOuter {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        /* Rotasi ring tengah berlawanan arah */
        @keyframes spinInner {
          from { transform: rotate(0deg); }
          to   { transform: rotate(-360deg); }
        }
        /* Denyut glow pada logo */
        @keyframes glowPulse {
          0%, 100% { filter: drop-shadow(0 0 8px #22d3ee) drop-shadow(0 0 20px #06b6d4); }
          50%       { filter: drop-shadow(0 0 18px #22d3ee) drop-shadow(0 0 40px #06b6d4) drop-shadow(0 0 60px #d946ef); }
        }
        /* Kedip kursor teks */
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
        /* Gradient bergerak pada teks LIBIX */
        @keyframes cyberGradient {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        /* Bar progress tak terbatas */
        @keyframes progressSlide {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
        /* Scan line dari atas ke bawah */
        @keyframes scanLine {
          0%   { top: -10%; opacity: 0.6; }
          100% { top: 110%; opacity: 0; }
        }
        /* Kedip partikel */
        @keyframes particleBlink {
          0%, 100% { opacity: 0.2; transform: scale(0.8); }
          50%       { opacity: 1;   transform: scale(1.3); }
        }
        /* Munculnya seluruh konten */
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .spin-outer  { animation: spinOuter  2.4s linear infinite; }
        .spin-inner  { animation: spinInner  1.6s linear infinite; }
        .glow-pulse  { animation: glowPulse  2s ease-in-out infinite; }
        .blink-cur   { animation: blink      1s step-end infinite; }
        .cyber-grad  {
          background-size: 200% 200%;
          animation: cyberGradient 4s ease infinite;
        }
        .progress-bar { animation: progressSlide 1.6s ease-in-out infinite; }
        .scan-line    { animation: scanLine   3s linear infinite; }
        .fade-up      { animation: fadeSlideUp 0.7s ease forwards; }
      `}</style>

      {/* Scan line efek layar */}
      <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent pointer-events-none scan-line" />

      {/* Grid background tipis */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(6,182,212,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.4) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Ambient glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-fuchsia-500/10 rounded-full blur-[80px] pointer-events-none" />

      {/* Konten utama */}
      <div className="relative z-10 flex flex-col items-center gap-8 fade-up">

        {/* Ring spinner bertumpuk */}
        <div className="relative flex items-center justify-center w-36 h-36">

          {/* Ring terluar — cyan tipis */}
          <div className="absolute inset-0 spin-outer">
            <svg viewBox="0 0 144 144" fill="none" className="w-full h-full">
              <circle
                cx="72" cy="72" r="68"
                stroke="url(#ringGrad1)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="120 300"
              />
              <defs>
                <linearGradient id="ringGrad1" x1="0" y1="0" x2="144" y2="144" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#d946ef" stopOpacity="0.3" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Ring tengah — fuchsia berlawanan */}
          <div className="absolute inset-3 spin-inner">
            <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
              <circle
                cx="60" cy="60" r="56"
                stroke="url(#ringGrad2)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="80 260"
              />
              <defs>
                <linearGradient id="ringGrad2" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#d946ef" />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.2" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Logo Libix di tengah */}
          <div className="relative z-10 glow-pulse">
            <img
              src="/src/assets/libix-logo.png"
              alt="Libix"
              className="w-14 h-14 object-contain rounded-xl border border-cyan-500/40 bg-slate-900/80 p-1.5"
            />
          </div>

          {/* 4 titik sudut berkedip */}
          {[
            'top-0 left-1/2 -translate-x-1/2',
            'bottom-0 left-1/2 -translate-x-1/2',
            'left-0 top-1/2 -translate-y-1/2',
            'right-0 top-1/2 -translate-y-1/2',
          ].map((pos, i) => (
            <span
              key={i}
              className={`absolute w-1.5 h-1.5 rounded-full bg-cyan-400 ${pos}`}
              style={{ animation: `particleBlink 1.2s ease-in-out ${i * 0.3}s infinite` }}
            />
          ))}
        </div>

        {/* Nama brand */}
        <div className="flex flex-col items-center gap-1">
          <h1
            className="cyber-grad text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-fuchsia-500 tracking-[0.3em]"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            LIBIX
          </h1>
          <span className="text-cyan-400/60 text-[10px] tracking-[0.5em] uppercase font-semibold">
            Technology
          </span>
        </div>

        {/* Teks status + kursor berkedip */}
        <p className="text-slate-400 text-xs sm:text-sm tracking-widest uppercase font-medium flex items-center gap-1">
          <span>Loading</span>
          <span className="blink-cur text-cyan-400 font-bold">_</span>
        </p>

        {/* Progress bar tak terbatas */}
        <div className="w-48 sm:w-64 h-[3px] bg-slate-800 rounded-full overflow-hidden relative">
          <div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-400 to-transparent rounded-full progress-bar" />
        </div>

        {/* Garis neon bawah dekorasi */}
        <div className="flex items-center gap-2 opacity-40">
          <div className="w-8 h-[1px] bg-cyan-400" />
          <div className="w-1.5 h-1.5 rounded-full bg-fuchsia-500" />
          <div className="w-16 h-[1px] bg-gradient-to-r from-cyan-400 to-fuchsia-500" />
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          <div className="w-8 h-[1px] bg-fuchsia-500" />
        </div>
      </div>
    </div>
  );
}
