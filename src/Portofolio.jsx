import React, { useState, useEffect, useRef, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { createPortal } from "react-dom";
import Navbar from "./layouts/Navbar";
import Footer from "./layouts/Footer";
import Wa from "./layouts/Wa";
import Robot1 from "./layouts/Robot1";
import Robot2 from "./layouts/Robot2";
import FlavoryFace from "./layouts/FlavoryFace";
import projectPos from "./assets/projects/project-pos.webp";
import projectHotel from "./assets/projects/project-hotel.webp";
import projectAnalytics from "./assets/projects/project-analytics.webp";
import projectSchool from "./assets/projects/project-school.webp";
import projectPesantren from "./assets/projects/project-pesantren.webp";
import projectInventory from "./assets/projects/project-inventory.webp";
import projectEcommerce from "./assets/projects/project-ecommerce.webp";
import projectTeam from "./assets/projects/project-team.webp";
import projectRental from "./assets/projects/project-rental.webp";
import projectBlog from "./assets/projects/project-blog.webp";
import projectChatbot from "./assets/projects/project-chatbot.webp";

const CHAMFER_SM = "polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)";
const CHAMFER_XS = "polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)";
const CHAMFER_LG = "polygon(24px 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%, 0 24px)";
const FRAME_GRADIENT = "linear-gradient(90deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) top/100% 2px no-repeat,linear-gradient(90deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) bottom/100% 2px no-repeat,linear-gradient(180deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) left/2px 100% no-repeat,linear-gradient(180deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) right/2px 100% no-repeat";
const SLIDE_MS = 700;

const completedProjects = [
  { image: projectPos, titleKey: 'klien.project_pos' },
  { image: projectHotel, titleKey: 'klien.project_hotel' },
  { image: projectAnalytics, titleKey: 'klien.project_analytics' },
  { image: projectSchool, titleKey: 'klien.project_school' },
  { image: projectPesantren, titleKey: 'klien.project_pesantren' },
  { image: projectInventory, titleKey: 'klien.project_inventory' },
  { image: projectEcommerce, titleKey: 'klien.project_ecommerce' },
  { image: projectTeam, titleKey: 'klien.project_team' },
  { image: projectRental, titleKey: 'klien.project_rental' },
  { image: projectBlog, titleKey: 'klien.project_blog' },
  { image: projectChatbot, titleKey: 'klien.project_chatbot' },
];

function SectionHeader({ label, title, subtitle }) {
  return (
    <div className="flex flex-col items-center text-center mb-16">
      {label && (
        <div className="inline-flex flex-col items-center mb-3">
          <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{label}</span>
          <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M 0 0 L 20 8 L 40 0" />
          </svg>
        </div>
      )}
      <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight">{title}</h2>
      <div className="w-12 h-1 bg-cyan-400 rounded-full shadow-[0_0_10px_#22d3ee]"></div>
      {subtitle && (
        <p className="text-slate-400 max-w-2xl leading-relaxed text-justify hyphens-auto mt-6">{subtitle}</p>
      )}
    </div>
  );
}

function ChamferLink({ href, icon, children }) {
  return (
    <div className="inline-block" style={{ filter: "drop-shadow(0 0 10px rgba(34,211,238,0.55))" }}>
      <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 bg-cyan-400 hover:bg-white text-[#070b14] font-bold px-10 py-4 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300" style={{ clipPath: CHAMFER_SM }}>
        <i className={`${icon} text-xl`}></i>
        {children}
      </a>
    </div>
  );
}

function ProductLogo({ src, name, mascot = false }) {
  const [failed, setFailed] = useState(false);

  if (mascot) {
    return (
      <div className="w-20 h-16 bg-slate-900 flex items-center justify-center flex-shrink-0" style={{ clipPath: CHAMFER_XS }}>
        <FlavoryFace size="64px" label={name} />
      </div>
    );
  }

  return (
    <div className="w-16 h-16 bg-slate-900 flex items-center justify-center flex-shrink-0" style={{ clipPath: CHAMFER_XS }}>
      {failed || !src ? (
        <span className="text-cyan-400 text-2xl font-black select-none" aria-hidden="true">{name.charAt(0)}</span>
      ) : (
        <img src={src} alt={`Logo ${name}`} className="w-full h-full object-contain p-2" onError={() => setFailed(true)} />
      )}
    </div>
  );
}

function StatusLabel({ status }) {
  const { t } = useTranslation();
  const active = status === "active";
  return (
    <span className={`inline-flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase ${active ? "text-cyan-400" : "text-slate-400"}`}>
      <span className={`w-2 h-2 rounded-full ${active ? "bg-cyan-400 shadow-[0_0_8px_#22d3ee]" : "bg-slate-500"}`}></span>
      {t(`portofolio.product_${active ? "active" : "dev"}`)}
    </span>
  );
}

function CountUp({ end, suffix = "", duration = 1800, className = "" }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      setValue(end);
      return undefined;
    }

    let raf = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(end * eased));
        if (progress < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [end, duration]);

  return (
    <span ref={ref} className={`relative inline-block tabular-nums ${className}`}>
      <span className="sr-only">{end}{suffix}</span>
      <span className="invisible" aria-hidden="true">{end}{suffix}</span>
      <span className="absolute inset-0 text-left" aria-hidden="true">{value}{suffix}</span>
    </span>
  );
}

