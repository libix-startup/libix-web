import React, { useState, useEffect } from 'react';
import Navbar from './layouts/Navbar';
import Footer from './layouts/Footer';
import Wa from './layouts/Wa';
import Robot1 from './layouts/Robot1';
import Robot2 from './layouts/Robot2';
import FlavoryFace from './layouts/FlavoryFace';

// --- KOMPONEN BANTU (bahasa visual sama dengan halaman utama) ---
const CHAMFER_SM = 'polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)';
const CHAMFER_XS = 'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)';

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
    <div className="inline-block" style={{ filter: 'drop-shadow(0 0 10px rgba(34,211,238,0.55))' }}>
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

// Logo produk di dalam kotak chamfer (aman untuk logo .jpg yang punya latar solid).
// - mascot: tampilkan maskot interaktif FlavoryFace (mata mengikuti kursor, bereaksi saat diklik)
// - kalau gambar gagal dimuat, tampil huruf pertama nama produk.
function ProductLogo({ src, name, mascot = false }) {
  const [failed, setFailed] = useState(false);

  if (mascot) {
    return (
      <div
        className="w-20 h-16 bg-slate-900 flex items-center justify-center flex-shrink-0"
        style={{ clipPath: CHAMFER_XS }}
      >
        <FlavoryFace size="64px" label={name} />
      </div>
    );
  }

  return (
    <div
      className="w-16 h-16 bg-slate-900 flex items-center justify-center flex-shrink-0"
      style={{ clipPath: CHAMFER_XS }}
    >
      {failed || !src ? (
        <span className="text-cyan-400 text-2xl font-black select-none" aria-hidden="true">{name.charAt(0)}</span>
      ) : (
        <img
          src={src}
          alt={`Logo ${name}`}
          className="w-full h-full object-contain p-2"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

function StatusLabel({ status }) {
  const active = status === 'active';
  return (
    <span className={`inline-flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase ${active ? 'text-cyan-400' : 'text-slate-400'}`}>
      <span className={`w-2 h-2 rounded-full ${active ? 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]' : 'bg-slate-500'}`}></span>
      {active ? 'Active' : 'Development'}
    </span>
  );
}

export default function Portofolio() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const products = [
    {
      id: 'flavory',
      name: 'Flavory.id',
      category: 'saas',
      logo: '/src/assets/logos/flavory-logo.png',
      desc: 'All-in-One POS & HRMS untuk bisnis kuliner. Sistem kasir lengkap dengan manajemen tim, stok, laporan keuangan, dan e-commerce.',
      year: '2024',
      status: 'active',
      link: 'https://flavory.id'
    },
    {
      id: 'keyflavory',
      name: 'Key.Flavory.id',
      category: 'saas',
      logo: '/src/assets/logos/keyflavory-logo.png',
      desc: 'HRMS (Human Resource Management System) terintegrasi dengan ekosistem Flavory untuk manajemen karyawan, shift, absensi, dan performa.',
      year: '2024',
      status: 'active',
      link: 'https://key.flavory.id'
    },
    {
      id: 'minelove',
      name: 'MineLove',
      category: 'app',
      logo: '/src/assets/logos/minelove-logo.png',
      desc: 'Aplikasi tap-tap love interaktif offline. Setiap 100 tap, progress dan ikon love semakin besar!',
      year: '2024',
      status: 'active',
      link: '/apk/minelove-app.apk'
    },
    {
      id: 'penote',
      name: 'PeNote',
      category: 'app',
      logo: '/src/assets/logos/penote-logo.png',
      desc: 'Aplikasi catatan aktivitas harian dengan analitik progress. Mendukung multi-bahasa dan sepenuhnya offline.',
      year: '2024',
      status: 'development',
      link: null
    },
    {
      id: 'jexel',
      name: 'JeXel',
      category: 'game',
      logo: '/src/assets/logos/jexel-logo.jpg',
      desc: 'Game pesawat tempur pixel-art dengan 5 level menantang dan Boss Fight di setiap akhir level.',
      year: '2024',
      status: 'development',
      link: null
    },
    {
      id: 'flavoryai',
      name: 'FlavoryAI',
      category: 'ai',
      mascot: true,
      desc: 'Chatbot AI personal assistant dengan kemampuan memahami konteks percakapan dan memberikan solusi cerdas.',
      year: '2025',
      status: 'development',
      link: null
    }
  ];

  const clients = [
    {
      name: 'PineCoffe',
      industry: 'Kuliner',
      project: 'Implementasi sistem POS Flavory.id',
      year: '2024',
      testimonial: 'Sistem kasir yang sangat membantu. Tim support responsif dan ramah.',
      image: '/src/assets/reviews/flavory1.png'
    },
    {
      name: 'HomePlate',
      industry: 'F&B',
      project: 'Implementasi POS + E-commerce',
      year: '2024',
      testimonial: 'Orderan online langsung masuk ke kasir. Sangat memudahkan operasional!',
      image: '/src/assets/reviews/flavory2.png'
    },
    {
      name: 'PT BRYCLO MEGA JAYA',
      industry: 'E-commerce',
      project: 'Web & App Development — Platform E-commerce',
      // TODO: isi year, testimonial, dan image setelah review-nya ada
      year: null,
      testimonial: null,
      image: null
    }
  ];

  const categories = [
    { id: 'all', name: 'Semua' },
    { id: 'saas', name: 'SaaS' },
    { id: 'app', name: 'Apps' },
    { id: 'game', name: 'Games' },
    { id: 'ai', name: 'AI' }
  ];

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter((p) => p.category === selectedCategory);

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
            {/* Frame neon polygon chamfer */}
            <div
              className="absolute inset-0 pointer-events-none z-20"
              style={{ clipPath:'polygon(40px 0,100% 0,100% calc(100% - 40px),calc(100% - 40px) 100%,0 100%,0 40px)', background:'linear-gradient(90deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) top/100% 2px no-repeat,linear-gradient(90deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) bottom/100% 2px no-repeat,linear-gradient(180deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) left/2px 100% no-repeat,linear-gradient(180deg,#1d4ed8,#94a3b8,#e2e8f0,#94a3b8,#1d4ed8) right/2px 100% no-repeat', boxShadow:'0 0 16px rgba(29,78,216,0.5), 0 0 30px rgba(29,78,216,0.2)' }}
            />
            {/* Panel — polygon chamfer terjaga karena animasi ada di wrapper */}
            <div
              className="relative bg-slate-900/75 backdrop-blur-md p-8 md:p-14 text-center overflow-hidden"
              style={{ clipPath:'polygon(40px 0,100% 0,100% calc(100% - 40px),calc(100% - 40px) 100%,0 100%,0 40px)' }}
            >
              <div className="lx-line-t absolute top-0 left-10 w-20 h-[2px] bg-gradient-to-r from-blue-500 to-slate-300/80" style={{ boxShadow:'0 0 8px rgba(59,130,246,0.7)' }}></div>
              <div className="lx-line-b absolute bottom-0 right-10 w-20 h-[2px] bg-gradient-to-l from-blue-500 to-slate-300/80" style={{ boxShadow:'0 0 8px rgba(148,163,184,0.6)' }}></div>
              <div className="lx-content">
                <div className="inline-flex flex-col items-center mb-3">
                  <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">Portofolio</span>
                  <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2"><path d="M 0 0 L 20 8 L 40 0"/></svg>
                </div>
                <svg className="lx-text w-[92%] max-w-xl sm:max-w-2xl md:max-w-4xl mx-auto block" viewBox="0 0 880 155" preserveAspectRatio="xMidYMid meet" role="img" aria-label="LIBIX" style={{ filter:'drop-shadow(0 0 6px rgba(59,130,246,0.55)) drop-shadow(0 0 12px rgba(29,78,216,0.3))' }}>
                  <defs><linearGradient id="lxStrokePF" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#1d4ed8"><animate attributeName="stop-color" values="#1d4ed8;#e2e8f0;#1d4ed8" dur="5s" repeatCount="indefinite"/></stop><stop offset="40%" stopColor="#94a3b8"><animate attributeName="stop-color" values="#94a3b8;#2563eb;#94a3b8" dur="5s" repeatCount="indefinite"/></stop><stop offset="70%" stopColor="#e2e8f0"><animate attributeName="stop-color" values="#e2e8f0;#1d4ed8;#e2e8f0" dur="5s" repeatCount="indefinite"/></stop><stop offset="100%" stopColor="#1d4ed8"><animate attributeName="stop-color" values="#1d4ed8;#e2e8f0;#1d4ed8" dur="5s" repeatCount="indefinite"/></stop></linearGradient></defs>
                  <text x="50%" y="52%" textAnchor="middle" dominantBaseline="central" fontFamily="'Rajdhani','Orbitron',sans-serif" fontWeight="700" fontSize="118" letterSpacing="16" fill="#ffffff" stroke="url(#lxStrokePF)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" style={{paintOrder:'stroke'}}>LIBIX</text>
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
          <SectionHeader
            title={<>Produk & Proyek <span className="text-blue-400 [-webkit-text-stroke:0.8px_#94a3b8]">LIBIX</span></>}
            subtitle="Koleksi produk digital dan proyek yang telah kami kembangkan untuk berbagai kebutuhan bisnis dan kehidupan sehari-hari."
          />

          {/* Filter — tab datar dengan garis glow, tanpa pill */}
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 mb-16" role="tablist">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`pb-2 text-sm md:text-base font-bold tracking-wide border-b-2 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 ${
                    active
                      ? 'text-cyan-400 border-cyan-400 shadow-[0_6px_10px_-6px_#22d3ee]'
                      : 'text-slate-400 border-transparent hover:text-white'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Grid produk — tanpa card, tiap produk berupa blok border-l */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
            {filteredProducts.map((product) => (
              <article key={product.id} className="group border-l-2 border-cyan-400 pl-6 flex flex-col">
                <div className="flex items-center gap-4 mb-5">
                  <ProductLogo src={product.logo} name={product.name} mascot={product.mascot} />
                  <div className="min-w-0">
                    <h3 className="text-2xl font-bold text-white tracking-wide group-hover:text-cyan-400 transition-colors duration-200 break-words">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-3 mt-1">
                      <StatusLabel status={product.status} />
                      <span className="text-xs text-slate-500 font-semibold tabular-nums">{product.year}</span>
                    </div>
                  </div>
                </div>

                <p className="text-slate-300 leading-relaxed text-justify hyphens-auto mb-5">
                  {product.desc}
                </p>

                {product.link && (
                  <a
                    href={product.link}
                    target={product.link.startsWith('http') ? '_blank' : '_self'}
                    rel={product.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group/link mt-auto w-fit inline-flex items-center gap-3 text-cyan-400 text-sm font-bold hover:text-white transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                  >
                    {product.link.endsWith('.apk') ? 'Download APK' : 'Kunjungi'}
                    <i className="fas fa-arrow-right text-xs group-hover/link:translate-x-1 transition-transform duration-200"></i>
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* KLIEN & TESTIMONI */}
      <section className="py-28 bg-[#070b14] border-b border-cyan-500/10">
        <div className="container mx-auto px-6 max-w-6xl">
          <SectionHeader
            label="Klien Kami"
            title={<>Dipercaya oleh <span className="text-blue-400 [-webkit-text-stroke:0.8px_#94a3b8]">Berbagai Bisnis</span></>}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16">
            {clients.map((client) => (
              <article key={client.name} className="group border-l-2 border-cyan-400 pl-6">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <h3 className="text-2xl font-bold text-white tracking-wide">{client.name}</h3>
                    <p className="text-sm text-slate-400 mt-1">{client.industry}{client.year ? ` • ${client.year}` : ''}</p>
                  </div>
                  <div className="flex gap-1 text-cyan-400 drop-shadow-[0_0_6px_rgba(34,211,238,0.7)] flex-shrink-0 mt-1" aria-label="5 / 5">
                    {[...Array(5)].map((_, idx) => (
                      <i key={idx} className="fas fa-star text-xs" aria-hidden="true"></i>
                    ))}
                  </div>
                </div>

                <p className="text-xs text-slate-400 mb-1">Project</p>
                <p className="text-cyan-400 font-bold mb-5">{client.project}</p>

                {client.testimonial && (
                  <p className="text-slate-300 leading-relaxed italic text-justify hyphens-auto">
                    “{client.testimonial}”
                  </p>
                )}

                {client.image && (
                  <div className="mt-6" style={{ filter: 'drop-shadow(0 0 8px rgba(29,78,216,0.4))' }}>
                    <div className="bg-slate-900" style={{ clipPath: CHAMFER_SM }}>
                      <img
                        src={client.image}
                        alt={`Review ${client.name}`}
                        className="w-full h-32 object-cover object-top opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                        onError={(e) => { e.currentTarget.parentElement.parentElement.style.display = 'none'; }}
                      />
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 bg-[#0a0f1d]">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-5 leading-tight text-white">
              Punya Ide Proyek? <span className="text-blue-400 [-webkit-text-stroke:0.8px_#94a3b8]">Mari Wujudkan!</span>
            </h2>
            <div className="w-12 h-1 bg-cyan-400 rounded-full mb-6 shadow-[0_0_10px_#22d3ee]"></div>
            <p className="text-slate-400 max-w-2xl leading-relaxed text-justify hyphens-auto mb-10">
              Kami siap membantu mewujudkan ide digital Anda menjadi produk nyata yang berkualitas dan optimal.
            </p>
            <ChamferLink
              href="https://wa.me/6285797574754?text=Halo%20LIBIX!%20Saya%20tertarik%20untuk%20diskusi%20proyek."
              icon="fab fa-whatsapp"
            >
              Konsultasi Gratis
            </ChamferLink>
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