import { Fragment } from "react";
import { useTranslation } from "react-i18next";
import Navbar from "./layouts/Navbar";
import Footer from "./layouts/Footer";
import Wa from "./layouts/Wa";
import Robot1 from "./layouts/Robot1";
import Robot2 from "./layouts/Robot2";

import flavoryLogo from "./assets/logos/flavory-logo.png";
import keyFlavoryLogo from "./assets/logos/keyflavory-logo.png";
import mineLoveLogo from "./assets/logos/minelove-logo.png";
import peNoteLogo from "./assets/logos/penote-logo.png";
import jexelLogo from "./assets/logos/jexel-logo.jpg";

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

function Division({ div }) {
  const { t } = useTranslation();
  return (
    <>
      <h3 className="text-2xl font-bold text-white mb-4 tracking-wide text-center md:text-left">
        {t(div.titleKey)}
      </h3>

      {div.descKey && (
        <p className="text-slate-300 leading-relaxed mb-4 text-justify hyphens-auto">
          {t(div.descKey)}
        </p>
      )}
      {div.desc2Key && (
        <p className="text-slate-300 leading-relaxed mb-4 text-justify hyphens-auto">
          {t(div.desc2Key)}
        </p>
      )}

      {div.items && (
        <ul className="mt-6">
          {div.items.map((item) => (
            <li
              key={item.name}
              className="py-5 border-b border-cyan-500/10 first:border-t"
            >
              <div className="flex items-center gap-3 mb-2">
                {item.logo && (
                  <img
                    src={item.logo}
                    alt={item.name}
                    className="w-8 h-8 object-contain"
                  />
                )}
                <span className="font-bold text-lg text-white tracking-wide">
                  {item.name}
                </span>
              </div>
              <p className="text-slate-300 leading-relaxed text-justify hyphens-auto">
                {t(item.descKey)}
              </p>
            </li>
          ))}
        </ul>
      )}

      {div.techStack && (
        <ul className="mt-6 space-y-4">
          {div.techStack.map((tech) => (
            <li key={tech.catKey} className="flex items-start gap-4">
              <Marker />
              <span className="text-slate-300">
                <strong className="text-white">{t(tech.catKey)}:</strong>{" "}
                {tech.tools}
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function About() {
  const { t } = useTranslation();

  const divisions = [
    {
      titleKey: "about_page.div1_title",
      items: [
        {
          name: "Flavory.id",
          logo: flavoryLogo,
          descKey: "about_page.div1_flavory_desc",
        },
        {
          name: "Key.Flavory.id",
          logo: keyFlavoryLogo,
          descKey: "about_page.div1_keyflavory_desc",
        },
      ],
    },
    {
      titleKey: "about_page.div2_title",
      descKey: "about_page.div2_desc",
      techStack: [
        {
          catKey: "about_page.div2_frontend",
          tools: "React.js, Vue.js, Next.js, HTML, CSS, Vanilla JS, TypeScript",
        },
        {
          catKey: "about_page.div2_backend",
          tools: "Node.js, Laravel, Python, Go, PHP",
        },
        {
          catKey: "about_page.div2_fullstack",
          tools: "Laravel, Next.js, Flask",
        },
        {
          catKey: "about_page.div2_database",
          tools: "MySQL (PhpMyAdmin), PostgreSQL (DBeaver)",
        },
      ],
    },
    {
      titleKey: "about_page.div3_title",
      descKey: "about_page.div3_desc",
      desc2Key: "about_page.div3_desc2",
    },
    {
      titleKey: "about_page.div4_title",
      items: [
        {
          name: "MineLove",
          logo: mineLoveLogo,
          descKey: "about_page.div4_minelove_desc",
          link: "minelove.libix.tech",
        },
        {
          name: "PeNote",
          logo: peNoteLogo,
          descKey: "about_page.div4_penote_desc",
          link: "penote.libix.tech",
        },
        {
          name: "Game JeXel",
          logo: jexelLogo,
          descKey: "about_page.div4_jexel_desc",
          link: "jexel.libix.tech",
        },
      ],
    },
    {
      titleKey: "about_page.div5_title",
      items: [
        {
          name: "FlavoryAI",
          logo: flavoryLogo,
          descKey: "about_page.div5_flavoryai_desc",
        },
      ],
    },
  ];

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
                    {t("about_page.hero_label")}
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
                      id="lxStrokeA"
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
                    stroke="url(#lxStrokeA)"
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

      {/* PROFIL */}
      <section
        id="profil"
        className="py-28 bg-[#0a0f1d] border-b border-cyan-500/10"
      >
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="inline-flex flex-col items-center mb-3">
              <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">
                {t("about_page.founded_label")}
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
                {t("about_page.founded_date")}
              </span>
            </h2>
            <div className="w-12 h-1 bg-cyan-400 rounded-full mb-6 shadow-[0_0_10px_#22d3ee]"></div>
            <p className="text-slate-400 max-w-2xl leading-relaxed">
              {t("about_page.b2b")}
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-10 md:gap-0 justify-between items-stretch">
            <div className="flex-1 md:pr-12 space-y-6">
              <p className="text-slate-300 leading-relaxed text-justify hyphens-auto">
                <strong className="text-white">LIBIX</strong>{" "}
                {t("about_page.p1")}
              </p>
              <p className="text-slate-300 leading-relaxed text-justify hyphens-auto">
                {t("about_page.p2")}
              </p>
            </div>

            <GlowDivider />

            <div className="flex-1 md:pl-12 space-y-6">
              <p className="text-slate-300 leading-relaxed text-justify hyphens-auto">
                {t("about_page.p3")}
              </p>
              <p className="text-slate-300 leading-relaxed text-justify hyphens-auto">
                {t("about_page.p4")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DIVISI */}
      <section
        id="divisi"
        className="py-28 bg-[#070b14] border-b border-cyan-500/10"
      >
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="inline-flex flex-col items-center mb-3">
              <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">
                {t("about_page.ecosystem_label")}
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
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
              {t("about_page.ecosystem_title_pre")}{" "}
              <span className="text-blue-400 [-webkit-text-stroke:0.8px_#94a3b8]">
                {t("about_page.ecosystem_title_highlight")}
              </span>
            </h2>
            <div className="w-12 h-1 bg-cyan-400 rounded-full shadow-[0_0_10px_#22d3ee]"></div>
          </div>

          {[[0, 1], [2, 3], [4]].map((row, ri) => (
            <div
              key={ri}
              className={`flex flex-col md:flex-row gap-10 md:gap-0 items-stretch ${ri > 0 ? "border-t border-cyan-500/10 pt-14 mt-14" : ""}`}
            >
              {row.length === 1 ? (
                <div className="flex-1 max-w-3xl mx-auto w-full">
                  <Division div={divisions[row[0]]} />
                </div>
              ) : (
                row.map((di, ci) => (
                  <Fragment key={di}>
                    {ci > 0 && <GlowDivider />}
                    <div
                      className={`flex-1 ${ci === 0 ? "md:pr-12" : "md:pl-12"}`}
                    >
                      <Division div={divisions[di]} />
                    </div>
                  </Fragment>
                ))
              )}
            </div>
          ))}
        </div>
      </section>

      {/* PENUTUP */}
      <section id="penutup" className="py-28 bg-[#0a0f1d]">
        <div className="container mx-auto px-6 max-w-4xl flex flex-col items-center text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
            {t("about_page.price_title")}{" "}
            <span className="text-blue-400 [-webkit-text-stroke:0.8px_#94a3b8]">
              {t("about_page.price_highlight")}
            </span>
          </h2>
          <div className="w-12 h-1 bg-cyan-400 rounded-full mb-6 shadow-[0_0_10px_#22d3ee]"></div>
          <p className="text-slate-300 text-lg leading-relaxed mb-10 max-w-2xl">
            {t("about_page.price_desc")}
          </p>
          <div
            style={{ filter: "drop-shadow(0 0 10px rgba(34,211,238,0.55))" }}
          >
            <a
              href="https://wa.me/6286797574754"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-cyan-400 hover:bg-white text-[#070b14] font-bold px-10 py-4 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
              style={{ clipPath: CHAMFER_SM }}
            >
              <i className="fab fa-whatsapp text-xl"></i>
              {t("about_page.price_btn")}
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
