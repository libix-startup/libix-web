import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Navbar from "../layouts/Navbar";
import Footer from "../layouts/Footer";
import Wa from "../layouts/Wa";
import Robot1 from "../layouts/Robot1";
import Robot2 from "../layouts/Robot2";
import mineloveLogo from "../assets/logos/minelove-logo.png";
import penoteLogo from "../assets/logos/penote-logo.png";
import jexelLogo from "../assets/logos/jexel-logo.jpg";
import minelove1 from "../assets/reviews/minelove1.jpeg";
import minelove2 from "../assets/reviews/minelove2.jpeg";

const CHAMFER_SM =
  "polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)";

function GlowDivider() {
  return (
    <>
      <div className="hidden md:block w-[2px] bg-cyan-400 shadow-[0_0_15px_#22d3ee,0_0_30px_#22d3ee] rounded-full"></div>
      <div className="md:hidden h-[2px] w-full bg-cyan-400 shadow-[0_0_15px_#22d3ee,0_0_30px_#22d3ee] rounded-full"></div>
    </>
  );
}

function ChamferButton({ onClick, icon, children, small = false }) {
  return (
    <div
      className="inline-block"
      style={{ filter: "drop-shadow(0 0 10px rgba(34,211,238,0.55))" }}
    >
      <button
        type="button"
        onClick={onClick}
        className={`inline-flex items-center gap-3 bg-cyan-400 hover:bg-white text-[#070b14] font-bold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 ${small ? "px-8 py-3 text-sm" : "px-10 py-4"}`}
        style={{ clipPath: CHAMFER_SM }}
      >
        <i className={`${icon} ${small ? "" : "text-xl"}`}></i>
        {children}
      </button>
    </div>
  );
}

function ProductHeader({ logo, logoAlt, label, name, desc }) {
  return (
    <div className="flex flex-col items-center text-center mb-16">
      <img
        src={logo}
        alt={logoAlt}
        className="h-16 w-auto object-contain mb-6"
      />
      <div className="inline-flex flex-col items-center mb-3">
        <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">
          {label}
        </span>
        <svg
          className="w-12 h-2 text-cyan-400 mt-1"
          viewBox="0 0 40 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M 0 0 L 20 8 L 40 0" />
        </svg>
      </div>
      <h2 className="text-4xl md:text-5xl font-extrabold mb-5 leading-tight">
        <span className="text-blue-400 [-webkit-text-stroke:0.8px_#94a3b8]">
          {name}
        </span>
      </h2>
      <div className="w-12 h-1 bg-cyan-400 rounded-full mb-6 shadow-[0_0_10px_#22d3ee]"></div>
      <p className="text-slate-400 max-w-2xl leading-relaxed text-justify hyphens-auto">
        {desc}
      </p>
    </div>
  );
}

function PreviewFrame({ onOpen, label, children }) {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className="relative w-full aspect-[9/16] overflow-hidden cursor-pointer border border-cyan-500/30 hover:border-cyan-400 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
    >
      {children}
    </div>
  );
}

