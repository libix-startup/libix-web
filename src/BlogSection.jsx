import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const BLOG_API = 'https://blog.libix.tech/api/posts?limit=3';
const BLOG_URL = 'https://blog.libix.tech';

function BlogCardSkeleton() {
  return (
    <div className="flex flex-col bg-slate-900/60 border border-cyan-500/10 rounded-2xl overflow-hidden animate-pulse">
      <div className="h-48 bg-slate-800/80"></div>
      <div className="p-6 flex flex-col gap-3">
        <div className="h-3 w-20 bg-slate-700 rounded-full"></div>
        <div className="h-5 w-3/4 bg-slate-700 rounded-full"></div>
        <div className="h-4 w-full bg-slate-800 rounded-full"></div>
        <div className="h-4 w-5/6 bg-slate-800 rounded-full"></div>
        <div className="h-3 w-24 bg-slate-700 rounded-full mt-2"></div>
      </div>
    </div>
  );
}

function BlogCard({ post }) {
  const { t } = useTranslation();

  return (
    <a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col bg-slate-900/60 backdrop-blur-md border border-cyan-500/15 rounded-2xl overflow-hidden
                 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] transition-all duration-300 h-full"
    >
      <div className="relative h-48 overflow-hidden bg-slate-800/80">
        {post.cover_image ? (
          <img
            src={post.cover_image}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
            <div className="text-cyan-500/20 text-7xl font-black select-none">LX</div>
          </div>
        )}
        <span className="absolute top-3 left-3 px-3 py-1 text-xs font-bold rounded-full
                         bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 backdrop-blur-sm
                         shadow-[0_0_10px_rgba(6,182,212,0.3)]">
          {post.category}
        </span>
      </div>

      <div className="flex flex-col flex-1 p-6 gap-3">
        <h3 className="font-bold text-white text-base leading-snug line-clamp-2
                       group-hover:text-cyan-300 transition-colors duration-200">
          {post.title}
        </h3>

        {post.excerpt && (
          <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 group-hover:text-slate-300 transition-colors">
            {post.excerpt}
          </p>
        )}

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-800/80">
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <i className="fas fa-calendar-alt text-cyan-500/60"></i>
              {post.published_at}
            </span>
            {post.read_time && (
              <span className="flex items-center gap-1">
                <i className="fas fa-clock text-fuchsia-500/60"></i>
                {post.read_time}
              </span>
            )}
          </div>
          <span className="text-cyan-400 text-xs font-semibold flex items-center gap-1 group-hover:gap-2 transition-all duration-200">
            {t('blog.read')}
            <i className="fas fa-arrow-right text-[10px]"></i>
          </span>
        </div>
      </div>

      <div className="h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-cyan-400 to-fuchsia-500
                      transition-all duration-500 shadow-[0_0_8px_#06b6d4]"></div>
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
    <section id="blog" className="py-28 bg-[#0a0f1d] border-b border-cyan-500/10 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 20% 60%, #06b6d4 0%, transparent 55%), ' +
            'radial-gradient(ellipse at 80% 30%, #d946ef 0%, transparent 50%)',
        }}
      ></div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">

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
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
              {t('blog.title_highlight')}
            </span>
          </h2>
          <div className="w-12 h-1 bg-cyan-400 rounded-full mb-6 shadow-[0_0_10px_#22d3ee]"></div>
          <p className="text-slate-400 max-w-xl leading-relaxed">
            {t('blog.subtitle_pre')}{' '}
            <a
              href={BLOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2 transition-colors"
            >
              blog.libix.tech
            </a>
            .
          </p>
        </div>

        {/* Konten */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <BlogCardSkeleton /><BlogCardSkeleton /><BlogCardSkeleton />
          </div>
        )}

        {!loading && error && (
          <div className="flex flex-col items-center gap-4 py-12 text-slate-500">
            <i className="fas fa-satellite-dish text-4xl text-cyan-500/30"></i>
            <p className="text-sm">{t('blog.error')}</p>
            <a
              href={BLOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-cyan-400 hover:text-cyan-300 underline underline-offset-2 transition-colors"
            >
              {t('blog.error_link')} &rarr;
            </a>
          </div>
        )}

        {!loading && !error && posts.length === 0 && (
          <div className="flex flex-col items-center gap-4 py-12 text-slate-500">
            <i className="fas fa-pen-nib text-4xl text-cyan-500/30"></i>
            <p className="text-sm">{t('blog.empty')}</p>
          </div>
        )}

        {!loading && !error && posts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        )}

        {!loading && !error && posts.length > 0 && (
          <div className="flex justify-center mt-12">
            <a
              href={BLOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold text-sm
                         bg-gradient-to-r from-cyan-500/10 to-fuchsia-500/10
                         border border-cyan-500/30 text-cyan-300
                         hover:from-cyan-500 hover:to-fuchsia-500 hover:text-black hover:border-transparent
                         hover:shadow-[0_0_25px_rgba(6,182,212,0.4)]
                         transition-all duration-300"
            >
              {t('blog.view_all')}
              <i className="fas fa-arrow-right text-xs group-hover:translate-x-1 transition-transform duration-200"></i>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
