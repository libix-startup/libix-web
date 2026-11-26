import React from 'react';

/**
 * Loading screen — versi mini dari hero, konsisten dengan desain utama web Libix.
 * Ditampilkan saat:
 *  - Initial page load / browser reload
 *  - Navigasi antar halaman (route change, ~700ms)
 *  - Menunggu deteksi bahasa via geo IP (bisa sampai beberapa detik)
 *
 * Animasi MASUK dibuat singkat (< 0.5 dtk) karena loading antar halaman hanya tampil
 * sebentar. Animasi yang BERULANG (denyut logo X dan sapuan garis) yang mengisi waktu
 * tunggu di kunjungan pertama.
 */

const CHAMFER = 'polygon(18px 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%, 0 18px)';
const FRAME_GRADIENT =
  'linear-gradient(90deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) top/100% 2px no-repeat,' +
  'linear-gradient(90deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) bottom/100% 2px no-repeat,' +
  'linear-gradient(180deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) left/2px 100% no-repeat,' +
  'linear-gradient(180deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) right/2px 100% no-repeat';

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[999999] flex flex-col items-center justify-center bg-[#070b14] select-none overflow-hidden"
    >
      <span className="sr-only">Loading</span>

      <style>{`
        /* Panel menggeser masuk dari kiri, sama seperti hero */
        @keyframes lbWrapSlide { 0%{transform:scaleX(0);opacity:0} 10%{opacity:1} 100%{transform:scaleX(1);opacity:1} }
        /* Garis aksen menggambar dirinya */
        @keyframes lbLineDraw  { 0%{transform:scaleX(0);opacity:0} 100%{transform:scaleX(1);opacity:1} }
        /* Huruf L-I-B-I muncul berurutan */
        @keyframes lbLetter    { 0%{opacity:0;transform:translateY(8px)} 100%{opacity:1;transform:translateY(0)} }
        /* Logo X muncul lalu terus berdenyut */
        @keyframes lbLogoIn    { 0%{opacity:0;transform:scale(.7)} 100%{opacity:1;transform:scale(1)} }
        @keyframes lbPulse {
          0%,100% { transform: scale(1);    filter: drop-shadow(0 0 6px rgba(34,211,238,.55)) drop-shadow(0 0 14px rgba(6,182,212,.35)); }
          50%     { transform: scale(1.07); filter: drop-shadow(0 0 12px rgba(34,211,238,.95)) drop-shadow(0 0 28px rgba(6,182,212,.6)); }
        }
        /* Kursor berkedip */
        @keyframes lbBlink     { 0%,100%{opacity:1} 50%{opacity:0} }
        /* Sorotan cyan menyapu garis bawah bolak-balik */
        @keyframes lbSweep     { 0%{transform:translateX(-100%)} 100%{transform:translateX(300%)} }
        /* Scan line tipis dari atas ke bawah */
        @keyframes lbScan      { 0%{top:-10%;opacity:.5} 100%{top:110%;opacity:0} }

        .lb-wrap   { transform-origin:left center; animation:lbWrapSlide .35s cubic-bezier(.22,.61,.36,1) both }
        .lb-line-t { transform-origin:left center;  animation:lbLineDraw .3s ease .25s both }
        .lb-line-b { transform-origin:right center; animation:lbLineDraw .3s ease .25s both }
        .lb-letter { display:inline-block; animation:lbLetter .25s ease both }
        .lb-logo   { display:inline-block; animation:lbLogoIn .25s ease .22s both, lbPulse 1.6s ease-in-out .5s infinite }
        .lb-cursor { animation:lbBlink 1s step-end infinite }
        .lb-sweep  { animation:lbSweep 1.4s ease-in-out infinite alternate }
        .lb-scan   { animation:lbScan 3s linear infinite }

        @media (prefers-reduced-motion: reduce) {
          .lb-wrap,.lb-line-t,.lb-line-b,.lb-letter,.lb-logo,.lb-cursor,.lb-scan { animation:none !important; opacity:1 !important; transform:none !important }
          .lb-scan { display:none }
          .lb-sweep { animation:none !important; transform:none !important; width:100%; opacity:.6 }
        }
      `}</style>

      {/* Scan line tipis */}
      <div className="lb-scan absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent pointer-events-none" aria-hidden="true" />

      {/* Grid latar tipis */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(6,182,212,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.4) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center gap-5 px-4 w-full max-w-[300px]">

        {/* Panel chamfer + frame neon (versi mini panel hero) */}
        <div className="lb-wrap relative w-full" style={{ filter: 'drop-shadow(0 0 14px rgba(29,78,216,0.5))' }}>
          <div
            className="absolute inset-0 pointer-events-none z-20"
            style={{ clipPath: CHAMFER, background: FRAME_GRADIENT }}
            aria-hidden="true"
          />
          <div
            className="relative bg-slate-900/75 backdrop-blur-md px-5 py-6 sm:px-6 sm:py-7 text-center overflow-hidden"
            style={{ clipPath: CHAMFER }}
          >
            <div className="lb-line-t absolute top-0 left-4 w-9 h-[2px] bg-gradient-to-r from-blue-500 to-slate-300/80" style={{ boxShadow: '0 0 8px rgba(59,130,246,0.7)' }} aria-hidden="true" />
            <div className="lb-line-b absolute bottom-0 right-4 w-9 h-[2px] bg-gradient-to-l from-blue-500 to-slate-300/80" style={{ boxShadow: '0 0 8px rgba(148,163,184,0.6)' }} aria-hidden="true" />

            {/* Label status + garis V, seperti label hero */}
            <div className="inline-flex flex-col items-center mb-4">
              <span className="text-cyan-400 text-[10px] font-bold tracking-widest uppercase flex items-center">
                <span>Loading</span>
                <span className="lb-cursor ml-0.5">_</span>
              </span>
              <svg className="w-8 h-1.5 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M 0 0 L 20 8 L 40 0" />
              </svg>
            </div>

            {/* Wordmark: LIBI + logo X (X-nya yang berdenyut sebagai indikator) */}
            <div>
              <span
                className="inline-flex items-center font-bold text-white text-3xl sm:text-4xl tracking-wider drop-shadow-[0_0_10px_rgba(6,182,212,0.4)]"
                style={{ fontFamily: "'Rajdhani','Orbitron',sans-serif" }}
                aria-hidden="true"
              >
                {['L', 'I', 'B', 'I'].map((ch, i) => (
                  <span key={i} className="lb-letter" style={{ animationDelay: `${i * 0.06}s` }}>{ch}</span>
                ))}
                <img
                  src="/libix-logo.png"
                  alt=""
                  className="lb-logo h-[1.8em] w-auto object-contain -ml-[0.38em] -my-[0.375em]"
                />
              </span>
            </div>
          </div>
        </div>

        {/* Garis glow bawah dengan sorotan yang menyapu (pengganti progress bar) */}
        <div className="relative w-28 sm:w-36 h-[2px] bg-cyan-400/15 overflow-hidden" aria-hidden="true">
          <div className="lb-sweep absolute inset-y-0 w-1/3 bg-cyan-400 shadow-[0_0_15px_#22d3ee,0_0_30px_#22d3ee]" />
        </div>
      </div>
    </div>
  );
}