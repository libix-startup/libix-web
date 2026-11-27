import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useLocation } from "react-router-dom";

const ERROR_MAP = {
  404: {
    color: "cyan",
    icon: "fas fa-satellite-dish",
    titleKey: "err.e404_title",
    msgKey: "err.e404_msg",
    ctaKey: "err.cta_home",
  },
  403: {
    color: "amber",
    icon: "fas fa-lock",
    titleKey: "err.e403_title",
    msgKey: "err.e403_msg",
    ctaKey: "err.cta_home",
  },
  401: {
    color: "amber",
    icon: "fas fa-user-lock",
    titleKey: "err.e401_title",
    msgKey: "err.e401_msg",
    ctaKey: "err.cta_home",
  },
  500: {
    color: "red",
    icon: "fas fa-bomb",
    titleKey: "err.e500_title",
    msgKey: "err.e500_msg",
    ctaKey: "err.cta_reload",
  },
  503: {
    color: "red",
    icon: "fas fa-server",
    titleKey: "err.e503_title",
    msgKey: "err.e503_msg",
    ctaKey: "err.cta_reload",
  },
  offline: {
    color: "fuchsia",
    icon: "fas fa-wifi",
    titleKey: "err.offline_title",
    msgKey: "err.offline_msg",
    ctaKey: "err.cta_reload",
  },
  crash: {
    color: "red",
    icon: "fas fa-bug",
    titleKey: "err.crash_title",
    msgKey: "err.crash_msg",
    ctaKey: "err.cta_reload",
  },
};

const COLOR_MAP = {
  cyan: {
    stroke: "#06b6d4",
    glow: "rgba(6,182,212,0.5)",
    border: "border-cyan-500",
    shadow: "shadow-[0_0_30px_rgba(6,182,212,0.3)]",
    text: "text-cyan-400",
    badge: "bg-cyan-500/20 border-cyan-500/40 text-cyan-300",
  },
  amber: {
    stroke: "#f59e0b",
    glow: "rgba(245,158,11,0.5)",
    border: "border-amber-500",
    shadow: "shadow-[0_0_30px_rgba(245,158,11,0.3)]",
    text: "text-amber-400",
    badge: "bg-amber-500/20 border-amber-500/40 text-amber-300",
  },
  red: {
    stroke: "#ef4444",
    glow: "rgba(239,68,68,0.5)",
    border: "border-red-500",
    shadow: "shadow-[0_0_30px_rgba(239,68,68,0.3)]",
    text: "text-red-400",
    badge: "bg-red-500/20 border-red-500/40 text-red-300",
  },
  fuchsia: {
    stroke: "#d946ef",
    glow: "rgba(217,70,239,0.5)",
    border: "border-fuchsia-500",
    shadow: "shadow-[0_0_30px_rgba(217,70,239,0.3)]",
    text: "text-fuchsia-400",
    badge: "bg-fuchsia-500/20 border-fuchsia-500/40 text-fuchsia-300",
  },
};

/**
 * RobotError - halaman error full-screen dengan karakter robot cyberpunk.
 *
 * Props:
 *  @param {number|string} code    - Kode error: 404 | 403 | 401 | 500 | 503 | 'offline' | 'crash'
 *  @param {string}        [detail] - Pesan tambahan opsional (misal nama path yang tidak ditemukan)
 */
