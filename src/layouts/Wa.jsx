import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function Wa() {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const initialTimer = setTimeout(() => {
      setIsVisible(true);
      setTimeout(() => setIsVisible(false), 11000);
    }, 2000);

    const interval = setInterval(() => {
      setIsVisible(true);
      setTimeout(() => setIsVisible(false), 11000);
    }, 14000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  const active = isVisible || isHovered;

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex items-end gap-3 select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Keyframes Animasi Custom */}
      <style>{`
        @keyframes robotWave {
          0%, 100% { transform: rotate(0deg); }
          20% { transform: rotate(-25deg); }
          40% { transform: rotate(15deg); }
          60% { transform: rotate(-25deg); }
          80% { transform: rotate(10deg); }
        }
        @keyframes robotPopIn {
          0% { transform: translateY(50px) scale(0.3); opacity: 0; }
          70% { transform: translateY(-6px) scale(1.05); opacity: 1; }
          100% { transform: translateY(0) scale(1); opacity: 1; }
        }
        @keyframes robotPopOut {
          0% { transform: translateY(0) scale(1); opacity: 1; }
          30% { transform: translateY(-6px) scale(1.05); opacity: 1; }
          100% { transform: translateY(50px) scale(0.3); opacity: 0; }
        }
        @keyframes tooltipIn {
          0% { transform: translateX(20px) scale(0.8); opacity: 0; }
          100% { transform: translateX(0) scale(1); opacity: 1; }
        }
        @keyframes tooltipOut {
          0% { transform: translateX(0) scale(1); opacity: 0; }
          100% { transform: translateX(20px) scale(0.8); opacity: 0; }
        }
        @keyframes floatGentle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }

        .animate-robot-in {
          animation: robotPopIn 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        .animate-robot-out {
          animation: robotPopOut 0.5s ease-in forwards;
        }
        .animate-tooltip-in {
          animation: tooltipIn 0.5s ease-out forwards;
        }
        .animate-tooltip-out {
          animation: tooltipOut 0.4s ease-in forwards;
        }
        .animate-wave-arm {
          animation: robotWave 1.6s infinite ease-in-out;
          transform-origin: 68px 52px;
        }
        .animate-float-gentle {
          animation: floatGentle 3s ease-in-out infinite;
        }
      `}</style>

      {/* Tooltip di Samping Kiri Tombol */}
      <div
        className={`mb-3 ${active ? "animate-tooltip-in" : "animate-tooltip-out"}`}
      >
        <div className="bg-white text-gray-800 text-xs sm:text-sm font-bold px-4 py-2.5 rounded-2xl shadow-xl border border-green-100 flex items-center gap-2 animate-float-gentle relative">
          <span className="whitespace-nowrap">{t("wa.tooltip")}</span>

          {/* Ekor Balon Teks Mengarah ke Kanan (ke arah Tombol WA) */}
          <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-white border-t border-r border-green-100 rotate-45"></div>
        </div>
      </div>

      {/* Kolom Vertikal: Robot di Atas & Tombol WA di Bawah */}
      <div className="flex flex-col items-center relative">
        {/* Karakter Robot */}
        <div
          className={`mb-[-12px] z-10 ${active ? "animate-robot-in" : "animate-robot-out"}`}
        >
          <svg
            width="70"
            height="70"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-lg"
          >
            {/* Antena Robot */}
            <line
              x1="50"
              y1="18"
              x2="50"
              y2="8"
              stroke="#4B5563"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle
              cx="50"
              cy="6"
              r="4"
              fill="#10B981"
              className="animate-pulse"
            />

            {/* Kepala Robot */}
            <rect
              x="28"
              y="18"
              width="44"
              height="32"
              rx="10"
              fill="#2563EB"
              stroke="#1D4ED8"
              strokeWidth="2"
            />

            {/* Layar Muka */}
            <rect x="33" y="23" width="34" height="22" rx="6" fill="#0F172A" />

            {/* Mata & Senyum */}
            <circle cx="42" cy="32" r="3" fill="#38BDF8" />
            <circle cx="58" cy="32" r="3" fill="#38BDF8" />
            <path
              d="M43 39 C47 42, 53 42, 57 39"
              stroke="#38BDF8"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />

            {/* Badan Robot */}
            <rect
              x="32"
              y="50"
              width="36"
              height="28"
              rx="8"
              fill="#3B82F6"
              stroke="#1D4ED8"
              strokeWidth="2"
            />
            <circle cx="50" cy="62" r="5" fill="#10B981" />

            {/* Tangan Kiri (Menunjuk ke Bawah / Tombol WA) */}
            <path
              d="M28 54 Q 16 62, 20 72"
              stroke="#2563EB"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="20" cy="72" r="3.5" fill="#1D4ED8" />

            {/* Tangan Kanan (Melambai) */}
            <g className="animate-wave-arm">
              <path
                d="M72 54 Q 86 42, 82 28"
                stroke="#2563EB"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="82" cy="28" r="4.5" fill="#10B981" />
            </g>
          </svg>
        </div>

        {/* Tombol Utama WhatsApp */}
        <a
          href="https://wa.me/6285797574754"
          target="_blank"
          rel="noreferrer"
          className="relative z-20 flex items-center justify-center w-16 h-16 bg-gradient-to-tr from-green-600 to-green-500 text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group"
          aria-label="Chat via WhatsApp"
        >
          {/* Aura / Glow */}
          <span className="absolute -inset-1 rounded-full bg-green-500 opacity-40 blur-md group-hover:opacity-80 transition duration-300"></span>

          {/* Icon WA */}
          <i className="fab fa-whatsapp text-4xl relative z-10 transition-transform duration-300 group-hover:rotate-12"></i>
        </a>
      </div>
    </div>
  );
}