function SliderArrow({ side, label, onClick, icon }) {
  return (
    <div className={`absolute top-1/2 -translate-y-1/2 z-10 ${side === "left" ? "left-3 md:left-6" : "right-3 md:right-6"}`} style={{ filter: "drop-shadow(0 0 8px rgba(34,211,238,0.45))" }}>
      <button type="button" aria-label={label} onClick={onClick} className="w-10 h-10 md:w-12 md:h-12 bg-slate-950/85 text-cyan-300 hover:bg-cyan-400 hover:text-[#070b14] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300" style={{ clipPath: CHAMFER_XS }}>
        <i className={`fas ${icon}`} aria-hidden="true"></i>
      </button>
    </div>
  );
}

function ProjectLightbox({ slide, total, title, labels, renderSlide, enterCls, leaveCls, step, onClose, onTouchStart, onTouchEnd }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused && previouslyFocused.focus) previouslyFocused.focus();
    };
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") { onClose(); return; }
      if (e.key === "ArrowRight") { step(1); return; }
      if (e.key === "ArrowLeft") { step(-1); return; }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll("button:not([disabled])");
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose, step]);

  return (
    <div ref={dialogRef} role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
      <div className="pj-backdrop absolute inset-0 bg-black/85 backdrop-blur-sm" onClick={onClose}></div>
      <div className="pj-modal relative z-10 w-full">
        <div className="mx-auto" style={{ width: "min(100%, calc(76vh * 16 / 9))" }}>
          <div className="flex items-center gap-4 mb-4">
            <h4 key={slide.current} aria-live="polite" className="pj-fade flex-1 min-w-0 text-lg md:text-2xl font-bold text-white tracking-wide border-l-2 border-cyan-400 pl-4">{title}</h4>
            <span className="text-cyan-400 text-sm font-bold tabular-nums drop-shadow-[0_0_8px_rgba(34,211,238,0.6)] flex-shrink-0">{String(slide.current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
            <div className="flex-shrink-0" style={{ filter: "drop-shadow(0 0 8px rgba(34,211,238,0.45))" }}>
              <button ref={closeRef} type="button" onClick={onClose} aria-label={labels.close} className="w-10 h-10 bg-slate-900 text-slate-300 hover:bg-cyan-400 hover:text-[#070b14] flex items-center justify-center transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300" style={{ clipPath: CHAMFER_XS }}>
                <i className="fas fa-times" aria-hidden="true"></i>
              </button>
            </div>
          </div>
          <div style={{ filter: "drop-shadow(0 0 20px rgba(29,78,216,0.55))" }}>
            <div className="relative">
              <div className="absolute inset-0 pointer-events-none z-20" style={{ clipPath: CHAMFER_LG, background: FRAME_GRADIENT }} aria-hidden="true"></div>
              <div className="relative aspect-video bg-slate-950 overflow-hidden" style={{ clipPath: CHAMFER_LG }} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
                {slide.prev !== null && renderSlide(slide.prev, leaveCls)}
                {renderSlide(slide.current, enterCls)}
                <SliderArrow side="left" label={labels.prev} icon="fa-chevron-left" onClick={() => step(-1)} />
                <SliderArrow side="right" label={labels.next} icon="fa-chevron-right" onClick={() => step(1)} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectSlider() {
  const { t, i18n } = useTranslation();
  const total = completedProjects.length;
  const isId = i18n.language?.startsWith("id");
  const labels = {
    prev: t("klien.previous_project"),
    next: t("klien.next_project"),
    zoom: t("klien.zoom_project", { defaultValue: isId ? "Perbesar gambar" : "Enlarge image" }),
    close: t("klien.close_preview", { defaultValue: isId ? "Tutup" : "Close" }),
  };

  const [slide, setSlide] = useState({ current: 0, prev: null, dir: 1, moved: false });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const pausedRef = useRef(false);
  const touchX = useRef(null);
  const swipedRef = useRef(false);

  const step = useCallback((dir) => setSlide((s) => s.prev !== null ? s : { current: (s.current + dir + total) % total, prev: s.current, dir, moved: true }), [total]);
  const jump = (i) => setSlide((s) => s.prev !== null || i === s.current ? s : { current: i, prev: s.current, dir: i > s.current ? 1 : -1, moved: true });
  const closeLightbox = useCallback(() => setLightboxOpen(false), []);

  useEffect(() => {
    if (slide.prev === null) return undefined;
    const timer = setTimeout(() => setSlide((s) => ({ ...s, prev: null })), SLIDE_MS + 50);
    return () => clearTimeout(timer);
  }, [slide.current, slide.prev]);

  useEffect(() => {
    [(slide.current + 1) % total, (slide.current - 1 + total) % total].forEach((i) => {
      const img = new Image();
      img.src = completedProjects[i].image;
    });
  }, [slide.current, total]);

  useEffect(() => {
    if (lightboxOpen) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = setInterval(() => {
      if (!pausedRef.current && !document.hidden) step(1);
    }, 4500);
    return () => clearInterval(timer);
  }, [lightboxOpen, step]);

  const handleTouchStart = (e) => { touchX.current = e.touches[0].clientX; swipedRef.current = false; };
  const handleTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 10) swipedRef.current = true;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  };
  const handleOpen = () => {
    if (swipedRef.current) { swipedRef.current = false; return; }
    setLightboxOpen(true);
  };

  const enterCls = slide.moved ? (slide.dir === 1 ? "pj-in-r" : "pj-in-l") : "";
  const leaveCls = slide.dir === 1 ? "pj-out-l" : "pj-out-r";
  const active = completedProjects[slide.current];

  const renderSlide = (index, cls) => (
    <div key={index} className={`absolute inset-0 ${cls}`}>
      <img src={completedProjects[index].image} alt={t(completedProjects[index].titleKey)} className="w-full h-full object-contain select-none" draggable={false} />
    </div>
  );

  return (
    <div className="mx-auto max-w-5xl" role="region" aria-roledescription="carousel" aria-label={t("klien.projects_title")} onMouseEnter={() => { pausedRef.current = true; }} onMouseLeave={() => { pausedRef.current = false; }} onFocus={() => { pausedRef.current = true; }} onBlur={() => { pausedRef.current = false; }}>
      <style>{`
        @keyframes pjInR  { from{transform:translateX(100%)}  to{transform:translateX(0)} }
        @keyframes pjInL  { from{transform:translateX(-100%)} to{transform:translateX(0)} }
        @keyframes pjOutL { from{transform:translateX(0)} to{transform:translateX(-100%)} }
        @keyframes pjOutR { from{transform:translateX(0)} to{transform:translateX(100%)} }
        @keyframes pjFade { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pjBackdropIn { from{opacity:0} to{opacity:1} }
        @keyframes pjModalIn { from{opacity:0;transform:scale(.96)} to{opacity:1;transform:scale(1)} }
        .pj-in-r  { animation: pjInR  ${SLIDE_MS}ms cubic-bezier(.65,0,.35,1) both }
        .pj-in-l  { animation: pjInL  ${SLIDE_MS}ms cubic-bezier(.65,0,.35,1) both }
        .pj-out-l { animation: pjOutL ${SLIDE_MS}ms cubic-bezier(.65,0,.35,1) both }
        .pj-out-r { animation: pjOutR ${SLIDE_MS}ms cubic-bezier(.65,0,.35,1) both }
        .pj-fade  { animation: pjFade .5s ease both }
        .pj-backdrop { animation: pjBackdropIn .3s ease both }
        .pj-modal { animation: pjModalIn .35s cubic-bezier(.22,.61,.36,1) both }
        @media (prefers-reduced-motion: reduce) {
          .pj-in-r,.pj-in-l,.pj-fade,.pj-backdrop,.pj-modal { animation: none !important }
          .pj-out-l,.pj-out-r { display: none }
        }
      `}</style>

      <div style={{ filter: "drop-shadow(0 0 16px rgba(29,78,216,0.45))" }}>
        <div className="relative">
          <div className="absolute inset-0 pointer-events-none z-20" style={{ clipPath: CHAMFER_LG, background: FRAME_GRADIENT }} aria-hidden="true"></div>
          <div className="relative aspect-video bg-slate-950 overflow-hidden" style={{ clipPath: CHAMFER_LG }} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
            {slide.prev !== null && renderSlide(slide.prev, leaveCls)}
            {renderSlide(slide.current, enterCls)}
            <button type="button" onClick={handleOpen} aria-label={`${labels.zoom}: ${t(active.titleKey)}`} aria-haspopup="dialog" className="absolute inset-0 z-[5] cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-cyan-300"></button>
            <div className="absolute top-4 right-4 z-10 w-9 h-9 bg-slate-950/85 text-cyan-300 flex items-center justify-center pointer-events-none" style={{ clipPath: CHAMFER_XS }} aria-hidden="true">
              <i className="fas fa-expand text-sm"></i>
            </div>
            <SliderArrow side="left" label={labels.prev} icon="fa-chevron-left" onClick={() => step(-1)} />
            <SliderArrow side="right" label={labels.next} icon="fa-chevron-right" onClick={() => step(1)} />
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-8">
        <h4 key={slide.current} aria-live="polite" className="pj-fade text-xl md:text-2xl font-bold text-white tracking-wide border-l-2 border-cyan-400 pl-4">{t(active.titleKey)}</h4>
        <span className="text-cyan-400 text-sm font-bold tabular-nums drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]">{String(slide.current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mt-6">
        {completedProjects.map((project, i) => (
          <button key={project.titleKey} type="button" onClick={() => jump(i)} aria-label={t(project.titleKey)} aria-current={i === slide.current} className="group py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">
            <span className={`block h-[3px] transition-all duration-300 ${i === slide.current ? "w-10 bg-cyan-400 shadow-[0_0_10px_#22d3ee]" : "w-5 bg-slate-700 group-hover:bg-cyan-500/60"}`}></span>
          </button>
        ))}
      </div>

      {lightboxOpen && createPortal(<ProjectLightbox slide={slide} total={total} title={t(active.titleKey)} labels={labels} renderSlide={renderSlide} enterCls={enterCls} leaveCls={leaveCls} step={step} onClose={closeLightbox} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} />, document.body)}
    </div>
  );
}

export default function Portofolio() {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const products = [
    { id: "flavory", name: "Flavory.id", category: "saas", logo: "/src/assets/logos/flavory-logo.png", descKey: "portofolio.flavory_desc", year: "2024", status: "active", link: "https://flavory.id" },
    { id: "keyflavory", name: "Key.Flavory.id", category: "saas", logo: "/src/assets/logos/keyflavory-logo.png", descKey: "portofolio.keyflavory_desc", year: "2024", status: "active", link: "https://key.flavory.id" },
    { id: "minelove", name: "MineLove", category: "app", logo: "/src/assets/logos/minelove-logo.png", descKey: "portofolio.minelove_desc", year: "2024", status: "active", link: "/apk/minelove-app.apk" },
    { id: "penote", name: "PeNote", category: "app", logo: "/src/assets/logos/penote-logo.png", descKey: "portofolio.penote_desc", year: "2024", status: "development", link: null },
    { id: "jexel", name: "JeXel", category: "game", logo: "/src/assets/logos/jexel-logo.jpg", descKey: "portofolio.jexel_desc", year: "2024", status: "development", link: null },
    { id: "flavoryai", name: "FlavoryAI", category: "ai", mascot: true, descKey: "portofolio.mineai_desc", year: "2025", status: "development", link: null },
  ];

  const clients = [
    { name: "PineCoffe", industryKey: "portofolio.client_1_industry", projectKey: "portofolio.client_1_project", testimonialKey: "portofolio.client_1_testimonial", year: "2024", image: "/src/assets/reviews/flavory1.png" },
    { name: "HomePlate", industryKey: "portofolio.client_2_industry", projectKey: "portofolio.client_2_project", testimonialKey: "portofolio.client_2_testimonial", year: "2024", image: "/src/assets/reviews/flavory2.png" },
    { name: "PT BRYCLO MEGA JAYA", industry: "E-commerce", project: "Web & App Development - E-commerce Platform", year: null, image: null },
  ];

  const categories = [
    { id: "all", nameKey: "portofolio.filter_all" },
    { id: "saas", nameKey: "portofolio.filter_saas" },
    { id: "app", nameKey: "portofolio.filter_apps" },
    { id: "game", nameKey: "portofolio.filter_games" },
    { id: "ai", nameKey: "portofolio.filter_ai" },
  ];

  const filteredProducts = selectedCategory === "all" ? products : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="font-sans bg-[#070b14] text-slate-100 min-h-screen selection:bg-cyan-500 selection:text-black">
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden border-b border-cyan-500/10">
        <div className="absolute inset-0 z-0 bg-cover bg-center" style={{ backgroundImage: "url('/hero.gif')" }}>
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
            <div className="absolute inset-0 pointer-events-none z-20" style={{ clipPath: "polygon(40px 0,100% 0,100% calc(100% - 40px),calc(100% - 40px) 100%,0 100%,0 40px)", background: "linear-gradient(90deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) top/100% 2px no-repeat,linear-gradient(90deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) bottom/100% 2px no-repeat,linear-gradient(180deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) left/2px 100% no-repeat,linear-gradient(180deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) right/2px 100% no-repeat", boxShadow: "0 0 16px rgba(29,78,216,0.5), 0 0 30px rgba(29,78,216,0.2)" }} />
            <div className="relative bg-slate-900/75 backdrop-blur-md p-8 md:p-14 text-center overflow-hidden" style={{ clipPath: "polygon(40px 0,100% 0,100% calc(100% - 40px),calc(100% - 40px) 100%,0 100%,0 40px)" }}>
              <div className="lx-line-t absolute top-0 left-10 w-20 h-[2px] bg-gradient-to-r from-blue-500 to-slate-300/80" style={{ boxShadow: "0 0 8px rgba(59,130,246,0.7)" }}></div>
              <div className="lx-line-b absolute bottom-0 right-10 w-20 h-[2px] bg-gradient-to-l from-blue-500 to-slate-300/80" style={{ boxShadow: "0 0 8px rgba(148,163,184,0.6)" }}></div>
              <div className="lx-content">
                <div className="inline-flex flex-col items-center mb-3">
                  <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{t("portofolio.hero_label")}</span>
                  <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2"><path d="M 0 0 L 20 8 L 40 0" /></svg>
                </div>
                <svg className="lx-text w-[92%] max-w-xl sm:max-w-2xl md:max-w-4xl mx-auto block" viewBox="0 0 880 155" preserveAspectRatio="xMidYMid meet" role="img" aria-label="LIBIX" style={{ filter: "drop-shadow(0 0 6px rgba(59,130,246,0.55)) drop-shadow(0 0 12px rgba(29,78,216,0.3))" }}>
                  <defs><linearGradient id="lxStrokePF" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#1d4ed8"><animate attributeName="stop-color" values="#1d4ed8;#e2e8f0;#1d4ed8" dur="5s" repeatCount="indefinite" /></stop><stop offset="40%" stopColor="#94a3b8"><animate attributeName="stop-color" values="#94a3b8;#2563eb;#94a3b8" dur="5s" repeatCount="indefinite" /></stop><stop offset="70%" stopColor="#e2e8f0"><animate attributeName="stop-color" values="#e2e8f0;#1d4ed8;#e2e8f0" dur="5s" repeatCount="indefinite" /></stop><stop offset="100%" stopColor="#1d4ed8"><animate attributeName="stop-color" values="#1d4ed8;#e2e8f0;#1d4ed8" dur="5s" repeatCount="indefinite" /></stop></linearGradient></defs>
                  <text x="50%" y="52%" textAnchor="middle" dominantBaseline="central" fontFamily="'Rajdhani','Orbitron',sans-serif" fontWeight="700" fontSize="118" letterSpacing="16" fill="#ffffff" stroke="url(#lxStrokePF)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" style={{ paintOrder: "stroke" }}>LIBIX</text>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full z-20">
          <div className="h-[2px] w-full bg-cyan-400 shadow-[0_0_15px_#06b6d4,0_0_30px_#06b6d4]"></div>
        </div>
      </section>

      {/* PRODUK & PROYEK */}
      <section className="py-28 bg-[#0a0f1d] border-b border-cyan-500/10">
        <div className="container mx-auto px-6 max-w-6xl">
          <SectionHeader title={<>{t("portofolio.hero_title_pre")}<span className="text-blue-400 [-webkit-text-stroke:0.8px_#94a3b8]">{t("portofolio.hero_title_highlight")}</span></>} subtitle={t("portofolio.hero_desc")} />

          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 mb-16" role="tablist">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button key={cat.id} type="button" role="tab" aria-selected={active} onClick={() => setSelectedCategory(cat.id)} className={`pb-2 text-sm md:text-base font-bold tracking-wide border-b-2 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 ${active ? "text-cyan-400 border-cyan-400 shadow-[0_6px_10px_-6px_#22d3ee]" : "text-slate-400 border-transparent hover:text-white"}`}>
                  {t(cat.nameKey)}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
            {filteredProducts.map((product) => (
              <article key={product.id} className="group border-l-2 border-cyan-400 pl-6 flex flex-col">
                <div className="flex items-center gap-4 mb-5">
                  <ProductLogo src={product.logo} name={product.name} mascot={product.mascot} />
                  <div className="min-w-0">
                    <h3 className="text-2xl font-bold text-white tracking-wide group-hover:text-cyan-400 transition-colors duration-200 break-words">{product.name}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <StatusLabel status={product.status} />
                      <span className="text-xs text-slate-500 font-semibold tabular-nums">{product.year}</span>
                    </div>
                  </div>
                </div>
                <p className="text-slate-300 leading-relaxed text-justify hyphens-auto mb-5">{t(product.descKey)}</p>
                {product.link && (
                  <a href={product.link} target={product.link.startsWith("http") ? "_blank" : "_self"} rel={product.link.startsWith("http") ? "noopener noreferrer" : undefined} className="group/link mt-auto w-fit inline-flex items-center gap-3 text-cyan-400 text-sm font-bold hover:text-white transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
                    {t(product.link.endsWith(".apk") ? "portofolio.product_download" : "portofolio.product_visit")}
                    <i className="fas fa-arrow-right text-xs group-hover/link:translate-x-1 transition-transform duration-200"></i>
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DIPERCAYA OLEH 50+ KLIEN (dari App.jsx) */}
      <section className="py-28 bg-[#070b14] border-b border-cyan-500/10">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="inline-flex flex-col items-center mb-3">
              <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{t("klien.label")}</span>
              <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2"><path d="M 0 0 L 20 8 L 40 0" /></svg>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
              {t("klien.title_pre")} <CountUp end={50} suffix="+" className="text-cyan-400 drop-shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
              <span className="text-blue-400 [-webkit-text-stroke:0.8px_#94a3b8]">{t("klien.title_post")}</span>
            </h2>
            <div className="w-12 h-1 bg-cyan-400 rounded-full mb-6 shadow-[0_0_10px_#22d3ee]"></div>
            <p className="text-slate-400 max-w-2xl leading-relaxed text-justify hyphens-auto">{t("klien.subtitle")}</p>
          </div>

          <ul className="flex flex-wrap justify-center gap-x-10 gap-y-4 mb-24 text-slate-300">
            {["companies", "individuals", "smes", "organizations"].map((category) => (
              <li key={category} className="flex items-center gap-3">
                <span className="text-cyan-400 font-bold drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] whitespace-nowrap">&lt;-&gt;</span>
                <span className="font-semibold">{t(`klien.category_${category}`)}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col items-center text-center mb-10">
            <h3 className="text-2xl font-bold text-white mb-3 tracking-wide">{t("klien.projects_title")}</h3>
            <p className="text-slate-400 max-w-2xl leading-relaxed">{t("klien.projects_subtitle")}</p>
          </div>

          <ProjectSlider />
        </div>
      </section>

      {/* KLIEN & TESTIMONI */}
      <section className="py-28 bg-[#0a0f1d] border-b border-cyan-500/10">
        <div className="container mx-auto px-6 max-w-6xl">
          <SectionHeader label={t("portofolio.client_label")} title={<>{t("portofolio.client_title_pre")}<span className="text-blue-400 [-webkit-text-stroke:0.8px_#94a3b8]">{t("portofolio.client_title_highlight")}</span></>} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16">
            {clients.map((client) => {
              const industry = client.industryKey ? t(client.industryKey) : client.industry;
              const project = client.projectKey ? t(client.projectKey) : client.project;
              const testimonial = client.testimonialKey ? t(client.testimonialKey) : client.testimonial;
              return (
                <article key={client.name} className="group border-l-2 border-cyan-400 pl-6">
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div>
                      <h3 className="text-2xl font-bold text-white tracking-wide">{client.name}</h3>
                      <p className="text-sm text-slate-400 mt-1">{industry}{client.year ? ` • ${client.year}` : ""}</p>
                    </div>
                    <div className="flex gap-1 text-cyan-400 drop-shadow-[0_0_6px_rgba(34,211,238,0.7)] flex-shrink-0 mt-1" aria-label="5 / 5">
                      {[...Array(5)].map((_, idx) => (
                        <i key={idx} className="fas fa-star text-xs" aria-hidden="true"></i>
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 mb-1">{t("portofolio.client_project")}</p>
                  <p className="text-cyan-400 font-bold mb-5">{project}</p>

                  {testimonial && (
                    <p className="text-slate-300 leading-relaxed italic text-justify hyphens-auto">"{testimonial}"</p>
                  )}

                  {client.image && (
                    <div className="mt-6" style={{ filter: "drop-shadow(0 0 8px rgba(29,78,216,0.4))" }}>
                      <div className="bg-slate-900" style={{ clipPath: CHAMFER_SM }}>
                        <img src={client.image} alt={`Review ${client.name}`} className="w-full h-32 object-cover object-top opacity-70 group-hover:opacity-100 transition-opacity duration-300" onError={(e) => { e.currentTarget.parentElement.parentElement.style.display = "none"; }} />
                      </div>
                    </div>
                  )}
                </article>
              );
            })}

            <article className="border-l-2 border-cyan-400/40 pl-6 flex flex-col justify-center">
              <i className="fas fa-ellipsis-h text-2xl text-cyan-400 mb-4 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]" aria-hidden="true"></i>
              <h3 className="text-2xl font-bold text-white tracking-wide mb-2">{t("portofolio.client_other_title")}</h3>
              <p className="text-slate-400 leading-relaxed text-justify hyphens-auto">{t("portofolio.client_other_desc")}</p>
            </article>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 bg-[#070b14]">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-5 leading-tight text-white">
              {t("portofolio.cta_title_pre")}<span className="text-blue-400 [-webkit-text-stroke:0.8px_#94a3b8]">{t("portofolio.cta_title_highlight")}</span>
            </h2>
            <div className="w-12 h-1 bg-cyan-400 rounded-full mb-6 shadow-[0_0_10px_#22d3ee]"></div>
            <p className="text-slate-400 max-w-2xl leading-relaxed text-justify hyphens-auto mb-10">{t("portofolio.cta_desc")}</p>
            <ChamferLink href="https://wa.me/6285797574754?text=Halo%20LIBIX!%20Saya%20tertarik%20untuk%20diskusi%20proyek." icon="fab fa-whatsapp">{t("portofolio.cta_btn")}</ChamferLink>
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