export default function RobotError({ code = 404, detail }) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const cfg = ERROR_MAP[code] ?? ERROR_MAP[404];
  const clr = COLOR_MAP[cfg.color];
  const isInt = typeof code === "number";

  const handleCTA = () => {
    if (cfg.ctaKey === "err.cta_reload") {
      window.location.reload();
    } else {
      navigate("/");
    }
  };

  return (
    <div className="fixed inset-0 z-[99998] flex flex-col items-center justify-center bg-[#070b14] overflow-hidden select-none px-4">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&display=swap');

        @keyframes errHover {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-18px); }
        }
        @keyframes errFire {
          0%, 100% { transform: scaleY(1) scaleX(1); opacity: 0.9; }
          50%       { transform: scaleY(1.5) scaleX(1.15); opacity: 1; }
        }
        @keyframes errShake {
          0%, 100% { transform: rotate(0deg); }
          20%       { transform: rotate(-12deg); }
          40%       { transform: rotate(10deg); }
          60%       { transform: rotate(-8deg); }
          80%       { transform: rotate(6deg); }
        }
        @keyframes errBubble {
          0%   { transform: scale(0.7) translateY(16px); opacity: 0; }
          100% { transform: scale(1) translateY(0);      opacity: 1; }
        }
        @keyframes errFadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes errGlitch {
          0%   { clip-path: inset(0 0 95% 0); transform: translate(-2px, 0); }
          20%  { clip-path: inset(30% 0 50% 0); transform: translate(2px, 0); }
          40%  { clip-path: inset(60% 0 20% 0); transform: translate(-1px, 0); }
          60%  { clip-path: inset(10% 0 80% 0); transform: translate(1px, 0); }
          80%  { clip-path: inset(80% 0 5% 0); transform: translate(-2px, 0); }
          100% { clip-path: inset(0 0 0 0); transform: translate(0, 0); }
        }
        @keyframes scanLine {
          0%   { top: -5%; }
          100% { top: 105%; }
        }

        .err-hover   { animation: errHover  3.5s ease-in-out infinite; }
        .err-fire    { animation: errFire   0.15s ease-in-out infinite; transform-origin: top; }
        .err-shake   { animation: errShake  1.8s ease-in-out infinite; transform-origin: center bottom; }
        .err-bubble  { animation: errBubble 0.6s cubic-bezier(0.175,0.885,0.32,1.275) forwards; }
        .err-fade-up { animation: errFadeUp 0.7s ease forwards; }
        .err-glitch  { animation: errGlitch 0.4s steps(1) infinite; }
        .err-scan    { animation: scanLine  4s linear infinite; }
      `}</style>

      {/* Scan line */}
      <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-400/40 to-transparent pointer-events-none err-scan" />

      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(239,68,68,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(239,68,68,0.4) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Ambient glow */}
      <div
        className="absolute top-1/3 left-1/3 w-80 h-80 rounded-full blur-[100px] pointer-events-none opacity-20"
        style={{ background: clr.stroke }}
      />

      {/* Layout utama */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 w-full max-w-4xl err-fade-up">
        {/* ── Kolom Kiri: Robot ─────────────────────────────── */}
        <div className="flex flex-col items-center gap-4">
          {/* Gelembung tooltip robot */}
          <div
            className="err-bubble relative bg-slate-900/90 backdrop-blur-md border p-4 rounded-2xl max-w-[260px] text-center"
            style={{
              borderColor: clr.stroke,
              boxShadow: `0 0 20px ${clr.glow}`,
            }}
          >
            <div
              className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-5 h-5 bg-slate-900 rotate-45"
              style={{
                borderBottom: `1px solid ${clr.stroke}`,
                borderRight: `1px solid ${clr.stroke}`,
              }}
            />
            <p className="text-white text-sm font-semibold leading-relaxed drop-shadow-[0_0_4px_rgba(255,255,255,0.3)]">
              {t(cfg.msgKey)}
            </p>
          </div>

          {/* Robot SVG */}
          <div className="err-hover relative w-48 h-60 sm:w-64 sm:h-80">
            <svg
              viewBox="0 0 200 250"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
              style={{ filter: `drop-shadow(0 0 18px ${clr.glow})` }}
            >
              {/* Roket & Api */}
              <path
                d="M 80 180 L 120 180 L 110 200 L 90 200 Z"
                fill="#1e293b"
                stroke={clr.stroke}
                strokeWidth="2"
              />
              <g className="err-fire">
                <path d="M 90 200 Q 100 250 110 200 Z" fill={clr.stroke} />
                <path
                  d="M 95 200 Q 100 228 105 200 Z"
                  fill="#22d3ee"
                  opacity="0.7"
                />
              </g>

              {/* Badan */}
              <rect
                x="60"
                y="90"
                width="80"
                height="90"
                rx="20"
                fill="#0f172a"
                stroke={clr.stroke}
                strokeWidth="3"
              />
              <path
                d="M 70 100 L 130 100 L 120 130 L 80 130 Z"
                fill="#1e293b"
              />
              {/* Core berdenyut */}
              <circle
                cx="100"
                cy="155"
                r="12"
                fill="none"
                stroke={clr.stroke}
                strokeWidth="2"
                className="animate-pulse"
              />
              <circle
                cx="100"
                cy="155"
                r="6"
                fill={clr.stroke}
                className="animate-pulse"
                style={{ filter: `drop-shadow(0 0 8px ${clr.stroke})` }}
              />

              {/* Kepala */}
              <rect x="90" y="75" width="20" height="15" fill="#334155" />
              <rect
                x="55"
                y="25"
                width="90"
                height="55"
                rx="15"
                fill="#0f172a"
                stroke={clr.stroke}
                strokeWidth="3"
              />
              {/* Antena */}
              <line
                x1="100"
                y1="25"
                x2="100"
                y2="10"
                stroke={clr.stroke}
                strokeWidth="3"
              />
              <circle
                cx="100"
                cy="8"
                r="4"
                fill={clr.stroke}
                className="animate-pulse"
                style={{ filter: `drop-shadow(0 0 6px ${clr.stroke})` }}
              />
              {/* Visor */}
              <rect
                x="65"
                y="40"
                width="70"
                height="25"
                rx="8"
                fill="#070b14"
              />
              {/* Mata - ekspresi sedih/panik sesuai severity */}
              {cfg.color === "red" ? (
                <>
                  {/* Mata X (panik/error fatal) */}
                  <line
                    x1="80"
                    y1="48"
                    x2="90"
                    y2="58"
                    stroke={clr.stroke}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <line
                    x1="90"
                    y1="48"
                    x2="80"
                    y2="58"
                    stroke={clr.stroke}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <line
                    x1="110"
                    y1="48"
                    x2="120"
                    y2="58"
                    stroke={clr.stroke}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <line
                    x1="120"
                    y1="48"
                    x2="110"
                    y2="58"
                    stroke={clr.stroke}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </>
              ) : cfg.color === "amber" ? (
                <>
                  {/* Mata segitiga (waspada/akses ditolak) */}
                  <path
                    d="M 82 57 L 88 45 L 94 57 Z"
                    fill={clr.stroke}
                    style={{ filter: `drop-shadow(0 0 6px ${clr.stroke})` }}
                  />
                  <path
                    d="M 106 57 L 112 45 L 118 57 Z"
                    fill={clr.stroke}
                    style={{ filter: `drop-shadow(0 0 6px ${clr.stroke})` }}
                  />
                </>
              ) : (
                <>
                  {/* Mata normal (404/info) */}
                  <circle
                    cx="85"
                    cy="52.5"
                    r="5"
                    fill={clr.stroke}
                    style={{ filter: `drop-shadow(0 0 8px ${clr.stroke})` }}
                  />
                  <circle
                    cx="115"
                    cy="52.5"
                    r="5"
                    fill={clr.stroke}
                    style={{ filter: `drop-shadow(0 0 8px ${clr.stroke})` }}
                  />
                </>
              )}

              {/* Tangan kiri - rileks */}
              <path
                d="M 60 110 Q 30 120 40 160"
                stroke="#334155"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="40" cy="160" r="8" fill="#1e293b" />

              {/* Tangan kanan - garuk kepala (ekspresi bingung) */}
              <g className="err-shake">
                <path
                  d="M 140 110 Q 168 80 162 45"
                  stroke="#1e293b"
                  strokeWidth="8"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle
                  cx="162"
                  cy="43"
                  r="10"
                  fill={clr.stroke}
                  stroke="#06b6d4"
                  strokeWidth="2"
                  style={{ filter: `drop-shadow(0 0 8px ${clr.stroke})` }}
                />
              </g>
            </svg>
          </div>
        </div>

        {/* ── Kolom Kanan: Info Error ────────────────────────── */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-5 max-w-sm">
          {/* Badge kode error */}
          <div
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold tracking-widest uppercase ${clr.badge}`}
          >
            <i className={`${cfg.icon} text-sm`}></i>
            <span>{isInt ? `Error ${code}` : code.toUpperCase()}</span>
          </div>

          {/* Judul glitch */}
          <div className="relative">
            <h1
              className={`text-4xl sm:text-5xl font-black tracking-tight ${clr.text}`}
              style={{
                fontFamily: "'Orbitron', sans-serif",
                textShadow: `0 0 20px ${clr.glow}, 0 0 40px ${clr.glow}`,
              }}
            >
              {t(cfg.titleKey)}
            </h1>
            {/* Glitch layer merah - hanya untuk error fatal */}
            {cfg.color === "red" && (
              <h1
                className="absolute inset-0 text-4xl sm:text-5xl font-black tracking-tight text-red-400 err-glitch pointer-events-none"
                style={{ fontFamily: "'Orbitron', sans-serif", opacity: 0.4 }}
                aria-hidden="true"
              >
                {t(cfg.titleKey)}
              </h1>
            )}
          </div>

          {/* Deskripsi */}
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {t(cfg.msgKey)}
          </p>

          {/* Detail path (opsional) */}
          {detail && (
            <code className="text-xs bg-slate-900 border border-slate-700 text-slate-400 px-3 py-1.5 rounded-lg font-mono break-all">
              {detail}
            </code>
          )}

          {/* Garis neon dekorasi */}
          <div
            className="w-full h-[2px] rounded-full"
            style={{
              background: `linear-gradient(to right, ${clr.stroke}, transparent)`,
            }}
          />

          {/* Tombol CTA */}
          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            <button
              onClick={handleCTA}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-white transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: `linear-gradient(135deg, ${clr.stroke}, #06b6d4)`,
                boxShadow: `0 0 20px ${clr.glow}`,
              }}
            >
              <i
                className={
                  cfg.ctaKey === "err.cta_reload"
                    ? "fas fa-redo"
                    : "fas fa-home"
                }
              ></i>
              {t(cfg.ctaKey)}
            </button>

            {/* Tombol sekunder: selalu ada opsi kembali ke home */}
            {cfg.ctaKey === "err.cta_reload" && (
              <button
                onClick={() => navigate("/")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-slate-300 border border-slate-700 hover:border-slate-500 hover:text-white transition-all duration-300"
              >
                <i className="fas fa-home"></i>
                {t("err.cta_home")}
              </button>
            )}
          </div>

          {/* Link kontak support */}
          <a
            href="https://wa.me/6285797574754"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-slate-500 hover:text-emerald-400 transition-colors flex items-center gap-1.5"
          >
            <i className="fab fa-whatsapp"></i>
            {t("err.contact_support")}
          </a>
        </div>
      </div>
    </div>
  );
}

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("[Libix ErrorBoundary]", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="font-sans">
          <RobotErrorStandalone code="crash" />
        </div>
      );
    }
    return this.props.children;
  }
}

