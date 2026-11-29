import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { getLocalizedPath } from "../routing.js";

const CHAMFER_XS =
  "polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)";
const GLOW_LINE = "bg-cyan-400 shadow-[0_0_15px_#22d3ee,0_0_30px_#22d3ee]";

function Marker({ className = "" }) {
  return (
    <span
      className={`text-cyan-400 font-bold drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] whitespace-nowrap ${className}`}
    >
      &lt;-&gt;
    </span>
  );
}

function Wordmark({ className = "" }) {
  return (
    <span
      className={`inline-flex items-center font-bold text-white tracking-wider drop-shadow-[0_0_10px_rgba(6,182,212,0.4)] ${className}`}
      style={{ fontFamily: "'Rajdhani','Orbitron',sans-serif" }}
      aria-label="LIBIX"
    >
      <span aria-hidden="true">LIBI</span>
      <img
        src="/libix-logo.png"
        alt=""
        aria-hidden="true"
        className="h-[1.8em] w-auto object-contain -ml-[0.38em] -my-[0.375em]"
      />
    </span>
  );
}

function ColumnLabel({ children }) {
  return (
    <div className="inline-flex flex-col items-start mb-2">
      <h4 className="text-cyan-400 text-xs font-bold tracking-widest uppercase">
        {children}
      </h4>
      <svg
        className="w-12 h-2 text-cyan-400 mt-1"
        viewBox="0 0 40 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="M 0 0 L 20 8 L 40 0" />
      </svg>
    </div>
  );
}

function SocialButton({ href, label, icon, external = false }) {
  return (
    <div style={{ filter: "drop-shadow(0 0 8px rgba(34,211,238,0.35))" }}>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        aria-label={label}
        className="w-10 h-10 bg-slate-900 text-slate-300 hover:bg-cyan-400 hover:text-[#070b14] flex items-center justify-center transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
        style={{ clipPath: CHAMFER_XS }}
      >
        <i className={`${icon} text-lg`}></i>
      </a>
    </div>
  );
}

export default function Footer() {
  const { t, i18n } = useTranslation();
  const language = i18n.language?.startsWith("id") ? "id" : "en";

  const navLinks = [
    { labelKey: "footer.about", page: "about" },
    { labelKey: "footer.portofolio", path: "/portofolio" },
    { labelKey: "footer.terms", page: "terms" },
    { labelKey: "footer.privacy", page: "privacy" },
    { labelKey: "footer.faq", page: "faq" },
  ];

  const socialLinks = [
    {
      label: "WhatsApp",
      icon: "fab fa-whatsapp",
      href: "https://wa.me/6285797574754",
    },
    {
      label: "Email",
      icon: "fas fa-envelope",
      href: "mailto:support@libix.tech",
      external: false,
    },
    {
      label: "LinkedIn",
      icon: "fab fa-linkedin-in",
      href: "https://www.linkedin.com/company/libix",
    },
    {
      label: "Facebook",
      icon: "fab fa-facebook-f",
      href: "https://www.facebook.com/libix.tech",
    },
    {
      label: "Instagram",
      icon: "fab fa-instagram",
      href: "https://www.instagram.com/libix.tech/",
    },
    {
      label: "TikTok",
      icon: "fab fa-tiktok",
      href: "https://www.tiktok.com/@libix.tech",
    },
    {
      label: "YouTube",
      icon: "fab fa-youtube",
      href: "https://www.youtube.com/@libix-technology",
    },
  ];

  const focusRing =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300";

  return (
    <footer className="relative bg-[#070b14] text-slate-400 overflow-hidden">
      {/* Garis glow di atas footer (sama seperti dasar hero) */}
      <div className={`h-[2px] w-full ${GLOW_LINE}`} aria-hidden="true"></div>

      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(6, 182, 212, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.15) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
        aria-hidden="true"
      ></div>

      <div className="pt-16 pb-0 relative z-10">
        <div className="container mx-auto px-6 max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-12 pb-16">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <div>
              <Wordmark className="text-3xl" />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs text-justify hyphens-auto">
              {t("footer.desc")}
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-1">
              {socialLinks.map((item) => (
                <SocialButton
                  key={item.label}
                  href={item.href}
                  label={item.label}
                  icon={item.icon}
                  external={item.external !== false}
                />
              ))}
            </div>
          </div>

          {/* Navigasi */}
          <div className="flex flex-col gap-3">
            <ColumnLabel>{t("footer.nav_title")}</ColumnLabel>
            {navLinks.map((link) => (
              <Link
                key={link.labelKey}
                to={link.path || getLocalizedPath(link.page, language)}
                className={`group text-sm text-slate-400 hover:text-cyan-300 transition-colors duration-200 w-fit flex items-center gap-3 ${focusRing}`}
              >
                <Marker className="text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                {t(link.labelKey)}
              </Link>
            ))}
          </div>

          {/* Kontak */}
          <div className="flex flex-col gap-4">
            <ColumnLabel>{t("footer.contact_title")}</ColumnLabel>

            <a
              href="https://wa.me/6285797574754"
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-4 text-sm text-slate-400 hover:text-cyan-300 transition-colors duration-200 w-fit ${focusRing}`}
            >
              <i className="fab fa-whatsapp text-lg text-cyan-400 w-5 text-center"></i>
              <span>+62 857-9757-4754</span>
            </a>

            <a
              href="mailto:support@libix.tech"
              className={`flex items-center gap-4 text-sm text-slate-400 hover:text-cyan-300 transition-colors duration-200 w-fit ${focusRing}`}
            >
              <i className="fas fa-envelope text-base text-cyan-400 w-5 text-center"></i>
              <span>support@libix.tech</span>
            </a>

            <div className="flex items-center gap-4 text-sm text-slate-400">
              <i className="fas fa-map-marker-alt text-base text-cyan-400 w-5 text-center"></i>
              <span>{t("footer.location")}</span>
            </div>

            {/* Status support */}
            <div className="mt-3 border-l-2 border-cyan-400 pl-4 flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400"></span>
              </span>
              <div>
                <p className="text-white text-xs font-semibold">
                  {t("footer.support_active")}
                </p>
                <p className="text-slate-400 text-[11px]">
                  {t("footer.support_hours")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-cyan-500/10 bg-[#05080f]">
          <div className="container mx-auto px-6 max-w-6xl py-5 flex justify-center items-center gap-2 text-xs text-slate-500">
            <span>
              &copy; {new Date().getFullYear()} LIBIX. {t("footer.copyright")}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
