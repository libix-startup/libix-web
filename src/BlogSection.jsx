import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const BLOG_API = 'https://blog.libix.tech/api/posts?limit=3';
const BLOG_URL = 'https://blog.libix.tech';

// --- KOMPONEN BANTU (bahasa visual sama dengan halaman utama) ---
const CHAMFER_SM = 'polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)';

function resolveImageUrl(url) {
  if (!url) return null;
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  return `${BLOG_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

// Wordmark LIBI + logo X (sama seperti Navbar/Footer), dipakai sebagai gambar pengganti
function Wordmark({ className = '' }) {
  return (
    <span
      className={`inline-flex items-center font-bold text-white tracking-wider ${className}`}
      style={{ fontFamily: "'Rajdhani','Orbitron',sans-serif" }}
      aria-hidden="true"
    >
      <span>LIBI</span>
      <img src="/libix-logo.png" alt="" className="h-[1.8em] w-auto object-contain -ml-[0.38em] -my-[0.375em]" />
    </span>
  );
}

function ChamferLink({ href, icon, iconRight, children }) {
  return (
    <div className="inline-block group" style={{ filter: 'drop-shadow(0 0 10px rgba(34,211,238,0.55))' }}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 bg-cyan-400 hover:bg-white text-[#070b14] font-bold px-10 py-4 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
        style={{ clipPath: CHAMFER_SM }}
      >
        {icon && <i className={`${icon} text-xl`}></i>}
        {children}
        {iconRight && <i className={`${iconRight} text-sm group-hover:translate-x-1 transition-transform duration-200`}></i>}
      </a>
    </div>
  );
}

function BlogCardSkeleton() {
  return (
    <div className="flex flex-col animate-pulse" aria-hidden="true">
      <div style={{ filter: 'drop-shadow(0 0 10px rgba(29,78,216,0.25))' }}>
        <div className="aspect-video bg-slate-800/80" style={{ clipPath: CHAMFER_SM }}></div>
      </div>
      <div className="mt-6 border-l-2 border-cyan-400/30 pl-5 flex flex-col gap-3">
        <div className="h-3 w-28 bg-slate-700"></div>
        <div className="h-5 w-3/4 bg-slate-700"></div>
        <div className="h-4 w-full bg-slate-800"></div>
        <div className="h-4 w-5/6 bg-slate-800"></div>
        <div className="h-3 w-16 bg-slate-700 mt-2"></div>
      </div>
    </div>
  );
}

function BlogCard({ post }) {
  const { t } = useTranslation();
  const [imageFailed, setImageFailed] = useState(false);
  const imageUrl = resolveImageUrl(post.cover_image);

  return (
    <a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-cyan-300"
    >
      {/* Gambar dalam frame chamfer */}
      <div style={{ filter: 'drop-shadow(0 0 10px rgba(29,78,216,0.35))' }}>
        <div className="relative aspect-video overflow-hidden bg-slate-900" style={{ clipPath: CHAMFER_SM }}>
          {imageUrl && !imageFailed ? (
            <img
              src={imageUrl}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center opacity-40">
              <Wordmark className="text-4xl" />
            </div>
          )}
        </div>
      </div>

      {/* Konten: blok border-l, sama seperti section lain */}
      <div className="mt-6 border-l-2 border-cyan-400 pl-5 flex flex-col flex-1 gap-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <i className="fas fa-calendar-alt text-cyan-400" aria-hidden="true"></i>
            {post.published_at}
          </span>
          {post.read_time && (
            <span className="flex items-center gap-1.5">
              <i className="fas fa-clock text-cyan-400" aria-hidden="true"></i>
              {post.read_time}
            </span>
          )}
        </div>

        <h3 className="font-bold text-white text-xl tracking-wide leading-snug line-clamp-2 group-hover:text-cyan-400 transition-colors duration-200">
          {post.title}
        </h3>

        {post.excerpt && (
          <p className="text-slate-300 text-sm leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>
        )}

        <span className="mt-auto pt-2 inline-flex items-center gap-3 text-cyan-400 text-sm font-bold group-hover:text-white transition-colors duration-200">
          {t('blog.read')}
          <i className="fas fa-arrow-right text-xs group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true"></i>
        </span>
      </div>
    </a>
  );
}

export default function BlogSection() {
  const { t } = useTranslation();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const fetchPosts = async () => {
      try {
        const res = await fetch(BLOG_API, {
          headers: { Accept: 'application/json' },
          mode: 'cors',
          signal: AbortSignal.timeout(8000),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!cancelled) {
          setPosts(Array.isArray(data) ? data : []);
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      }
    };
    fetchPosts();
    return () => { cancelled = true; };
  }, []);

  return (
    <section id="blog" className="py-28 bg-[#0a0f1d] border-b border-cyan-500/10">
      <div className="container mx-auto px-6 max-w-6xl">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex flex-col items-center mb-3">
            <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{t('blog.label')}</span>
            <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M 0 0 L 20 8 L 40 0" />
            </svg>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
            {t('blog.title_pre')}{' '}
            <span className="text-blue-400 [-webkit-text-stroke:0.8px_#94a3b8]">
              {t('blog.title_highlight')}
            </span>
          </h2>
          <div className="w-12 h-1 bg-cyan-400 rounded-full shadow-[0_0_10px_#22d3ee]"></div>
        </div>

        {/* Konten */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
            <BlogCardSkeleton /><BlogCardSkeleton /><BlogCardSkeleton />
          </div>
        )}

        {!loading && error && (
          <div className="flex flex-col items-center gap-4 py-12 text-slate-400 text-center">
            <i className="fas fa-satellite-dish text-4xl text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" aria-hidden="true"></i>
            <p className="text-sm">{t('blog.error')}</p>
            <a
              href={BLOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold text-cyan-400 hover:text-white transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
            >
              {t('blog.error_link')} &rarr;
            </a>
          </div>
        )}

        {!loading && !error && posts.length === 0 && (
          <div className="flex flex-col items-center gap-4 py-12 text-slate-400 text-center">
            <i className="fas fa-pen-nib text-4xl text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" aria-hidden="true"></i>
            <p className="text-sm">{t('blog.empty')}</p>
          </div>
        )}

        {!loading && !error && posts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        )}

        {!loading && !error && posts.length > 0 && (
          <div className="flex justify-center mt-20">
            <ChamferLink href={BLOG_URL} iconRight="fas fa-arrow-right">
              {t('blog.view_all')}
            </ChamferLink>
          </div>
        )}
      </div>
    </section>
  );
}