function RobotErrorStandalone({ code = "crash" }) {
  const cfg = ERROR_MAP[code] ?? ERROR_MAP["crash"];
  const clr = COLOR_MAP[cfg.color];

  let msg, title, ctaLabel, supportLabel;
  try {
    const { t } = useTranslation();
    msg = t(cfg.msgKey);
    title = t(cfg.titleKey);
    ctaLabel = t("err.cta_reload");
    supportLabel = t("err.contact_support");
  } catch {
    msg = "Terjadi kesalahan tak terduga. Silakan muat ulang halaman.";
    title = "CRASH";
    ctaLabel = "Muat Ulang";
    supportLabel = "Hubungi Support";
  }

  return (
    <div className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#070b14] gap-6 px-4 text-center">
      <div
        className={`text-6xl font-black ${clr.text}`}
        style={{ fontFamily: "'Orbitron', sans-serif" }}
      >
        {title}
      </div>
      <p className="text-slate-400 max-w-sm text-sm leading-relaxed">{msg}</p>
      <button
        onClick={() => window.location.reload()}
        className="px-6 py-3 rounded-full font-semibold text-sm text-white"
        style={{
          background: `linear-gradient(135deg, ${clr.stroke}, #06b6d4)`,
          boxShadow: `0 0 20px ${clr.glow}`,
        }}
      >
        {ctaLabel}
      </button>
      <a
        href="https://wa.me/6285797574754"
        target="_blank"
        rel="noreferrer"
        className="text-xs text-slate-500 hover:text-emerald-400 transition-colors"
      >
        {supportLabel}
      </a>
    </div>
  );
}
