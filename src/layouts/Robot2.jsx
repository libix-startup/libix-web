import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

export default function Robot2() {
  const { t } = useTranslation();
  const [stage, setStage] = useState(() =>
    sessionStorage.getItem("hasSeenRobot2") ? "done" : "hidden",
  );
  const timersRef = useRef([]);

  useEffect(() => {
    const hasSeenRobot2 = sessionStorage.getItem("hasSeenRobot2");
    if (hasSeenRobot2) return undefined;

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

    scheduleAt(300000, () => {
      sessionStorage.setItem("hasSeenRobot2", "true");
      setStage("entering");
    });
    scheduleAt(301500, () => setStage("speaking"));
    scheduleAt(311500, () => setStage("exiting"));
    scheduleAt(313000, () => setStage("done"));

    return () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, []);

  const skipAnimation = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    sessionStorage.setItem("hasSeenRobot2", "true");
    setStage("done");
  };

  if (stage === "hidden" || stage === "done") return null;

  return (
    <div className="fixed left-0 top-1/2 -translate-y-1/2 z-[9990] flex items-center pointer-events-none">
      <button
        type="button"
        onClick={skipAnimation}
        aria-label={t("robot2.skip")}
        className="absolute left-44 top-0 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-fuchsia-400/50 bg-slate-950/90 text-2xl text-white shadow-[0_0_16px_rgba(217,70,239,0.25)] transition hover:border-fuchsia-300 hover:text-fuchsia-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-300 pointer-events-auto"
      >
        <span aria-hidden="true">&times;</span>
      </button>

      <style>{`
        @keyframes slideInLeftHalf {
          0% { transform: translateX(-100%); }
          /* -35% membuat setengah bagian kiri robot tersembunyi di luar layar */
          100% { transform: translateX(-35%); } 
        }
        @keyframes slideOutLeft {
          0% { transform: translateX(-35%); }
          100% { transform: translateX(-100%); }
        }
        @keyframes hoverBot {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes fireFlicker {
          0%, 100% { transform: scaleY(1) scaleX(1); opacity: 0.9; }
          50% { transform: scaleY(1.4) scaleX(1.1); opacity: 1; }
        }
        @keyframes waveHand {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(20deg); }
          75% { transform: rotate(-10deg); }
        }
        @keyframes popBubbleRight {
          0% { transform: scale(0.5) translateX(-20px); opacity: 0; }
          100% { transform: scale(1) translateX(0); opacity: 1; }
        }

        .animate-slide-in { animation: slideInLeftHalf 1.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
        .animate-slide-out { animation: slideOutLeft 1.5s cubic-bezier(0.8, 0.2, 0.8, 1) forwards; }
        .animate-hover { animation: hoverBot 3.5s ease-in-out infinite; }
        .animate-fire { animation: fireFlicker 0.15s ease-in-out infinite; transform-origin: top; }
        .animate-wave { 
          animation: waveHand 1.5s ease-in-out infinite; 
          transform-origin: 130px 100px; /* Titik poros di bahu kanan */
        }
        .animate-bubble-right { animation: popBubbleRight 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
      `}</style>

      {/* Wrapper Animasi Masuk/Keluar (Translasi X) */}
      <div
        className={`relative flex items-center ${
          stage === "entering" || stage === "speaking"
            ? "animate-slide-in"
            : "animate-slide-out"
        }`}
      >
        {/* Karakter Robot */}
        <div className="animate-hover relative w-56 h-72 sm:w-72 sm:h-80 flex-shrink-0 pointer-events-auto">
          <svg
            viewBox="0 0 200 250"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full drop-shadow-[0_0_20px_rgba(6,182,212,0.4)]"
          >
            {/* --- ROKET & API --- */}
            <path
              d="M 80 180 L 120 180 L 110 200 L 90 200 Z"
              fill="#1e293b"
              stroke="#06b6d4"
              strokeWidth="2"
            />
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
            <rect x="90" y="75" width="20" height="15" fill="#334155" />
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

            {/* Antena miring ke kanan biar kelihatan dinamis */}
            <line
              x1="100"
              y1="25"
              x2="110"
              y2="8"
              stroke="#06b6d4"
              strokeWidth="3"
            />
            <circle
              cx="110"
              cy="6"
              r="4"
              fill="#d946ef"
              className="animate-pulse drop-shadow-[0_0_5px_#d946ef]"
            />

            <rect x="65" y="40" width="70" height="25" rx="8" fill="#070b14" />
            {/* Mata melirik ke arah kanan (arah layar user) */}
            <circle
              cx="95"
              cy="52.5"
              r="5"
              fill="#06b6d4"
              className="drop-shadow-[0_0_10px_#06b6d4]"
            />
            <circle
              cx="125"
              cy="52.5"
              r="5"
              fill="#06b6d4"
              className="drop-shadow-[0_0_10px_#06b6d4]"
            />

            {/* --- TANGAN KIRI (Tersembunyi di luar layar) --- */}
            <path
              d="M 60 110 Q 30 120 40 160"
              stroke="#334155"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="40" cy="160" r="8" fill="#1e293b" />

            {/* --- TANGAN KANAN (Melambai) --- */}
            <g className="animate-wave">
              {/* Lengan mengarah ke atas */}
              <path
                d="M 140 110 Q 170 90 165 50"
                stroke="#1e293b"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
              />
              {/* Telapak Tangan */}
              <circle
                cx="165"
                cy="50"
                r="10"
                fill="#d946ef"
                stroke="#06b6d4"
                strokeWidth="2"
                className="drop-shadow-[0_0_10px_#d946ef]"
              />
            </g>
          </svg>
        </div>

        {/* Gelembung Teks */}
        {stage === "speaking" && (
          <div className="absolute left-[70%] md:left-[80%] animate-bubble-right z-10 pointer-events-auto">
            <div className="relative bg-slate-900/90 backdrop-blur-md border border-fuchsia-500 p-4 rounded-2xl shadow-[0_0_25px_rgba(217,70,239,0.3)] w-[220px] sm:w-[280px]">
              {/* Ekor Gelembung (Nunjuk ke kiri ke arah robot) */}
              <div className="absolute top-1/2 -left-3 -translate-y-1/2 w-6 h-6 bg-slate-900 border-b border-l border-fuchsia-500 rotate-45"></div>

              <p className="text-white text-sm sm:text-base font-semibold leading-relaxed drop-shadow-[0_0_2px_rgba(255,255,255,0.4)]">
                {t("robot2.msg")}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
