import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import Navbar from "../layouts/Navbar";
import Footer from "../layouts/Footer";
import Wa from "../layouts/Wa";
import Robot1 from "../layouts/Robot1";
import Robot2 from "../layouts/Robot2";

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

function SectionHeader({ title, subtitle }) {
  return (
    <div className="flex flex-col items-center text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-extrabold mb-5 leading-tight">
        <span className="text-blue-400 [-webkit-text-stroke:0.8px_#94a3b8]">
          {title}
        </span>
      </h2>
      <div className="w-12 h-1 bg-cyan-400 rounded-full shadow-[0_0_10px_#22d3ee]"></div>
      {subtitle && (
        <p className="text-slate-400 max-w-2xl leading-relaxed text-justify hyphens-auto mt-6">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function TimelineList({ steps }) {
  const { t } = useTranslation();
  return (
    <ol className="relative space-y-5 pl-7">
      <span
        aria-hidden="true"
        className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-cyan-400/60 shadow-[0_0_10px_#22d3ee]"
      ></span>
      {steps.map((step, i) => (
        <li
          key={i}
          className="relative flex items-baseline justify-between gap-3"
        >
          <span
            aria-hidden="true"
            className="absolute -left-7 top-1.5 w-4 h-4 bg-[#070b14] border-2 border-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.8)]"
          ></span>
          <span className="text-slate-300">{t(step.stepKey)}</span>
          <span className="text-cyan-400 font-bold text-sm whitespace-nowrap text-right">
            {step.finalKey ? t(step.finalKey) : step.time}
          </span>
        </li>
      ))}
    </ol>
  );
}

function splitLabel(text) {
  const [label, ...rest] = text.split(":");
  return [label, rest.join(":").trim()];
}

export default function Development() {
  const { t } = useTranslation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const techStack = [
    { name: "HTML", icon: "devicon-html5-plain colored" },
    { name: "CSS", icon: "devicon-css3-plain colored" },
    { name: "JavaScript", icon: "devicon-javascript-plain colored" },
    { name: "TypeScript", icon: "devicon-typescript-plain colored" },
    { name: "PHP", icon: "devicon-php-plain colored" },
    { name: "MySQL", icon: "devicon-mysql-plain colored" },
    { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
    { name: "Go", icon: "devicon-go-original-wordmark colored" },
    { name: "Dart", icon: "devicon-dart-plain colored" },
    { name: "Python", icon: "devicon-python-plain colored" },
    { name: "Svelte", icon: "devicon-svelte-plain colored" },
    { name: "Laravel", icon: "devicon-laravel-plain colored" },
    { name: "Flask", icon: "devicon-flask-original text-slate-300" },
    { name: "Flutter", icon: "devicon-flutter-plain colored" },
    { name: "Next.js", icon: "devicon-nextjs-plain text-slate-300" },
    { name: "Node.js", icon: "devicon-nodejs-plain colored" },
    { name: "React.js", icon: "devicon-react-original colored" },
    { name: "Vue.js", icon: "devicon-vuejs-plain colored" },
    { name: "Redis", icon: "devicon-redis-plain colored" },
    { name: "Java", icon: "devicon-java-plain colored" },
    { name: "Spring Boot", icon: "devicon-spring-plain colored" },
    { name: "C++", icon: "devicon-cplusplus-plain colored" },
    { name: "Qt", icon: "devicon-qt-original colored" },
  ];

  const timelineSimple = [
    { stepKey: "dev_page.timeline_s1", time: "1 Hari" },
    { stepKey: "dev_page.timeline_s2", time: "1-2 Hari" },
    { stepKey: "dev_page.timeline_s3", time: "5-10 Hari" },
    { stepKey: "dev_page.timeline_s4", time: "1 Hari" },
    { stepKey: "dev_page.timeline_s5", time: "1 Hari" },
    { stepKey: "dev_page.timeline_s6", finalKey: "dev_page.timeline_final" },
  ];
  const timelineComplex = [
    { stepKey: "dev_page.timeline_s1", time: "1-2 Hari" },
    { stepKey: "dev_page.timeline_s2", time: "2-3 Hari" },
    { stepKey: "dev_page.timeline_s3", time: "14-21 Hari" },
    { stepKey: "dev_page.timeline_s4", time: "1-2 Hari" },
    { stepKey: "dev_page.timeline_s5", time: "1-2 Hari" },
    { stepKey: "dev_page.timeline_s6", finalKey: "dev_page.timeline_final" },
  ];
  const timelineSuper = [
    { stepKey: "dev_page.timeline_s1", time: "2-4 Hari" },
    { stepKey: "dev_page.timeline_s2", time: "3-4 Hari" },
    { stepKey: "dev_page.timeline_s3", time: "30-60 Hari" },
    { stepKey: "dev_page.timeline_s4", time: "4-5 Hari" },
    { stepKey: "dev_page.timeline_s5", time: "5-7 Hari" },
    { stepKey: "dev_page.timeline_s6", finalKey: "dev_page.timeline_final" },
  ];

  const timelines = [
    {
      titleKey: "dev_page.timeline_simple",
      noteKey: "dev_page.timeline_simple_note",
      steps: timelineSimple,
    },
    {
      titleKey: "dev_page.timeline_complex",
      noteKey: "dev_page.timeline_complex_note",
      steps: timelineComplex,
      popular: true,
    },
    {
      titleKey: "dev_page.timeline_supercomplex",
      noteKey: "dev_page.timeline_supercomplex_note",
      steps: timelineSuper,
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
                    {t("dev_page.hero_label")}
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
                      id="lxStrokeDV"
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
                    stroke="url(#lxStrokeDV)"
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

      {/* BIAYA & PEMBAYARAN */}
      <section
        id="biaya"
        className="py-28 bg-[#0a0f1d] border-b border-cyan-500/10"
      >
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col md:flex-row gap-10 md:gap-0 justify-between items-stretch">
            <div className="flex-1 md:pr-12">
              <h2 className="text-2xl font-bold text-white mb-4 tracking-wide text-center md:text-left">
                {t("dev_page.price_title")}
              </h2>
              <p className="text-slate-300 leading-relaxed text-justify hyphens-auto mb-6">
                {t("dev_page.price_desc")}
              </p>
              <ul>
                {[
                  ["dev_page.dp", "dev_page.dp_val"],
                  ["dev_page.pelunasan", "dev_page.pelunasan_val"],
                  ["dev_page.cicilan", "dev_page.cicilan_val"],
                ].map(([label, val]) => (
                  <li
                    key={label}
                    className="flex justify-between gap-4 py-3 border-b border-cyan-500/10 first:border-t"
                  >
                    <span className="text-slate-300">{t(label)}</span>
                    <span className="text-cyan-400 font-bold">{t(val)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <GlowDivider />

            <div className="flex-1 md:pl-12">
              <h2 className="text-2xl font-bold text-white mb-4 tracking-wide text-center md:text-left">
                {t("dev_page.handover_title")}
              </h2>
              <p className="text-slate-300 leading-relaxed text-justify hyphens-auto mb-6">
                {t("dev_page.handover_desc")}
              </p>
              <div className="border-l-2 border-cyan-400 pl-4">
                <p className="text-white font-bold mb-1">
                  {t("dev_page.handover_warning_title")}
                </p>
                <p className="text-slate-300 text-sm leading-relaxed text-justify hyphens-auto">
                  {t("dev_page.handover_warning")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section
        id="timeline"
        className="py-28 bg-[#070b14] border-b border-cyan-500/10"
      >
        <div className="container mx-auto px-6 max-w-6xl">
          <SectionHeader
            title={t("dev_page.timeline_title")}
            subtitle={t("dev_page.timeline_subtitle")}
          />

          <div className="flex flex-col md:flex-row gap-10 md:gap-0 justify-between items-stretch">
            {timelines.map((tl, i) => (
              <React.Fragment key={tl.titleKey}>
                {i > 0 && <GlowDivider />}
                <div
                  className={`flex-1 ${i > 0 ? "md:pl-8" : ""} ${i < timelines.length - 1 ? "md:pr-8" : ""}`}
                >
                  <div className="flex items-baseline justify-between gap-3 mb-2">
                    <h3 className="text-2xl font-bold text-white tracking-wide">
                      {t(tl.titleKey)}
                    </h3>
                    {tl.popular && (
                      <span className="text-cyan-400 text-sm font-bold">
                        {t("dev_page.timeline_popular")}
                      </span>
                    )}
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed mb-8">
                    {t(tl.noteKey)}
                  </p>
                  <TimelineList steps={tl.steps} />
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* DELIVERABLES & BONUS */}
      <section
        id="deliverables"
        className="py-28 bg-[#0a0f1d] border-b border-cyan-500/10"
      >
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col md:flex-row gap-10 md:gap-0 justify-between items-stretch">
            <div className="flex-1 md:pr-12">
              <h2 className="text-2xl font-bold text-white mb-6 tracking-wide text-center md:text-left">
                {t("dev_page.deliverable_title")}
              </h2>
              <ul className="space-y-5">
                {[
                  {
                    titleKey: "dev_page.d1_title",
                    descKey: "dev_page.d1_desc",
                  },
                  {
                    titleKey: "dev_page.d2_title",
                    descKey: "dev_page.d2_desc",
                  },
                  {
                    titleKey: "dev_page.d3_title",
                    descKey: "dev_page.d3_desc",
                  },
                  {
                    titleKey: "dev_page.d4_title",
                    descKey: "dev_page.d4_desc",
                  },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <Marker />
                    <div>
                      <p className="text-white font-bold mb-1">
                        {t(item.titleKey)}
                      </p>
                      <p className="text-slate-300 text-sm leading-relaxed text-justify hyphens-auto">
                        {t(item.descKey)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <GlowDivider />

            <div className="flex-1 md:pl-12">
              <h2 className="text-2xl font-bold text-white mb-4 tracking-wide text-center md:text-left">
                {t("dev_page.bonus_title")}
              </h2>
              <p className="text-slate-300 leading-relaxed text-justify hyphens-auto mb-8">
                {t("dev_page.bonus_desc")}
              </p>

              {/* Tier 1 */}
              <div className="border-t border-cyan-500/10 pt-6">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-4">
                  <h3 className="text-white font-bold text-lg">
                    {t("dev_page.bonus_tier1_title")}
                  </h3>
                  <span className="text-cyan-400 font-bold text-sm">
                    {t("dev_page.bonus_tier1_threshold")}
                  </span>
                </div>
                <ul className="space-y-3 text-slate-300">
                  {[
                    "dev_page.bonus_shirt",
                    "dev_page.bonus_card",
                    "dev_page.bonus_cert",
                  ].map((k) => (
                    <li key={k} className="flex items-start gap-4">
                      <Marker />
                      <span>{t(k)}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-l-2 border-cyan-400 pl-4 text-slate-300 text-sm leading-relaxed">
                  {t("dev_page.bonus_web_hosting")}
                </p>
              </div>

              {/* Tier 2 */}
              <div className="border-t border-cyan-500/10 pt-6 mt-8">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-4">
                  <h3 className="text-white font-bold text-lg">
                    {t("dev_page.bonus_tier2_title")}
                  </h3>
                  <span className="text-cyan-400 font-bold text-sm">
                    {t("dev_page.bonus_tier2_threshold")}
                  </span>
                </div>
                <div className="grid sm:grid-cols-[1fr_auto] items-center gap-6">
                  <ul className="space-y-3 text-slate-300">
                    {[
                      "dev_page.bonus_shirt",
                      "dev_page.bonus_card",
                      "dev_page.bonus_cert",
                      "dev_page.bonus_phone",
                    ].map((k) => (
                      <li key={k} className="flex items-start gap-4">
                        <Marker />
                        <span>{t(k)}</span>
                      </li>
                    ))}
                  </ul>
                  <img
                    src="/tecno.webp"
                    alt={t("dev_page.bonus_phone_image_alt")}
                    loading="lazy"
                    className="w-32 h-32 object-contain mx-auto drop-shadow-[0_8px_12px_rgba(0,0,0,0.45)]"
                  />
                </div>
                <p className="mt-5 border-l-2 border-cyan-400 pl-4 text-slate-300 text-sm leading-relaxed">
                  {t("dev_page.bonus_web_hosting")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GARANSI */}
      <section
        id="garansi"
        className="py-28 bg-[#070b14] border-b border-cyan-500/10"
      >
        <div className="container mx-auto px-6 max-w-6xl">
          <SectionHeader
            title={t("dev_page.warranty_title")}
            subtitle={t("dev_page.warranty_desc")}
          />
          <ul className="max-w-2xl mx-auto space-y-4">
            {["dev_page.warranty_1", "dev_page.warranty_2"].map((k) => {
              const [label, text] = splitLabel(t(k));
              return (
                <li key={k} className="flex items-start gap-4">
                  <Marker />
                  <span className="text-slate-300 text-justify hyphens-auto">
                    <strong className="text-white">{label}:</strong> {text}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* PASCA SERAH TERIMA */}
      <section
        id="pasca"
        className="py-28 bg-[#0a0f1d] border-b border-cyan-500/10"
      >
        <div className="container mx-auto px-6 max-w-6xl">
          <SectionHeader
            title={t("dev_page.handover_post_title")}
            subtitle={t("dev_page.handover_post_desc")}
          />
          <div className="flex flex-col md:flex-row gap-10 md:gap-0 justify-between items-stretch">
            <div className="flex-1 md:pr-12 flex items-start gap-4">
              <Marker />
              <p className="text-slate-300 leading-relaxed text-justify hyphens-auto">
                {t("dev_page.handover_post_note")}
              </p>
            </div>
            <GlowDivider />
            <div className="flex-1 md:pl-12 flex items-start gap-4">
              <Marker />
              <p className="text-slate-300 leading-relaxed text-justify hyphens-auto">
                {t("dev_page.handover_post_support")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section id="tech" className="py-28 bg-[#070b14]">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <SectionHeader title={t("dev_page.tech_title")} />
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 items-start">
            {techStack.map((tech, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center gap-2.5 group"
              >
                <div className="w-16 h-16 bg-slate-900/80 rounded-2xl flex items-center justify-center border border-slate-800 group-hover:border-cyan-400 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] group-hover:-translate-y-2 transition-all duration-300">
                  <i className={`${tech.icon} text-4xl`}></i>
                </div>
                <span className="text-slate-400 text-xs font-medium group-hover:text-cyan-300 transition-colors">
                  {tech.name}
                </span>
              </div>
            ))}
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
