import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route, useLocation, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import i18n from './i18n/index.js';
import Loading from './layouts/Loading';
import RobotError, { ErrorBoundary } from './layouts/Robot-Error';
import Navbar from './layouts/Navbar';
import Footer from './layouts/Footer';
import Wa from './layouts/Wa';
import Robot1 from './layouts/Robot1';
import Robot2 from './layouts/Robot2';
import About from './About';
import Faq from './Faq';
import PrivacyPolicy from './Privacy-Policy';
import TermsConditions from './Terms-Conditons';
import Saas from './Product/Saas';
import Development from './Product/Development';
import Maintenance from './Product/Maintenance';
import AppAndGame from './Product/App-and-Game';
import Ai from './Product/Ai';
import BlogSection from './BlogSection';
import PartnershipPortofolio from './Partnership-Portofolio';
import { getLocalizedPath, getLocalizedPathForPath, LEGACY_PATHS, PAGE_PATHS } from './routing';

// --- DATA STATIS ---
const clients = Array(10).fill('Client Company');

const techStack = [
  { name: 'HTML', icon: 'devicon-html5-plain colored' },
  { name: 'CSS', icon: 'devicon-css3-plain colored' },
  { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
  { name: 'TypeScript', icon: 'devicon-typescript-plain colored' },
  { name: 'Node.JS', icon: 'devicon-nodejs-plain colored' },
  { name: 'Go', icon: 'devicon-go-original-wordmark colored' },
  { name: 'PHP', icon: 'devicon-php-plain colored' },
  { name: 'MySQL', icon: 'devicon-mysql-plain colored' },
  { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored' },
  { name: 'Python', icon: 'devicon-python-plain colored' },
  { name: 'Dart', icon: 'devicon-dart-plain colored' },
  { name: 'Laravel', icon: 'devicon-laravel-original colored' },
  { name: 'Next.JS', icon: 'devicon-nextjs-plain text-slate-300' },
  { name: 'React.JS', icon: 'devicon-react-original colored' },
  { name: 'Vue.JS', icon: 'devicon-vuejs-plain colored' },
  { name: 'Flask', icon: 'devicon-flask-original text-slate-300' },
  { name: 'Svelte', icon: 'devicon-svelte-plain colored' },
  { name: 'Redis', icon: 'devicon-redis-plain colored' },
  { name: 'Flutter', icon: 'devicon-flutter-plain colored' },
  { name: 'Java', icon: 'devicon-java-plain colored' },
  { name: 'Spring Boot', icon: 'devicon-spring-plain colored' },
  { name: 'C++', icon: 'devicon-cplusplus-plain colored' },
  { name: 'Qt', icon: 'devicon-qt-original colored' },
];

const PAGE_COMPONENTS = {
  about: About,
  faq: Faq,
  privacy: PrivacyPolicy,
  terms: TermsConditions,
  saas: Saas,
  development: Development,
  maintenance: Maintenance,
  apps: AppAndGame,
  ai: Ai,
  partnership: PartnershipPortofolio,
};

// --- SUB-KOMPONEN ---
function Counter({ target = 15, duration = 1500 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const stepTime = Math.floor(duration / target);
          const timer = setInterval(() => {
            start += 1;
            setCount(start);
            if (start >= target) clearInterval(timer);
          }, stepTime);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration, hasAnimated]);

  return <span ref={ref}>{count}</span>;
}

function WebinarPopup() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (sessionStorage.getItem('libix_webinar_popup_seen')) return undefined;

    const timer = setTimeout(() => {
      if (sessionStorage.getItem('libix_webinar_popup_seen')) return;
      sessionStorage.setItem('libix_webinar_popup_seen', 'true');
      setIsOpen(true);
    }, 350);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="webinar-popup-overlay fixed inset-0 z-[10000] flex items-center justify-center overflow-y-auto bg-slate-950/85 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setIsOpen(false);
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="webinar-popup-title"
        tabIndex="-1"
        className="webinar-popup-panel relative my-auto grid w-full max-w-4xl overflow-hidden rounded-2xl border border-cyan-400/40 bg-[#080f20] shadow-[0_0_40px_rgba(6,182,212,0.2)] md:grid-cols-2"
      >
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label={t('webinar_popup.close')}
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-slate-950/80 text-xl text-white transition-colors hover:border-cyan-300 hover:text-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
        >
          <span aria-hidden="true">&times;</span>
        </button>

        <div className="flex items-center justify-center bg-slate-950/60 p-3 sm:p-5">
          <img
            src="/flyer.webp"
            alt={t('webinar_popup.flyer_alt')}
            className="max-h-[42vh] w-full rounded-xl object-contain md:max-h-[78vh]"
          />
        </div>

        <div className="flex flex-col items-center justify-center px-6 py-8 text-center sm:px-10 md:py-12">
          <span className="mb-4 rounded-full border border-fuchsia-400/40 bg-fuchsia-500/10 px-4 py-1.5 text-xs font-extrabold tracking-[0.25em] text-fuchsia-200">
            {t('webinar_popup.free')}
          </span>
          <h2
            id="webinar-popup-title"
            className="mb-8 max-w-md text-2xl font-black leading-tight text-white sm:text-3xl"
          >
            {t('webinar_popup.title')}
          </h2>
          <a
            href="https://bit.ly/Webinar-LIBIX-V1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-7 py-3 text-sm font-extrabold tracking-wide text-slate-950 shadow-[0_0_24px_rgba(6,182,212,0.3)] transition duration-200 hover:-translate-y-0.5 hover:from-cyan-300 hover:to-blue-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
          >
            {t('webinar_popup.register')}
            <i className="fas fa-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

// --- KOMPONEN UTAMA ---
export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const { i18n: activeI18n } = useTranslation();

  // --- Loading state ---
  // appReady: false hanya saat pertama kali visit (geo-detection, hanya 1x selamanya)
  const [appReady, setAppReady] = useState(() => !!sessionStorage.getItem('libix_geo_done'));

  // pageLoading: HANYA aktif saat berpindah antar route (bukan saat mount pertama / reload)
  const [pageLoading, setPageLoading] = useState(false);
  const prevPath = useRef(location.pathname); // diinit dengan path saat ini, bukan null

  // Polling geo: hanya aktif saat pertama kali visit (appReady masih false)
  useEffect(() => {
    if (appReady) return;
    const interval = setInterval(() => {
      if (sessionStorage.getItem('libix_geo_done')) {
        setAppReady(true);
        clearInterval(interval);
      }
    }, 80);
    // Safety: 6 detik tetap lanjut
    const safety = setTimeout(() => {
      setAppReady(true);
      sessionStorage.setItem('libix_geo_done', '1');
      clearInterval(interval);
    }, 6000);
    return () => { clearInterval(interval); clearTimeout(safety); };
  }, [appReady]);

  // pageLoading: aktif HANYA saat berpindah route (prevPath berubah dari path yang sudah dikenal)
  // Tidak aktif saat mount pertama karena prevPath diinit dengan path saat ini
  useEffect(() => {
    if (prevPath.current === location.pathname) return;
    prevPath.current = location.pathname;
    setPageLoading(true);
    const timer = setTimeout(() => setPageLoading(false), 700);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  useEffect(() => {
    if (!appReady || pageLoading) return;

    const localizedPath = getLocalizedPathForPath(location.pathname, activeI18n.language);
    if (localizedPath !== location.pathname) {
      navigate(localizedPath, { replace: true });
    }
  }, [activeI18n.language, appReady, location.pathname, navigate, pageLoading]);

  useEffect(() => {
    if (!appReady || pageLoading) return;

    const sections = document.querySelectorAll('.font-sans section');
    const directions = ['up', 'left', 'right', 'scale'];

    sections.forEach((section, index) => {
      section.dataset.scrollReveal = directions[index % directions.length];
    });

    if (!('IntersectionObserver' in window)) {
      sections.forEach((section) => {
        section.dataset.scrollRevealed = 'true';
      });
      return () => {
        sections.forEach((section) => {
          delete section.dataset.scrollReveal;
          delete section.dataset.scrollRevealed;
        });
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.dataset.scrollRevealed = 'true';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      sections.forEach((section) => {
        delete section.dataset.scrollReveal;
        delete section.dataset.scrollRevealed;
      });
    };
  }, [appReady, location.pathname, pageLoading]);

  // Tampilkan loading saat geo belum selesai (hanya visit pertama)
  // ATAU saat transisi halaman (selalu, termasuk reload)
  // Dua kondisi ini independen dan tidak saling menunggu
  if (!appReady || pageLoading) return <Loading />;

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {Object.entries(PAGE_COMPONENTS).flatMap(([page, Component]) => [
          <Route key={`${page}-id`} path={PAGE_PATHS[page].id} element={<Component />} />,
          <Route key={`${page}-en`} path={PAGE_PATHS[page].en} element={<Component />} />,
        ])}
        {Object.entries(LEGACY_PATHS).map(([path, page]) => {
          const Component = PAGE_COMPONENTS[page];
          return <Route key={`legacy-${path}`} path={path} element={<Component />} />;
        })}
        {/* 404 — semua route yang tidak dikenal */}
        <Route path="*" element={<RobotError code={404} detail={location.pathname} />} />
      </Routes>
      <WebinarPopup />
    </>
  );
}

function HomePage() {
  const { t } = useTranslation();

  const reviews = Array(13).fill({
    name: t('klien.review_name'),
    comment: t('klien.review_comment'),
    rating: 5,
  });

  useEffect(() => {
    const target = sessionStorage.getItem('scrollTarget');
    if (target) {
      sessionStorage.removeItem('scrollTarget');
      setTimeout(() => {
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, []);

  return (
    <div className="font-sans bg-[#070b14] text-slate-100 min-h-screen selection:bg-cyan-500 selection:text-black">
      <Navbar />

      {/* 1. HERO */}
      <section id="beranda" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/hero.gif')" }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#070b14]/80 via-[#070b14]/60 to-[#070b14]"></div>
        </div>

        <div className="relative z-10 px-4 w-full max-w-5xl mx-auto">
          <style>{`

            /*
             * Animasi slide dari kiri pakai scaleX + transform-origin: left
             * BUKAN clip-path, agar clip-path polygon chamfer di panel tidak tertimpa.
             */

            /* Wrapper luar: scale dari 0 ke 1 (slide reveal dari kiri) */
            @keyframes lxWrapSlide {
              0%   { transform: scaleX(0); opacity: 0; }
              8%   { opacity: 1; }
              100% { transform: scaleX(1); opacity: 1; }
            }
            /* Garis accent draw-in */
            @keyframes lxLineDraw {
              0%   { transform: scaleX(0); opacity: 0; }
              100% { transform: scaleX(1); opacity: 1; }
            }
            /* Fade-in untuk isi panel (teks) */
            @keyframes lxContentIn {
              0%   { opacity: 0; transform: scale(0.94); }
              100% { opacity: 1; transform: scale(1); }
            }
            /* Pulse neon halus */
            @keyframes lxNeonPulse {
              0%,100% { filter: drop-shadow(0 0 5px rgba(59,130,246,.5)) drop-shadow(0 0 10px rgba(29,78,216,.28)); }
              50%     { filter: drop-shadow(0 0 9px rgba(59,130,246,.7)) drop-shadow(0 0 18px rgba(29,78,216,.4)); }
            }

            /* Wrapper — transform-origin kiri agar scaleX slide dari kiri */
            .lx-wrap {
              transform-origin: left center;
              animation: lxWrapSlide 0.6s cubic-bezier(.22,.61,.36,1) both;
            }
            .lx-line-t {
              transform-origin: left center;
              animation: lxLineDraw 0.45s ease 0.55s both;
            }
            .lx-line-b {
              transform-origin: right center;
              animation: lxLineDraw 0.45s ease 0.55s both;
            }
            .lx-content {
              animation: lxContentIn 0.5s ease 0.45s both;
            }
            .lx-text {
              animation: lxNeonPulse 3.5s ease-in-out 1.2s infinite;
            }
            @media (prefers-reduced-motion: reduce) {
              .lx-wrap,.lx-line-t,.lx-line-b,.lx-content,.lx-text {
                animation: none !important; opacity: 1 !important;
                transform: none !important;
              }
            }
          `}</style>

          {/* Wrapper — scaleX slide dari kiri, tidak mengubah clip-path panel */}
          <div className="lx-wrap relative">
            {/* Frame neon — polygon chamfer, absolutely di atas panel */}
            <div
              className="absolute inset-0 pointer-events-none z-20"
              style={{
                clipPath: 'polygon(40px 0, 100% 0, 100% calc(100% - 40px), calc(100% - 40px) 100%, 0 100%, 0 40px)',
                background: [
                  'linear-gradient(90deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) top/100% 2px no-repeat',
                  'linear-gradient(90deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) bottom/100% 2px no-repeat',
                  'linear-gradient(180deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) left/2px 100% no-repeat',
                  'linear-gradient(180deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) right/2px 100% no-repeat',
                ].join(','),
                boxShadow: '0 0 16px rgba(29,78,216,0.5), 0 0 30px rgba(29,78,216,0.2)',
              }}
            />

            {/* Panel — bentuk polygon chamfer cyberpunk TETAP terjaga */}
            <div
              className="relative bg-slate-900/75 backdrop-blur-md p-8 md:p-14 text-center overflow-hidden"
              style={{ clipPath: 'polygon(40px 0, 100% 0, 100% calc(100% - 40px), calc(100% - 40px) 100%, 0 100%, 0 40px)' }}
            >
              {/* Accent lines */}
              <div className="lx-line-t absolute top-0 left-10 w-20 h-[2px] bg-gradient-to-r from-blue-500 to-slate-300/80" style={{ boxShadow: '0 0 8px rgba(59,130,246,0.7)' }}></div>
              <div className="lx-line-b absolute bottom-0 right-10 w-20 h-[2px] bg-gradient-to-l from-blue-500 to-slate-300/80" style={{ boxShadow: '0 0 8px rgba(148,163,184,0.6)' }}></div>

              {/* Isi panel — fade+scale in setelah panel muncul */}
              <div className="lx-content">
                {/* LIBIX — SVG dengan stroke gradient biru↔silver bergerak + neon pulse */}
                <svg
                  className="lx-text w-[92%] max-w-xl sm:max-w-2xl md:max-w-4xl mx-auto block"
                  viewBox="0 0 880 155"
                  preserveAspectRatio="xMidYMid meet"
                  role="img"
                  aria-label="LIBIX"
                  style={{ filter: 'drop-shadow(0 0 6px rgba(59,130,246,0.55)) drop-shadow(0 0 12px rgba(29,78,216,0.3))' }}
                >
                  <defs>
                    <linearGradient id="lxStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%"   stopColor="#1d4ed8">
                        <animate attributeName="stop-color" values="#1d4ed8;#e2e8f0;#1d4ed8" dur="5s" repeatCount="indefinite"/>
                      </stop>
                      <stop offset="40%"  stopColor="#94a3b8">
                        <animate attributeName="stop-color" values="#94a3b8;#2563eb;#94a3b8" dur="5s" repeatCount="indefinite"/>
                      </stop>
                      <stop offset="70%"  stopColor="#e2e8f0">
                        <animate attributeName="stop-color" values="#e2e8f0;#1d4ed8;#e2e8f0" dur="5s" repeatCount="indefinite"/>
                      </stop>
                      <stop offset="100%" stopColor="#1d4ed8">
                        <animate attributeName="stop-color" values="#1d4ed8;#e2e8f0;#1d4ed8" dur="5s" repeatCount="indefinite"/>
                      </stop>
                    </linearGradient>
                  </defs>
                  <text
                    x="50%" y="52%"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontFamily="'Rajdhani', 'Orbitron', sans-serif"
                    fontWeight="700"
                    fontSize="118"
                    letterSpacing="16"
                    fill="#ffffff"
                    stroke="url(#lxStroke)"
                    strokeWidth="2.5"
                    vectorEffect="non-scaling-stroke"
                    style={{ paintOrder: 'stroke' }}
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

      {/* 2. TENTANG */}
      <section id="tentang" className="py-28 bg-[#0a0f1d] relative border-b border-cyan-500/10">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="inline-flex flex-col items-center mb-3">
              <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{t('tentang.label')}</span>
              <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M 0 0 L 20 8 L 40 0" />
              </svg>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
              <span className="text-blue-400 [-webkit-text-stroke:0.8px_#94a3b8]">LIBIX</span>
            </h2>
            <div className="w-12 h-1 bg-cyan-400 rounded-full mb-6 shadow-[0_0_10px_#22d3ee]"></div>
            <p className="text-slate-400 max-w-2xl leading-relaxed text-justify hyphens-auto">
              <strong>LIBIX </strong>{t('tentang.desc')}
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-10 md:gap-0 justify-between items-stretch mt-12">
            {/* MISI */}
            <div className="flex-1 md:pr-12">
              <h3 className="text-2xl font-bold text-white mb-6 tracking-wide text-center md:text-left">{t('tentang.misi_title')}</h3>
              <ul className="space-y-4">
                {[t('tentang.misi_1'), t('tentang.misi_2'), t('tentang.misi_3')].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="mt-0.5 text-cyan-400 font-bold drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] whitespace-nowrap">&lt;-&gt;</span>
                    <span className="text-slate-300 text-justify hyphens-auto">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hidden md:block w-[2px] bg-cyan-400 shadow-[0_0_15px_#22d3ee,0_0_30px_#22d3ee] rounded-full"></div>
            <div className="md:hidden h-[2px] w-full bg-cyan-400 shadow-[0_0_15px_#22d3ee,0_0_30px_#22d3ee] rounded-full my-4"></div>

            {/* VISI */}
            <div className="flex-1 md:pl-12">
              <h3 className="text-2xl font-bold text-white mb-6 tracking-wide text-center md:text-left">{t('tentang.visi_title')}</h3>
              <p className="text-slate-300 leading-relaxed text-justify hyphens-auto">
                {t('tentang.visi_desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. KLIEN & ULASAN */}
      {/*<section id="klien" className="relative py-28 bg-[#070b14] overflow-hidden border-b border-cyan-500/10">
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.15) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        ></div>

        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="inline-flex flex-col items-center mb-3">
              <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{t('klien.label')}</span>
              <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M 0 0 L 20 8 L 40 0" />
              </svg>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
              {t('klien.title_pre')}<span className="text-cyan-400 drop-shadow-[0_0_12px_rgba(34,211,238,0.8)]"><Counter target={15} /></span>
              <span className="text-blue-400 [-webkit-text-stroke:0.8px_#94a3b8]">{t('klien.title_post')}</span>
            </h2>
            <div className="w-12 h-1 bg-cyan-400 rounded-full mb-5 shadow-[0_0_10px_#22d3ee]"></div>
            <p className="text-slate-400 max-w-xl text-base">{t('klien.subtitle')}</p>
          </div>

          <div className="mb-16">
            <div className="animate-marquee-left flex gap-8 items-center">
              {[...clients, ...clients].map((_, i) => (
                <div key={i} className="flex-shrink-0 w-36 h-16 bg-slate-900/60 backdrop-blur-sm border border-cyan-500/20 rounded-2xl flex items-center justify-center hover:bg-cyan-500/10 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all duration-300">
                  <span className="font-bold text-cyan-400/60 text-sm tracking-widest hover:text-cyan-400 transition-colors">LOGO</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center text-center mb-10">
            <h3 className="text-2xl font-bold text-white mb-1">{t('klien.review_title')}</h3>
            <p className="text-slate-400 text-sm">{t('klien.review_subtitle')}</p>
          </div>

          <div>
            <div className="animate-marquee-right flex gap-5 items-stretch">
              {[...reviews, ...reviews].map((rev, i) => (
                <div key={i} className="flex-shrink-0 w-76 bg-slate-900/60 backdrop-blur-md border border-fuchsia-500/20 p-6 rounded-2xl hover:border-fuchsia-400 hover:shadow-[0_0_25px_rgba(217,70,239,0.3)] transition-all duration-300 group">
                  <div className="flex text-fuchsia-400 mb-3 gap-0.5 drop-shadow-[0_0_5px_rgba(217,70,239,0.5)]">
                    {[...Array(rev.rating)].map((_, idx) => <i key={idx} className="fas fa-star text-xs"></i>)}
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed mb-4 group-hover:text-white transition-colors">"{rev.comment}"</p>
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-cyan-500/20 border border-cyan-500/50 flex items-center justify-center shadow-[0_0_10px_rgba(34,211,238,0.3)]">
                      <i className="fas fa-user text-xs text-cyan-400"></i>
                    </div>
                    <p className="font-semibold text-cyan-100 text-sm group-hover:text-cyan-300 transition-colors">{rev.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>*/}

      {/* 3. PARTNERSHIP CTA */}
      <section className="py-28 bg-[#0a0f1d] border-b border-cyan-500/10 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{ backgroundImage: 'radial-gradient(circle at 15% 60%, rgba(6,182,212,0.08) 0%, transparent 55%), radial-gradient(circle at 85% 35%, rgba(217,70,239,0.06) 0%, transparent 50%)' }}
          ></div>
        </div>

        <div className="container mx-auto px-6 max-w-5xl relative z-10 text-center">

          {/* Label */}
          <div className="inline-flex flex-col items-center mb-3">
            <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{t('partnership.label')}</span>
            <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M 0 0 L 20 8 L 40 0" />
            </svg>
          </div>

          {/* Judul */}
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            {t('partnership.title_pre')}
            <span className="text-blue-400 [-webkit-text-stroke:0.8px_#94a3b8]">
              {t('partnership.title_highlight')}
            </span>
            {t('partnership.title_post')}
          </h2>
          <div className="w-12 h-1 bg-cyan-400 rounded-full mx-auto mb-6 shadow-[0_0_10px_#22d3ee]"></div>

          {/* Deskripsi */}
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed text-justify hyphens-auto mb-8">
            {t('partnership.desc').split(/(<0>.*?<\/0>)/g).map((part, i) => {
              const match = part.match(/^<0>(.*)<\/0>$/);
              return match
                ? <strong key={i} className="text-cyan-300">{match[1]}</strong>
                : part;
            })}
          </p>

          {/* Perk tags */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-10">
            {[
              { icon: 'fas fa-tag',           key: 'perk1' },
              { icon: 'fas fa-server',         key: 'perk2' },
              { icon: 'fas fa-search',         key: 'perk3' },
              { icon: 'fas fa-tachometer-alt', key: 'perk4' },
              { icon: 'fas fa-globe',          key: 'perk5' },
            ].map((p, i) => (
              <span key={i} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 bg-slate-900/80 border border-slate-700 rounded-full px-3 py-1.5 hover:border-cyan-500/50 hover:text-cyan-300 transition-colors">
                <i className={`${p.icon} text-cyan-400 text-[10px]`}></i>
                {t(`partnership.${p.key}`)}
              </span>
            ))}
          </div>

          {/* Slot count + CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-2">
            <div className="flex flex-col items-center">
              <span className="text-5xl font-extrabold text-blue-400 [-webkit-text-stroke:0.8px_#94a3b8] leading-none">
                {t('partnership.slot_count')}
              </span>
              <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold mt-1">
                {t('partnership.slot_label')}
              </span>
            </div>

            <div className="hidden sm:block w-[2px] h-12 bg-cyan-500/30 rounded-full"></div>

            <Link
              to={getLocalizedPath('partnership', i18n.language)}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold px-7 py-3.5 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300 hover:-translate-y-0.5 text-sm"
            >
              <i className="fas fa-handshake text-base"></i>
              {t('partnership.cta')}
            </Link>
          </div>

        </div>
      </section>

      {/* 4. BLOG */}
      <BlogSection />

      {/* 5. SUPPORT TEKNOLOGI */}
      <section id="support" className="py-28 bg-[#0a0f1d] border-b border-cyan-500/10">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <div className="inline-flex flex-col items-center mb-4">
            <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{t('support.label')}</span>
            <svg className="w-8 h-1.5 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M 0 0 L 20 8 L 40 0"></path>
            </svg>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            <span className="text-blue-400 [-webkit-text-stroke:0.8px_#94a3b8]">{t('support.title_pre')}</span>{t('support.title_post')}
          </h2>
          <div className="w-12 h-1 bg-cyan-400 rounded-full mb-5 mx-auto shadow-[0_0_10px_#22d3ee]"></div>
          <p className="text-slate-400 mb-16 max-w-2xl mx-auto leading-relaxed">{t('support.subtitle')}</p>

          <div className="flex flex-wrap justify-center gap-6 md:gap-8 items-start">
            {techStack.map((tech, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2.5 group">
                <div className="w-16 h-16 bg-slate-900/80 rounded-2xl flex items-center justify-center border border-slate-800 group-hover:border-cyan-400 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] group-hover:-translate-y-2 transition-all duration-300">
                  <i className={`${tech.icon} text-4xl`}></i>
                </div>
                <span className="text-slate-400 text-xs font-medium group-hover:text-cyan-300 transition-colors">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BIAYA & HARGA */}
      <section id="biaya" className="relative py-28 bg-[#070b14] text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full h-full opacity-10"
            style={{ backgroundImage: 'radial-gradient(circle at 15% 50%, #06b6d4 0%, transparent 60%), radial-gradient(circle at 85% 30%, #d946ef 0%, transparent 50%)' }}
          ></div>
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          ></div>
        </div>

        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          <div className="text-center mb-14">
            <div className="inline-flex flex-col items-center mb-4">
              <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{t('biaya.label')}</span>
              <svg className="w-8 h-1.5 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M 0 0 L 20 8 L 40 0"></path>
              </svg>
            </div>

            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
              {t('biaya.title_line1')}<br />
              <span className="text-blue-400 [-webkit-text-stroke:0.8px_#94a3b8]">{t('biaya.title_line2')}</span>
            </h2>
            <div className="w-12 h-1 bg-cyan-400 rounded-full mx-auto mb-5 shadow-[0_0_10px_#22d3ee]"></div>
            <p className="text-slate-400 max-w-xl mx-auto leading-relaxed">{t('biaya.subtitle')}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-5 mb-12">
            {[
              { icon: 'fas fa-sliders-h', titleKey: 'biaya.card1_title', descKey: 'biaya.card1_desc' },
              { icon: 'fas fa-drafting-compass', titleKey: 'biaya.card2_title', descKey: 'biaya.card2_desc' },
              { icon: 'fas fa-headset', titleKey: 'biaya.card3_title', descKey: 'biaya.card3_desc' },
            ].map((item, i) => (
              <div key={i} className="bg-slate-900/60 hover:bg-slate-900/90 border border-cyan-500/20 hover:border-cyan-400 p-6 rounded-2xl transition-all duration-300 backdrop-blur-md group hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mb-4 group-hover:bg-cyan-500 group-hover:text-black transition-all duration-300">
                  <i className={`${item.icon} text-cyan-400 group-hover:text-black`}></i>
                </div>
                <h4 className="font-bold text-white mb-2">{t(item.titleKey)}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{t(item.descKey)}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-slate-900/80 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 p-8 md:p-10 rounded-3xl text-center backdrop-blur-md shadow-[0_0_30px_rgba(6,182,212,0.15)]">
            <p className="text-slate-300 text-lg leading-relaxed mb-6 max-w-lg mx-auto">{t('biaya.cta_desc')}</p>
            <a
              href="https://wa.me/6286797574754"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-8 py-3.5 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300 hover:-translate-y-0.5"
            >
              <i className="fab fa-whatsapp text-lg"></i>
              {t('biaya.cta_btn')}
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
