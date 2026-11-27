import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

export default function Robot1() {
  const { t } = useTranslation();
  // States: 'hidden', 'entering', 'speaking1', 'speaking2', 'exiting', 'done'
  const [stage, setStage] = useState(() =>
    sessionStorage.getItem("hasSeenRobot1") ? "done" : "hidden",
  );
  const timersRef = useRef([]);

  useEffect(() => {
    const hasSeenRobot = sessionStorage.getItem("hasSeenRobot1");
    if (hasSeenRobot) return undefined;

    let sessionStartedAt = Number(
      sessionStorage.getItem("libix_robot_session_started_at"),
    );
    if (!sessionStartedAt) {
      sessionStartedAt = Date.now();
      sessionStorage.setItem(
        "libix_robot_session_started_at",
        String(sessionStartedAt),
      );
    }

    const scheduleAt = (offset, callback) => {
      const remaining = Math.max(0, sessionStartedAt + offset - Date.now());
      timersRef.current.push(setTimeout(callback, remaining));
    };

    scheduleAt(120000, () => {
      sessionStorage.setItem("hasSeenRobot1", "true");
      setStage("entering");
    });
    scheduleAt(123500, () => setStage("speaking1"));
    scheduleAt(133500, () => setStage("speaking2"));
    scheduleAt(143500, () => setStage("exiting"));
    scheduleAt(146500, () => setStage("done"));

    return () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, []);

  const skipAnimation = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    sessionStorage.setItem("hasSeenRobot1", "true");
    setStage("done");
  };

  if (stage === "hidden" || stage === "done") return null;

  return (
    <div className="fixed inset-0 z-[99999] flex flex-col items-center justify-center pointer-events-auto">
      <button
        type="button"
        onClick={skipAnimation}
        aria-label={t("robot1.skip")}
        className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-cyan-400/50 bg-slate-950/90 text-2xl text-white shadow-[0_0_16px_rgba(6,182,212,0.25)] transition hover:border-cyan-300 hover:text-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
      >
        <span aria-hidden="true">&times;</span>
      </button>
      {/* Background Dimmer & Blur */}
      <div
        className={`absolute inset-0 bg-[#070b14]/80 backdrop-blur-sm transition-opacity duration-1000 ${
          stage === "entering" || stage === "exiting"
            ? "opacity-0"
            : "opacity-100"
        }`}
      />

      <style>{`
        @keyframes slideUp {
          0% { transform: translateY(120vh) scale(0.5); opacity: 0; }
          100% { transform: translateY(0) scale(1); opacity: 1; }
        }
        @keyframes slideDown {
          0% { transform: translateY(0) scale(1); opacity: 1; }
          100% { transform: translateY(120vh) scale(0.5); opacity: 0; }
        }
        @keyframes hoverBot {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes fireFlicker {
          0%, 100% { transform: scaleY(1) scaleX(1); opacity: 0.9; }
          50% { transform: scaleY(1.4) scaleX(1.1); opacity: 1; }
        }
        @keyframes pointForward {
          0%, 100% { transform: scale(1) translateY(0); }
          50% { transform: scale(1.15) translateY(-5px); drop-shadow: 0 0 30px #06b6d4; }
        }
        @keyframes popBubble {
          0% { transform: scale(0.8) translateY(20px); opacity: 0; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
        
        .animate-enter { animation: slideUp 1.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
        .animate-exit { animation: slideDown 1.5s cubic-bezier(0.8, 0.2, 0.8, 1) forwards; }
        .animate-hover { animation: hoverBot 3s ease-in-out infinite; }
        .animate-fire { animation: fireFlicker 0.15s ease-in-out infinite; transform-origin: top; }
        .animate-point { animation: pointForward 2s ease-in-out infinite; }
        .animate-bubble { animation: popBubble 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
      `}</style>

      {/* Main Container Robot & Chat */}
      <div
        className={`relative z-10 flex flex-col items-center w-full max-w-lg px-4 ${
          stage === "entering"
            ? "animate-enter"
            : stage === "exiting"
              ? "animate-exit"
              : ""
        }`}
      >
        {/* Gelembung Chat */}
        <div className="h-28 flex items-end justify-center mb-6 w-full">
          {(stage === "speaking1" || stage === "speaking2") && (
            <div
              key={stage} // Biar re-trigger animasi saat state berubah
              className="animate-bubble relative bg-slate-900/90 border border-cyan-400 p-5 rounded-2xl shadow-[0_0_30px_rgba(6,182,212,0.4)] max-w-sm text-center"
            >
              {/* Ekor Gelembung (Nunjuk ke Robot) */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-slate-900 border-b border-r border-cyan-400 rotate-45"></div>

              <p className="text-white md:text-lg font-bold leading-relaxed tracking-wide drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">
                {stage === "speaking1" ? t("robot1.msg1") : t("robot1.msg2")}
              </p>
            </div>
          )}
        </div>

        {/* Karakter Robot (Cyber Neon Style) */}
        <div className="animate-hover relative w-64 h-80 sm:w-80 sm:h-96">
          <svg
            viewBox="0 0 200 250"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full drop-shadow-[0_0_20px_rgba(6,182,212,0.3)]"
          >
            {/* --- ROKET & API (Pengganti Kaki) --- */}
            {/* Mesin Pendorong */}
            <path
              d="M 80 180 L 120 180 L 110 200 L 90 200 Z"
              fill="#1e293b"
              stroke="#06b6d4"
              strokeWidth="2"
            />
            {/* Api Roket (Animasi Flicker) */}
            <g className="animate-fire">
              <path
                d="M 90 200 Q 100 250 110 200 Z"
                fill="#d946ef"
                className="drop-shadow-[0_0_15px_#d946ef]"
              />
              <path
                d="M 95 200 Q 100 230 105 200 Z"
                fill="#22d3ee"
                className="drop-shadow-[0_0_10px_#22d3ee]"
              />
            </g>

            {/* --- BADAN ROBOT --- */}
            {/* Core Body */}
            <rect
              x="60"
              y="90"
              width="80"
              height="90"
              rx="20"
              fill="#0f172a"
              stroke="#06b6d4"
              strokeWidth="3"
            />
            {/* Armor Plates */}
            <path d="M 70 100 L 130 100 L 120 130 L 80 130 Z" fill="#1e293b" />
            <circle
              cx="100"
              cy="155"
              r="12"
              fill="none"
              stroke="#d946ef"
              strokeWidth="2"
              className="animate-pulse"
            />
            <circle
              cx="100"
              cy="155"
              r="6"
              fill="#06b6d4"
              className="animate-pulse drop-shadow-[0_0_8px_#06b6d4]"
            />

            {/* --- KEPALA ROBOT --- */}
            {/* Leher */}
            <rect x="90" y="75" width="20" height="15" fill="#334155" />
            {/* Kepala Utama */}
            <rect
              x="55"
              y="25"
              width="90"
              height="55"
              rx="15"
              fill="#0f172a"
              stroke="#d946ef"
              strokeWidth="3"
            />
            {/* Antena */}
            <line
              x1="100"
              y1="25"
              x2="100"
              y2="10"
              stroke="#06b6d4"
              strokeWidth="3"
            />
            <circle
              cx="100"
              cy="8"
              r="4"
              fill="#d946ef"
              className="animate-pulse drop-shadow-[0_0_5px_#d946ef]"
            />
            {/* Visor Layar (Mata) */}
            <rect x="65" y="40" width="70" height="25" rx="8" fill="#070b14" />
            {/* Animasi Mata Neon (Melihat ke arah user) */}
            <circle
              cx="85"
              cy="52.5"
              r="5"
              fill="#06b6d4"
              className="animate-pulse drop-shadow-[0_0_10px_#06b6d4]"
            />
            <circle
              cx="115"
              cy="52.5"
              r="5"
              fill="#06b6d4"
              className="animate-pulse drop-shadow-[0_0_10px_#06b6d4]"
            />

            {/* --- TANGAN KIRI (Sedang Rileks) --- */}
            <path
              d="M 60 110 Q 30 120 40 160"
              stroke="#334155"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <circle
              cx="40"
              cy="160"
              r="8"
              fill="#d946ef"
              stroke="#06b6d4"
              strokeWidth="2"
            />

            {/* --- TANGAN KANAN (Nunjuk ke Arah User / Tengah Layar) --- */}
            {/* Dibikin efek pop-out biar terasa nunjuk langsung ke wajah user */}
            <g className="animate-point">
              {/* Lengan foreshortened (Membesar ke depan) */}
              <circle
                cx="160"
                cy="130"
                r="18"
                fill="#0f172a"
                stroke="#d946ef"
                strokeWidth="3"
              />
              {/* Tangan / Telapak */}
              <circle
                cx="160"
                cy="130"
                r="12"
                fill="#06b6d4"
                className="drop-shadow-[0_0_15px_#06b6d4]"
              />
              {/* Garis konektor lengan */}
              <path
                d="M 140 110 L 155 125"
                stroke="#1e293b"
                strokeWidth="8"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