export default function AppAndGame() {
  const { t } = useTranslation();
  const [modalData, setModalData] = useState({
    isOpen: false,
    type: "",
    src: "",
  });
  const [wipOpen, setWipOpen] = useState(false);
  const [downloadCount, setDownloadCount] = useState(1121);

  const COUNTER_URL = "https://libix.tech/counter.php";

  const openModal = (type, src) => setModalData({ isOpen: true, type, src });
  const closeModal = () => setModalData({ isOpen: false, type: "", src: "" });
  const openWip = () => setWipOpen(true);
  const closeWip = () => setWipOpen(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch(COUNTER_URL)
      .then((res) => res.json())
      .then((data) => {
        if (data.count) setDownloadCount(data.count);
      })
      .catch(() => {});
  }, []);

  const handleDownload = () => {
    fetch(COUNTER_URL, { method: "POST" })
      .then((res) => res.json())
      .then((data) => {
        if (data.count) setDownloadCount(data.count);
      })
      .catch(() => {});
    const link = document.createElement("a");
    link.href = "/apk/minelove-app.apk";
    link.download = "MineLove.apk";
    link.click();
  };

  return (
    <div className="font-sans bg-[#070b14] text-slate-100 min-h-screen selection:bg-cyan-500 selection:text-black">
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden border-b border-cyan-500/10">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/hero.gif')" }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#070b14]/80 via-[#070b14]/60 to-[#070b14]"></div>
        </div>
        <div className="relative z-10 px-4 w-full max-w-5xl mx-auto">
          <style>{`
            @keyframes lxWrapSlide { 0%{transform:scaleX(0);opacity:0} 8%{opacity:1} 100%{transform:scaleX(1);opacity:1} }
            @keyframes lxLineDraw  { 0%{transform:scaleX(0);opacity:0} 100%{transform:scaleX(1);opacity:1} }
            @keyframes lxContentIn { 0%{opacity:0;transform:scale(0.94)} 100%{opacity:1;transform:scale(1)} }
            @keyframes lxNeonPulse { 0%,100%{filter:drop-shadow(0 0 5px rgba(59,130,246,.5)) drop-shadow(0 0 10px rgba(29,78,216,.28))} 50%{filter:drop-shadow(0 0 9px rgba(59,130,246,.7)) drop-shadow(0 0 18px rgba(29,78,216,.4))} }
            .lx-wrap { transform-origin:left center; animation:lxWrapSlide .6s cubic-bezier(.22,.61,.36,1) both }
            .lx-line-t{ transform-origin:left center; animation:lxLineDraw .45s ease .55s both }
            .lx-line-b{ transform-origin:right center; animation:lxLineDraw .45s ease .55s both }
            .lx-content { animation:lxContentIn .5s ease .45s both }
            .lx-text { animation:lxNeonPulse 3.5s ease-in-out 1.2s infinite }
            @media(prefers-reduced-motion:reduce){.lx-wrap,.lx-line-t,.lx-line-b,.lx-content,.lx-text{animation:none!important;opacity:1!important;transform:none!important}}
          `}</style>
          <div className="lx-wrap relative">
            {/* Frame neon polygon chamfer */}
            <div
              className="absolute inset-0 pointer-events-none z-20"
              style={{
                clipPath:
                  "polygon(40px 0,100% 0,100% calc(100% - 40px),calc(100% - 40px) 100%,0 100%,0 40px)",
                background:
                  "linear-gradient(90deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) top/100% 2px no-repeat,linear-gradient(90deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) bottom/100% 2px no-repeat,linear-gradient(180deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) left/2px 100% no-repeat,linear-gradient(180deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) right/2px 100% no-repeat",
                boxShadow:
                  "0 0 16px rgba(29,78,216,0.5), 0 0 30px rgba(29,78,216,0.2)",
              }}
            />
            {/* Panel - polygon chamfer terjaga karena animasi ada di wrapper */}
            <div
              className="relative bg-slate-900/75 backdrop-blur-md p-8 md:p-14 text-center overflow-hidden"
              style={{
                clipPath:
                  "polygon(40px 0,100% 0,100% calc(100% - 40px),calc(100% - 40px) 100%,0 100%,0 40px)",
              }}
            >
              <div
                className="lx-line-t absolute top-0 left-10 w-20 h-[2px] bg-gradient-to-r from-blue-500 to-slate-300/80"
                style={{ boxShadow: "0 0 8px rgba(59,130,246,0.7)" }}
              ></div>
              <div
                className="lx-line-b absolute bottom-0 right-10 w-20 h-[2px] bg-gradient-to-l from-blue-500 to-slate-300/80"
                style={{ boxShadow: "0 0 8px rgba(148,163,184,0.6)" }}
              ></div>
              <div className="lx-content">
                <div className="inline-flex flex-col items-center mb-3">
                  <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">
                    {t("appgame_page.hero_label")}
                  </span>
                  <svg
                    className="w-12 h-2 text-cyan-400 mt-1"
                    viewBox="0 0 40 10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M 0 0 L 20 8 L 40 0" />
                  </svg>
                </div>
                <svg
                  className="lx-text w-[92%] max-w-xl sm:max-w-2xl md:max-w-4xl mx-auto block"
                  viewBox="0 0 880 155"
                  preserveAspectRatio="xMidYMid meet"
                  role="img"
                  aria-label="LIBIX"
                  style={{
                    filter:
                      "drop-shadow(0 0 6px rgba(59,130,246,0.55)) drop-shadow(0 0 12px rgba(29,78,216,0.3))",
                  }}
                >
                  <defs>
                    <linearGradient
                      id="lxStrokeAG"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#1d4ed8">
                        <animate
                          attributeName="stop-color"
                          values="#1d4ed8;#e2e8f0;#1d4ed8"
                          dur="5s"
                          repeatCount="indefinite"
                        />
                      </stop>
                      <stop offset="40%" stopColor="#94a3b8">
                        <animate
                          attributeName="stop-color"
                          values="#94a3b8;#2563eb;#94a3b8"
                          dur="5s"
                          repeatCount="indefinite"
                        />
                      </stop>
                      <stop offset="70%" stopColor="#e2e8f0">
                        <animate
                          attributeName="stop-color"
                          values="#e2e8f0;#1d4ed8;#e2e8f0"
                          dur="5s"
                          repeatCount="indefinite"
                        />
                      </stop>
                      <stop offset="100%" stopColor="#1d4ed8">
                        <animate
                          attributeName="stop-color"
                          values="#1d4ed8;#e2e8f0;#1d4ed8"
                          dur="5s"
                          repeatCount="indefinite"
                        />
                      </stop>
                    </linearGradient>
                  </defs>
                  <text
                    x="50%"
                    y="52%"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontFamily="'Rajdhani','Orbitron',sans-serif"
                    fontWeight="700"
                    fontSize="118"
                    letterSpacing="16"
                    fill="#ffffff"
                    stroke="url(#lxStrokeAG)"
                    strokeWidth="2.5"
                    vectorEffect="non-scaling-stroke"
                    style={{ paintOrder: "stroke" }}
                  >
                    LIBIX
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full z-20">
          <div className="h-[2px] w-full bg-cyan-400 shadow-[0_0_15px_#06b6d4,0_0_30px_#06b6d4]"></div>
        </div>
      </section>

      {/* 1. MINELOVE */}
      <section
        id="minelove"
        className="py-28 bg-[#0a0f1d] border-b border-cyan-500/10"
      >
        <div className="container mx-auto px-6 max-w-6xl">
          <ProductHeader
            logo={mineloveLogo}
            logoAlt="MineLove Logo"
            label={`${t("appgame_page.offline_tag")} / ${t("appgame_page.minelove_lang")}`}
            name="MineLove"
            desc={t("appgame_page.minelove_desc")}
          />

          <div className="flex flex-col items-center">
            <h3 className="text-2xl font-bold text-white mb-8 tracking-wide text-center">
              {t("appgame_page.minelove_preview")}
            </h3>
            <div className="grid grid-cols-3 gap-4 md:gap-6 w-full max-w-2xl">
              <PreviewFrame
                label="Preview 1"
                onOpen={() => openModal("image", minelove1)}
              >
                <img
                  src={minelove1}
                  alt="Preview 1"
                  className="w-full h-full object-cover"
                />
              </PreviewFrame>
              <PreviewFrame
                label="Preview 2"
                onOpen={() => openModal("image", minelove2)}
              >
                <img
                  src={minelove2}
                  alt="Preview 2"
                  className="w-full h-full object-cover"
                />
              </PreviewFrame>
              <PreviewFrame
                label="MineLove Video"
                onOpen={() =>
                  openModal(
                    "video",
                    "https://www.youtube.com/embed/LChwTxw-wBc",
                  )
                }
              >
                <iframe
                  src="https://www.youtube.com/embed/LChwTxw-wBc?autoplay=1&mute=1&loop=1&playlist=LChwTxw-wBc&controls=0"
                  title="MineLove Video"
                  className="w-full h-full pointer-events-none scale-150"
                  frameBorder="0"
                  allow="autoplay; encrypted-media"
                ></iframe>
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <span
                    className="w-10 h-10 bg-cyan-400 text-[#070b14] flex items-center justify-center"
                    style={{
                      clipPath:
                        "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
                    }}
                  >
                    <i className="fas fa-play text-xs ml-0.5"></i>
                  </span>
                </div>
              </PreviewFrame>
            </div>

            <div className="h-[2px] w-full max-w-2xl bg-cyan-400 shadow-[0_0_15px_#22d3ee,0_0_30px_#22d3ee] rounded-full my-14"></div>

            <p className="text-center mb-8">
              <span className="text-cyan-400 font-extrabold text-4xl md:text-5xl">
                {downloadCount.toLocaleString()}
              </span>
              <span className="block text-slate-400 mt-2">
                {t("appgame_page.download_count_label")}
              </span>
            </p>
            <ChamferButton onClick={handleDownload} icon="fas fa-download">
              {t("appgame_page.minelove_btn")}
            </ChamferButton>
          </div>
        </div>
      </section>

      {/* 2. PENOTE & 3. JEXEL */}
      <section id="lainnya" className="py-28 bg-[#070b14]">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col md:flex-row gap-10 md:gap-0 justify-between items-stretch">
            {[
              {
                logo: penoteLogo,
                alt: "PeNote Logo",
                name: "PeNote",
                langKey: "penote_lang",
                descKey: "penote_desc",
                btnKey: "penote_btn",
                icon: "fas fa-download",
              },
              {
                logo: jexelLogo,
                alt: "JeXel Logo",
                name: "JeXel",
                langKey: "jexel_lang",
                descKey: "jexel_desc",
                btnKey: "jexel_btn",
                icon: "fas fa-gamepad",
              },
            ].map((app, i) => (
              <React.Fragment key={app.name}>
                {i > 0 && <GlowDivider />}
                <div
                  className={`flex-1 flex flex-col items-center md:items-start text-center md:text-left ${i === 0 ? "md:pr-12" : "md:pl-12"}`}
                >
                  <img
                    src={app.logo}
                    alt={app.alt}
                    className="h-16 w-auto object-contain mb-6"
                  />
                  <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase mb-3">
                    {`${t("appgame_page.offline_tag")} / ${t(`appgame_page.${app.langKey}`)}`}
                  </span>
                  <h2 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
                    <span className="text-blue-400 [-webkit-text-stroke:0.8px_#94a3b8]">
                      {app.name}
                    </span>
                  </h2>
                  <p className="text-slate-300 leading-relaxed text-justify hyphens-auto mb-8">
                    {t(`appgame_page.${app.descKey}`)}
                  </p>
                  <div className="mt-auto">
                    <ChamferButton onClick={openWip} icon={app.icon} small>
                      {t(`appgame_page.${app.btnKey}`)}
                    </ChamferButton>
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {modalData.isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-xs md:max-w-sm aspect-[9/16] bg-slate-900 border border-cyan-400/50 overflow-hidden shadow-[0_0_50px_rgba(34,211,238,0.3)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 bg-black/60 text-white w-8 h-8 flex items-center justify-center hover:bg-cyan-400 hover:text-[#070b14] transition-colors backdrop-blur-md border border-white/20"
            >
              <i className="fas fa-times"></i>
            </button>
            {modalData.type === "image" ? (
              <img
                src={modalData.src}
                alt="Preview Full"
                className="w-full h-full object-cover"
              />
            ) : (
              <iframe
                src={modalData.src}
                title="Video Preview"
                className="w-full h-full"
                frameBorder="0"
                allow="autoplay; fullscreen; encrypted-media"
                allowFullScreen
              ></iframe>
            )}
          </div>
        </div>
      )}

      {wipOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={closeWip}
        >
          <div
            className="relative w-full max-w-sm bg-slate-900 border border-cyan-500/40 shadow-[0_0_50px_rgba(6,182,212,0.2)] p-8 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeWip}
              aria-label="Close"
              className="absolute top-4 right-4 bg-slate-800 text-slate-400 w-8 h-8 flex items-center justify-center hover:bg-slate-700 hover:text-white transition-colors border border-slate-700"
            >
              <i className="fas fa-times text-xs"></i>
            </button>
            <h3 className="text-2xl font-bold text-white mb-3 tracking-wide">
              {t("appgame_page.wip_title")}
            </h3>
            <div className="w-12 h-1 bg-cyan-400 rounded-full mx-auto mb-5 shadow-[0_0_10px_#22d3ee]"></div>
            <p className="text-slate-300 leading-relaxed mb-8">
              {t("appgame_page.wip_desc")}
            </p>
            <ChamferButton onClick={closeWip} icon="fas fa-check" small>
              OK
            </ChamferButton>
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
