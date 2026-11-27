import { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Navbar from "../layouts/Navbar";
import Footer from "../layouts/Footer";
import Wa from "../layouts/Wa";
import Robot1 from "../layouts/Robot1";
import Robot2 from "../layouts/Robot2";
import flavoryLogo from "../assets/logos/flavory-logo.png";
import keyFlavoryLogo from "../assets/logos/keyflavory-logo.png";
import flavory1 from "../assets/reviews/flavory1.png";
import flavory2 from "../assets/reviews/flavory2.png";
import keyFlavoryPreview from "../assets/reviews/keyflavory.png";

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

function Marker() {
  return (
    <span className="mt-0.5 text-cyan-400 font-bold drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] whitespace-nowrap">
      &lt;-&gt;
    </span>
  );
}

function ChamferLink({ href, icon, children }) {
  return (
    <div style={{ filter: "drop-shadow(0 0 10px rgba(34,211,238,0.55))" }}>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-3 bg-cyan-400 hover:bg-white text-[#070b14] font-bold px-10 py-4 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
        style={{ clipPath: CHAMFER_SM }}
      >
        <i className={`${icon} text-xl`}></i>
        {children}
      </a>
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

function PreviewShot({ src, alt, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(src)}
      className="block w-full aspect-video overflow-hidden border border-cyan-500/30 hover:border-cyan-400 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
    >
      <img src={src} alt={alt} className="w-full h-full object-cover" />
    </button>
  );
}

export default function Saas() {
  const { t } = useTranslation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [wipOpen, setWipOpen] = useState(false);

  const openModal = (imgSrc) => {
    setSelectedImage(imgSrc);
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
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

          {/* Wrapper - scaleX slide dari kiri, polygon chamfer di panel tidak tertimpa */}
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
                    {t("saas_page.hero_label")}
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
                      id="lxStrokeSS"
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
                    stroke="url(#lxStrokeSS)"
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

      {/* 1. FLAVORY.ID */}
      <section
        id="flavory"
        className="py-28 bg-[#0a0f1d] border-b border-cyan-500/10"
      >
        <div className="container mx-auto px-6 max-w-6xl">
          <ProductHeader
            logo={flavoryLogo}
            logoAlt="Flavory Logo"
            label={t("saas_page.flavory_pos")}
            name="Flavory.id"
            desc={t("saas_page.flavory_desc")}
          />

          <div className="flex flex-col md:flex-row gap-10 md:gap-0 justify-between items-stretch">
            {/* FITUR */}
            <div className="flex-1 md:pr-12">
              <h3 className="text-2xl font-bold text-white mb-6 tracking-wide text-center md:text-left">
                {t("saas_page.flavory_features_title")}
              </h3>
              <ul className="space-y-4">
                {[
                  "flavory_f1",
                  "flavory_f2",
                  "flavory_f3",
                  "flavory_f4",
                  "flavory_f5",
                  "flavory_f6",
                  "flavory_f7",
                  "flavory_f8",
                  "flavory_f9",
                  "flavory_f10",
                ].map((k) => (
                  <li key={k} className="flex items-start gap-4">
                    <Marker />
                    <span className="text-slate-300 text-justify hyphens-auto">
                      {t(`saas_page.${k}`)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <GlowDivider />

            {/* PAKET */}
            <div className="flex-1 md:pl-12">
              <h3 className="text-2xl font-bold text-white mb-3 tracking-wide text-center md:text-left">
                {t("saas_page.flavory_pkg_title")}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 text-justify hyphens-auto">
                {t("saas_page.flavory_pkg_note")}
              </p>
              <ul className="mb-6">
                {[
                  ["flavory_pkg_trial", "flavory_pkg_trial_price"],
                  ["flavory_pkg_eksklusif", "flavory_pkg_eksklusif_price"],
                  ["flavory_pkg_super", "flavory_pkg_super_price"],
                ].map(([name, price]) => (
                  <li
                    key={name}
                    className="flex justify-between gap-4 py-3 border-b border-cyan-500/10 first:border-t"
                  >
                    <span className="text-slate-300">
                      {t(`saas_page.${name}`)}
                    </span>
                    <span className="text-cyan-400 font-bold">
                      {t(`saas_page.${price}`)}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-slate-400 text-sm leading-relaxed text-justify hyphens-auto">
                {t("saas_page.flavory_pkg_training")}
              </p>
            </div>
          </div>

          {/* FLAVORY AI */}
          <div className="h-[2px] w-full bg-cyan-400 shadow-[0_0_15px_#22d3ee,0_0_30px_#22d3ee] rounded-full my-16"></div>
          <div className="flex flex-col items-center text-center">
            <h3 className="text-2xl font-bold text-white mb-4 tracking-wide">
              {t("saas_page.flavoryai_title")}
            </h3>
            <p className="text-slate-300 max-w-2xl leading-relaxed text-justify hyphens-auto">
              {t("saas_page.flavoryai_desc")}
            </p>
          </div>

          {/* PREVIEW */}
          <div className="mt-20 flex flex-col items-center">
            <h3 className="text-2xl font-bold text-white mb-8 tracking-wide text-center">
              {t("saas_page.flavory_preview")}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-4xl">
              <PreviewShot
                src={flavory1}
                alt="Preview Flavory 1"
                onOpen={openModal}
              />
              <PreviewShot
                src={flavory2}
                alt="Preview Flavory 2"
                onOpen={openModal}
              />
            </div>
            <p className="text-slate-500 text-sm mt-4 mb-12">
              {t("saas_page.flavory_click")}
            </p>
            <ChamferLink href="https://flavory.id" icon="fas fa-globe">
              {t("saas_page.flavory_btn")}
            </ChamferLink>
          </div>
        </div>
      </section>

      {/* 2. KEY.FLAVORY.ID */}
      <section id="key-flavory" className="py-28 bg-[#070b14]">
        <div className="container mx-auto px-6 max-w-6xl">
          <ProductHeader
            logo={keyFlavoryLogo}
            logoAlt="Key.Flavory Logo"
            label={t("saas_page.key_hrms")}
            name="Key.Flavory.id"
            desc={t("saas_page.key_desc")}
          />

          <div className="flex flex-col md:flex-row gap-10 md:gap-0 justify-between items-stretch">
            {[
              ["key_c1", "key_c2", "key_c3", "key_c4"],
              ["key_c5", "key_c6", "key_c7"],
            ].map((group, gi) => (
              <Fragment key={gi}>
                {gi > 0 && <GlowDivider />}
                <ul
                  className={`flex-1 space-y-6 ${gi === 0 ? "md:pr-12" : "md:pl-12"}`}
                >
                  {group.map((k) => (
                    <li key={k} className="flex items-start gap-4">
                      <Marker />
                      <div>
                        <h3 className="text-white font-bold text-lg mb-1">
                          {t(`saas_page.${k}_title`)}
                        </h3>
                        <p className="text-slate-300 leading-relaxed text-justify hyphens-auto">
                          {t(`saas_page.${k}_desc`)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Fragment>
            ))}
          </div>

          {/* PREVIEW */}
          <div className="mt-20 flex flex-col items-center">
            <h3 className="text-2xl font-bold text-white mb-8 tracking-wide text-center">
              {t("saas_page.key_preview")}
            </h3>
            <div className="w-full max-w-4xl">
              <PreviewShot
                src={keyFlavoryPreview}
                alt="Preview Key.Flavory.id"
                onOpen={openModal}
              />
            </div>
            <p className="text-slate-500 text-sm mt-4 mb-12">
              {t("saas_page.key_click")}
            </p>
            <ChamferLink href="https://key.flavory.id" icon="fas fa-globe">
              {t("saas_page.key_btn")}
            </ChamferLink>
          </div>
        </div>
      </section>

      {isModalOpen && selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={closeModal}
        >
          <div className="relative w-full max-w-5xl flex justify-center items-center">
            <button
              className="absolute -top-12 right-0 text-white hover:text-cyan-400 text-4xl font-bold transition-colors z-10 focus:outline-none"
              onClick={closeModal}
              title="Close"
            >
              &times;
            </button>
            <div
              className="relative overflow-hidden border border-cyan-400/50 shadow-[0_0_30px_rgba(34,211,238,0.3)]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Full Preview"
                className="max-h-[85vh] w-auto max-w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {wipOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setWipOpen(false)}
        >
          <div
            className="relative w-full max-w-sm bg-slate-900 border border-cyan-500/40 shadow-[0_0_50px_rgba(6,182,212,0.2)] p-8 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setWipOpen(false)}
              className="absolute top-4 right-4 bg-slate-800 text-slate-400 w-8 h-8 flex items-center justify-center hover:bg-slate-700 hover:text-white transition-colors border border-slate-700"
            >
              <i className="fas fa-times text-xs"></i>
            </button>
            <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto mb-5">
              <i className="fas fa-tools text-cyan-400 text-2xl"></i>
            </div>
            <h3 className="text-xl font-extrabold text-white mb-3">
              {t("appgame_page.wip_title")}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              {t("appgame_page.wip_desc")}
            </p>
            <button
              onClick={() => setWipOpen(false)}
              style={{ clipPath: CHAMFER_SM }}
              className="inline-flex items-center gap-2 bg-cyan-400 hover:bg-white text-[#070b14] font-bold px-8 py-3 transition-colors duration-200 text-sm"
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
