import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from './layouts/Navbar';
import Footer from './layouts/Footer';
import Wa from './layouts/Wa';
import Robot1 from './layouts/Robot1';
import Robot2 from './layouts/Robot2';

// Parse <0>text</0> menjadi <strong className="text-cyan-300">text</strong>
function richText(str) {
  return str.split(/(<0>.*?<\/0>)/g).map((part, i) => {
    const match = part.match(/^<0>(.*)<\/0>$/);
    return match ? <strong key={i} className="text-cyan-300">{match[1]}</strong> : part;
  });
}

// Countdown ke 20 November 2026
function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = React.useState(() => calcTime(targetDate));

  function calcTime(target) {
    const diff = new Date(target) - new Date();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
      expired: false,
    };
  }

  React.useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calcTime(targetDate)), 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return timeLeft;
}

function CountdownBox({ value, label }) {
  return (
    <div className="flex flex-col items-center min-w-[60px]">
      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-slate-900/80 border border-cyan-400/60 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.3)] mb-1">
        <span className="text-2xl sm:text-3xl font-extrabold text-cyan-300 tabular-nums">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">{label}</span>
    </div>
  );
}

export default function PartnershipPortofolio() {
  const { t } = useTranslation();
  const countdown = useCountdown('2026-11-20T23:59:59');
  const [openFaq, setOpenFaq] = useState(null);

  const p = (key) => t(`partnership.page.${key}`);

  const terms = [
    { icon: 'fas fa-globe-asia',     _title: 'Domain Fleksibel',          _title_en: 'Flexible Domain',           _desc: 'Gunakan domain sendiri atau domain default gratis .libix.tech, pilihan ada di tangan Anda.',                                                                             _desc_en: 'Use your own domain or the free default .libix.tech domain, the choice is yours.' },
    { icon: 'fas fa-paint-brush',    _title: '2x Revisi Tampilan',         _title_en: '2x Design Revisions',       _desc: 'Tampilan website bisa request sesuai keinginan, dengan maksimal 2 kali revisi desain.',                                                                              _desc_en: 'Website appearance can be requested as desired, with a maximum of 2 design revisions.' },
    { icon: 'fas fa-palette',        _title: 'Tema Warna Bebas',           _title_en: 'Free Color Theme',          _desc: 'Pilih warna sesuai identitas merek bisnis Anda, tidak ada batasan tema.',                                                                                          _desc_en: 'Choose colors that match your brand identity, no theme restrictions.' },
    { icon: 'fas fa-copyright',      _title: 'Copyright Bersama',          _title_en: 'Shared Copyright',          _desc: 'Footer website menggunakan format: Nama Bisnis Anda by Libix Technology.',                                                                                       _desc_en: 'Website footer uses the format: Your Business Name by Libix Technology.' },
    { icon: 'fas fa-file-signature', _title: 'Surat Kontrak Digital',      _title_en: 'Digital Contract',          _desc: 'Partner mendapatkan surat kontrak kerja sama digital resmi untuk masa 1 tahun dan wajib menandatanganinya.',                                                      _desc_en: 'Partners receive an official 1-year digital partnership contract and must sign it.' },
    { icon: 'fas fa-shield-alt',     _title: 'Sebagian Hak Cipta',         _title_en: 'Partial Copyright',         _desc: 'Partner mendapatkan sebagian hak cipta dari website dan akses ke dashboard admin website tersebut.',                                                               _desc_en: 'Partners receive partial copyright of the website and access to the admin dashboard.' },
    { icon: 'fas fa-calendar-week',  _title: 'Pengerjaan Maks. 1 Minggu',  _title_en: 'Max 1 Week Delivery',       _desc: 'Website selesai dalam waktu maksimal 1 minggu sejak semua data bisnis dan kontrak diserahkan.',                                                                    _desc_en: 'Website is completed within a maximum of 1 week after all business data and the contract are submitted.' },
    { icon: 'fas fa-database',       _title: 'Catatan Penting',            _title_en: 'Important Note',            _desc: 'Tidak ada backup data, partner tidak mendapatkan source code selama masa kontrak gratis berlangsung.',                                                             _desc_en: 'No data backup, partners do not receive the source code during the free contract period.' },
  ];

  const requirements = [
    {
      icon: 'fas fa-store',
      _title: 'Skala Bisnis',
      _title_en: 'Business Scale',
      _desc: 'Khusus UMKM dan usaha kecil-menengah: warung, coffee shop, toko baju, toko grosir, bengkel, laundry, salon, dll. Tidak menerima bisnis skala korporasi atau enterprise.',
      _desc_en: 'For SMEs and small-to-medium businesses only: food stalls, coffee shops, clothing stores, wholesale stores, workshops, laundry, salons, etc. Corporate or enterprise-scale businesses are not accepted.',
    },
    {
      icon: 'fas fa-id-card',
      _title: 'Data Bisnis',
      _title_en: 'Business Data',
      _desc: 'Logo (bila ada), nama bisnis, NIB (bila ada), produk/layanan yang dijual, range harga, foto dokumentasi bisnis, dan alamat bisnis lengkap.',
      _desc_en: 'Logo (if any), business name, business license (if any), products/services sold, price range, business documentation photos, and full business address.',
    },
    {
      icon: 'fas fa-user-circle',
      _title: 'Data Owner',
      _title_en: 'Owner Data',
      _desc: 'Nama lengkap, nomor WhatsApp aktif, email, domisili (kabupaten/kota, provinsi, negara), dan tanda tangan digital (foto tanda tangan di atas kertas putih).',
      _desc_en: 'Full name, active WhatsApp number, email, domicile (city/district, province, country), and digital signature (photo of signature on white paper).',
    },
    {
      icon: 'fas fa-map-pin',
      _title: 'Zona Bisnis',
      _title_en: 'Business Zone',
      _desc: 'Tidak ada batasan wilayah. Bisnis dari seluruh dunia dapat mendaftar program ini.',
      _desc_en: 'No geographic restrictions. Businesses from anywhere in the world can register for this program.',
    },
  ];

  const extensionPerks = [
    { icon: 'fas fa-code',          _text: 'Source code website milik penuh Anda',          _text_en: 'Full website source code ownership' },
    { icon: 'fas fa-file-contract', _text: 'Dokumen hak cipta / serah terima web',           _text_en: 'Copyright / website handover document' },
    { icon: 'fas fa-database',      _text: 'Database website',                               _text_en: 'Website database' },
    { icon: 'fas fa-tshirt',        _text: 'Kaos T-Shirt eksklusif Libix Technology',        _text_en: 'Exclusive Libix Technology T-Shirt' },
    { icon: 'fas fa-certificate',   _text: 'Sertifikat partnership fisik & digital',          _text_en: 'Physical & digital partnership certificate' },
    { icon: 'fas fa-id-badge',      _text: 'Kartu partnership fisik & digital',              _text_en: 'Physical & digital partnership card' },
    { icon: 'fas fa-server',        _text: 'Domain gratis + shared hosting gratis 3 bulan',  _text_en: 'Free domain + 3 months free shared hosting' },
    { icon: 'fas fa-sync-alt',      _text: 'Gratis 5x revisi setelah perpanjangan',          _text_en: 'Free 5x revisions after extension' },
  ];

  const faqs = [
    {
      _q: 'Apakah program ini benar-benar 100% GRATIS?',
      _q_en: 'Is this program truly 100% FREE?',
      _a: 'Ya, 100% gratis selama masa kontrak 1 tahun. Tidak ada biaya tersembunyi, tidak ada biaya langganan, tidak ada biaya server, semuanya ditanggung Libix Technology.',
      _a_en: 'Yes, 100% free for the 1-year contract period. No hidden fees, no subscription fees, no server costs, everything is covered by Libix Technology.',
    },
    {
      _q: 'Apa bedanya landing page dengan website e-commerce?',
      _q_en: 'What is the difference between a landing page and an e-commerce website?',
      _a: 'Landing page menampilkan informasi bisnis: profil usaha, produk/layanan, harga, foto, kontak, dan lokasi. Website ini tidak memiliki fitur keranjang belanja, pembayaran online, atau manajemen stok. Tujuannya adalah membantu calon pelanggan menemukan dan mengenal bisnis Anda secara online.',
      _a_en: 'A landing page displays business information: business profile, products/services, pricing, photos, contact, and location. It does not have shopping cart, online payment, or stock management features. Its goal is to help potential customers find and get to know your business online.',
    },
    {
      _q: 'Mengapa slot hanya 4?',
      _q_en: 'Why are there only 4 slots?',
      _a: 'Slot dibatasi 4 agar tim Libix Technology bisa memberikan perhatian dan kualitas maksimal untuk setiap mitra. Program ini adalah inisiatif kolaborasi nyata, bukan program massal.',
      _a_en: 'Slots are limited to 4 so the Libix Technology team can give maximum attention and quality to each partner. This is a genuine collaboration initiative, not a mass program.',
    },
    {
      _q: 'Kapan batas pendaftaran program ini?',
      _q_en: 'When does registration for this program close?',
      _a: 'Program ini akan ditutup pada 20 November 2026 atau lebih cepat jika keempat slot sudah terisi penuh.',
      _a_en: 'This program will close on November 20, 2026, or earlier if all four slots are filled.',
    },
    {
      _q: 'Setelah 1 tahun, apakah website langsung dihapus?',
      _q_en: 'After 1 year, is the website immediately deleted?',
      _a: 'Tidak langsung dihapus. Anda akan dihubungi lebih dulu oleh tim Libix Technology mengenai opsi perpanjangan (pembelian website) dengan biaya yang disesuaikan dengan budget Anda.',
      _a_en: 'Not immediately deleted. You will first be contacted by the Libix Technology team regarding extension options (website purchase) with costs adjusted to your budget.',
    },
    {
      _q: 'Berapa biaya jika ingin membeli (perpanjang kontrak) website-nya?',
      _q_en: 'How much does it cost to purchase (extend the contract of) the website?',
      _a: 'Biaya bersifat dinamis dan disesuaikan dengan budget mitra, tidak ada angka tetap. Tim Libix akan berdiskusi dan mengambil jalan tengah yang saling menguntungkan.',
      _a_en: 'The cost is dynamic and adjusted to the partner\'s budget, there is no fixed amount. The Libix team will discuss and find a mutually beneficial middle ground.',
    },
    {
      _q: 'Apakah bisa request teknologi yang digunakan?',
      _q_en: 'Can I request the technology to be used?',
      _a: 'Tidak. Teknologi (framework, bahasa pemrograman, database, dll.) sepenuhnya ditentukan oleh tim Libix Technology sesuai kebutuhan proyek.',
      _a_en: 'No. The technology (framework, programming language, database, etc.) is entirely determined by the Libix Technology team based on project requirements.',
    },
    {
      _q: 'Bagaimana cara mendaftar?',
      _q_en: 'How do I register?',
      _a: 'Langsung hubungi Admin Libix Technology via WhatsApp atau kirim email ke support@libix.tech. Tim kami akan memandu proses selanjutnya.',
      _a_en: 'Directly contact the Libix Technology Admin via WhatsApp or send an email to support@libix.tech. Our team will guide you through the next steps.',
    },
  ];

  const isEn = t('tentang.label') === 'About';

  const flowSteps = [
    { step: '01', titleKey: 'flow_s1_title', descKey: 'flow_s1_desc', icon: 'fas fa-paper-plane', side: 'left' },
    { step: '02', titleKey: 'flow_s2_title', descKey: 'flow_s2_desc', icon: 'fas fa-file-upload', side: 'right' },
    { step: '03', titleKey: 'flow_s3_title', descKey: 'flow_s3_desc', icon: 'fas fa-user-check', side: 'left' },
    { step: '04', titleKey: 'flow_s4_title', descKey: 'flow_s4_desc', icon: 'fas fa-file-signature', side: 'right' },
    { step: '05', titleKey: 'flow_s5_title', descKey: 'flow_s5_desc', icon: 'fas fa-code', side: 'left' },
    { step: '06', titleKey: 'flow_s6_title', descKey: 'flow_s6_desc', icon: 'fas fa-globe', side: 'right' },
  ];

  const activeTerms = isEn ? termsEn : terms;

  return (
    <div className="font-sans bg-[#070b14] text-slate-100 min-h-screen selection:bg-cyan-500 selection:text-black">
      <Navbar />

      {/* ═══════════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden border-b border-cyan-500/10">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2032&auto=format&fit=crop')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#070b14]/92 via-[#070b14]/75 to-[#070b14]"></div>
        </div>

        <div
          className="absolute inset-0 z-[1] pointer-events-none opacity-10"
          style={{
            backgroundImage: 'linear-gradient(rgba(6,182,212,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.25) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        ></div>

        <div className="relative z-10 px-4 w-full max-w-5xl mx-auto text-center">
          <div
            className="relative bg-slate-900/70 backdrop-blur-md p-8 md:p-14 shadow-[0_0_50px_rgba(6,182,212,0.25)] border-y border-cyan-500/50"
            style={{ clipPath: 'polygon(40px 0, 100% 0, 100% calc(100% - 40px), calc(100% - 40px) 100%, 0 100%, 0 40px)' }}
          >
            <div className="absolute top-0 left-10 w-20 h-[2px] bg-cyan-400 shadow-[0_0_10px_#22d3ee]"></div>
            <div className="absolute bottom-0 right-10 w-20 h-[2px] bg-cyan-400 shadow-[0_0_10px_#22d3ee]"></div>

            <style>{`
              @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&display=swap');
              @keyframes cyberGradient {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
              }
              .animate-cyber-text { background-size: 200% 200%; animation: cyberGradient 6s ease infinite; }
            `}</style>

            <div className="inline-flex flex-col items-center mb-4">
              <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{p('hero_label')}</span>
              <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M 0 0 L 20 8 L 40 0" />
              </svg>
            </div>

            <h1
              className="animate-cyber-text text-3xl sm:text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-400 to-fuchsia-500 mb-4 tracking-widest drop-shadow-[0_0_25px_rgba(34,211,238,0.8)] py-2 leading-tight [-webkit-text-stroke:1px_rgba(255,255,255,0.7)] sm:[-webkit-text-stroke:1.5px_rgba(255,255,255,0.8)]"
              style={{ fontFamily: "'Orbitron', sans-serif", fontWeight: 900 }}
            >
              LIBIX TECHNOLOGY
            </h1>

            <p className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white mb-8 tracking-wide">
              {p('hero_title_pre')}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
                {p('hero_title_highlight')}
              </span>
              {p('hero_title_post')}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/6285797574754?text=Halo%20Admin%20Libix!%20Saya%20tertarik%20dengan%20Program%20Partnership%20Website%20GRATIS%20untuk%20UMKM.%20Boleh%20info%20lebih%20lanjut%3F"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-white font-bold px-8 py-4 rounded-full shadow-[0_0_25px_rgba(52,211,153,0.4)] transition-all duration-300 hover:-translate-y-0.5 text-base"
              >
                <i className="fab fa-whatsapp text-xl"></i>
                {p('hero_cta_wa')}
              </a>
              <a
                href="#detail-program"
                className="inline-flex items-center gap-2 text-cyan-400 border border-cyan-400/40 hover:border-cyan-400 hover:bg-cyan-500/10 font-semibold px-7 py-4 rounded-full transition-all duration-300 text-sm"
              >
                <i className="fas fa-info-circle"></i>
                {p('hero_cta_detail')}
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full z-20">
          <div className="h-[2px] w-full bg-cyan-400 shadow-[0_0_15px_#06b6d4,0_0_30px_#06b6d4]"></div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          COUNTDOWN BANNER
      ═══════════════════════════════════════════════ */}
      <section className="py-12 bg-[#0a0f1d] border-b border-cyan-500/10 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #06b6d4 0%, transparent 70%)' }}></div>
        <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
          <p className="text-slate-400 text-sm font-semibold uppercase tracking-widest mb-2">{p('countdown_label')}</p>
          <h2 className="text-xl md:text-2xl font-extrabold text-white mb-6">
            <span className="text-fuchsia-400">{p('countdown_title')}</span>
            {' '}{p('countdown_subtitle')}
          </h2>
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <CountdownBox value={countdown.days} label={p('countdown_hari')} />
            <span className="text-2xl font-bold text-cyan-400 mb-4">:</span>
            <CountdownBox value={countdown.hours} label={p('countdown_jam')} />
            <span className="text-2xl font-bold text-cyan-400 mb-4">:</span>
            <CountdownBox value={countdown.minutes} label={p('countdown_menit')} />
            <span className="text-2xl font-bold text-cyan-400 mb-4">:</span>
            <CountdownBox value={countdown.seconds} label={p('countdown_detik')} />
          </div>
          {countdown.expired && (
            <p className="mt-4 text-fuchsia-400 font-bold text-lg">{p('countdown_expired')}</p>
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          TENTANG PROGRAM
      ═══════════════════════════════════════════════ */}
      <section id="detail-program" className="py-24 bg-[#070b14] border-b border-cyan-500/10">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <div className="inline-flex flex-col items-center mb-3">
              <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{p('about_label')}</span>
              <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M 0 0 L 20 8 L 40 0" />
              </svg>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
              {p('about_title_pre')}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
                {p('about_title_highlight')}
              </span>
            </h2>
            <div className="w-12 h-1 bg-cyan-400 rounded-full mx-auto mb-6 shadow-[0_0_10px_#22d3ee]"></div>
            <p className="text-slate-400 max-w-3xl mx-auto leading-relaxed text-base md:text-lg text-justify hyphens-auto">
              {richText(p('about_desc'))}
            </p>
          </div>

          <div className="relative p-8 md:p-10">
            <div className="absolute top-0 left-0 w-16 h-[2px] bg-cyan-400 shadow-[0_0_10px_#22d3ee]"></div>
            <div className="absolute top-0 left-0 w-[2px] h-16 bg-cyan-400 shadow-[0_0_10px_#22d3ee]"></div>
            <div className="absolute bottom-0 right-0 w-16 h-[2px] bg-cyan-400 shadow-[0_0_10px_#22d3ee]"></div>
            <div className="absolute bottom-0 right-0 w-[2px] h-16 bg-cyan-400 shadow-[0_0_10px_#22d3ee]"></div>

            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
              <i className="fas fa-bullhorn text-cyan-400"></i>
              {p('about_list_title')}
            </h3>
            <ul className="space-y-4">
              {Array.from({ length: 10 }, (_, i) => p(`about_list_${i + 1}`)).map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 text-cyan-400 drop-shadow-[0_0_6px_rgba(34,211,238,0.8)] whitespace-nowrap font-bold">&lt;-&gt;</span>
                  <span className="text-slate-300 text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          SLOT TERSEDIA
      ═══════════════════════════════════════════════ */}
      <section className="py-24 bg-[#0a0f1d] border-b border-cyan-500/10 relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-fuchsia-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="container mx-auto px-6 max-w-5xl relative z-10">
          <div className="text-center mb-14">
            <div className="inline-flex flex-col items-center mb-3">
              <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{p('slot_label')}</span>
              <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M 0 0 L 20 8 L 40 0" />
              </svg>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
              {p('slot_title_pre')}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
                {p('slot_title_highlight')}
              </span>
            </h2>
            <div className="w-12 h-1 bg-cyan-400 rounded-full mx-auto mb-4 shadow-[0_0_10px_#22d3ee]"></div>
            <p className="text-slate-400 max-w-lg mx-auto text-sm leading-relaxed">
              {richText(p('slot_desc'))}
            </p>
          </div>

          <div className="flex justify-center">
            <div className="inline-flex items-center gap-4 bg-slate-900/60 border border-cyan-500/30 hover:border-cyan-400 rounded-2xl px-8 py-5 shadow-[0_0_25px_rgba(6,182,212,0.15)] transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-400/40 flex items-center justify-center">
                <i className="fas fa-handshake text-cyan-400 text-xl"></i>
              </div>
              <span className="text-xl font-extrabold text-white tracking-widest">{p('slot_available')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          KETENTUAN
      ═══════════════════════════════════════════════ */}
      <section className="py-24 bg-[#070b14] border-b border-cyan-500/10">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-14">
            <div className="inline-flex flex-col items-center mb-3">
              <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{p('terms_label')}</span>
              <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M 0 0 L 20 8 L 40 0" />
              </svg>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
              {p('terms_title_pre')}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
                {p('terms_title_highlight')}
              </span>
            </h2>
            <div className="w-12 h-1 bg-cyan-400 rounded-full mx-auto mb-4 shadow-[0_0_10px_#22d3ee]"></div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {terms.map((term, i) => (
              <div
                key={i}
                className="bg-slate-900/50 border border-slate-800 hover:border-fuchsia-500/40 rounded-2xl p-5 transition-all duration-300 hover:shadow-[0_0_20px_rgba(217,70,239,0.1)] group"
              >
                <div className="w-10 h-10 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/30 flex items-center justify-center mb-4 group-hover:bg-fuchsia-500/20 transition-all">
                  <i className={`${term.icon} text-fuchsia-400 text-sm`}></i>
                </div>
                <h4 className="font-bold text-white text-sm mb-2">{isEn ? term._title_en : term._title}</h4>
                <p className="text-slate-400 text-xs leading-relaxed">{isEn ? term._desc_en : term._desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-slate-900/60 border border-cyan-500/20 rounded-2xl p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-5">
              <div className="flex-shrink-0 w-12 h-12 bg-cyan-500/10 border border-cyan-500/30 rounded-xl flex items-center justify-center">
                <i className="fas fa-copyright text-cyan-400 text-lg"></i>
              </div>
              <div>
                <h4 className="font-bold text-white mb-2">{p('copyright_title')}</h4>
                <div className="flex flex-wrap gap-3">
                  <span className="bg-slate-800 border border-cyan-500/20 text-slate-300 text-sm px-4 py-2 rounded-lg font-mono">
                    Toko Sembako Mang Oleh <span className="text-cyan-400">by Libix Technology</span>
                  </span>
                  <span className="bg-slate-800 border border-cyan-500/20 text-slate-300 text-sm px-4 py-2 rounded-lg font-mono">
                    Warung Kopi Bu Sari <span className="text-cyan-400">by Libix Technology</span>
                  </span>
                </div>
                <p className="text-slate-500 text-xs mt-2">{p('copyright_note')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          PERSYARATAN
      ═══════════════════════════════════════════════ */}
      <section className="py-24 bg-[#0a0f1d] border-b border-cyan-500/10">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-14">
            <div className="inline-flex flex-col items-center mb-3">
              <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{p('req_label')}</span>
              <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M 0 0 L 20 8 L 40 0" />
              </svg>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
              {p('req_title_pre')}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
                {p('req_title_highlight')}
              </span>
            </h2>
            <div className="w-12 h-1 bg-cyan-400 rounded-full mx-auto mb-4 shadow-[0_0_10px_#22d3ee]"></div>
            <p className="text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">{p('req_desc')}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-10">
            {requirements.map((r, i) => (
              <div key={i} className="flex gap-5 bg-slate-900/50 border border-slate-800 hover:border-cyan-500/30 rounded-2xl p-6 transition-all duration-300 group">
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center group-hover:bg-cyan-500/20 transition-all">
                  <i className={`${r.icon} text-cyan-400`}></i>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2">{isEn ? r._title_en : r._title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{isEn ? r._desc_en : r._desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-slate-900/80 to-cyan-950/20 border border-cyan-500/20 rounded-2xl p-7 md:p-8">
            <h4 className="font-bold text-white mb-5 flex items-center gap-3">
              <i className="fas fa-check-circle text-emerald-400"></i>
              {p('req_accepted_title')}
            </h4>
            <div className="flex flex-wrap gap-2.5">
              {[
                'UMKM', 'Coffee Shop', 'Toko Baju', 'Toko Grosir', 'Warung Makan',
                'Bengkel Motor', 'Salon & Barber', 'Laundry', 'Toko Online',
                'Jasa Fotografi', 'Klinik Kecil', 'Percetakan', 'Toko Sembako',
                'Rental Kendaraan', 'Usaha Catering', 'Apotek', 'Konveksi',
              ].map((b, i) => (
                <span key={i} className="text-xs font-semibold text-emerald-300 bg-emerald-400/10 border border-emerald-400/30 rounded-full px-3 py-1.5 hover:bg-emerald-400/20 transition-colors">
                  {b}
                </span>
              ))}
            </div>
            <div className="mt-5 pt-5 border-t border-slate-800/60">
              <h4 className="font-bold text-white mb-3 flex items-center gap-3">
                <i className="fas fa-times-circle text-red-400"></i>
                {p('req_rejected_title')}
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {['Korporasi / Enterprise', 'Multi-National Company', 'Perusahaan Publik (Tbk)', 'Franchise Nasional Besar'].map((b, i) => (
                  <span key={i} className="text-xs font-semibold text-red-400 bg-red-400/10 border border-red-400/30 rounded-full px-3 py-1.5">
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          ALUR PENDAFTARAN
      ═══════════════════════════════════════════════ */}
      <section className="py-24 bg-[#070b14] border-b border-cyan-500/10">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-14">
            <div className="inline-flex flex-col items-center mb-3">
              <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{p('flow_label')}</span>
              <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M 0 0 L 20 8 L 40 0" />
              </svg>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
              {p('flow_title_pre')}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
                {p('flow_title_highlight')}
              </span>
            </h2>
            <div className="w-12 h-1 bg-cyan-400 rounded-full mx-auto mb-4 shadow-[0_0_10px_#22d3ee]"></div>
          </div>

          <div className="relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-400 via-fuchsia-500 to-cyan-400 shadow-[0_0_10px_#22d3ee] md:-translate-x-px"></div>
            <div className="space-y-10">
              {flowSteps.map((s, i) => (
                <div key={i} className={`relative flex items-start gap-6 md:gap-0 ${s.side === 'right' ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                  <div className={`ml-16 md:ml-0 flex-1 ${s.side === 'right' ? 'md:pl-12' : 'md:pr-12'}`}>
                    <div className={`bg-slate-900/60 border border-cyan-500/20 hover:border-cyan-400/40 rounded-2xl p-6 transition-all duration-300 ${s.side === 'right' ? 'md:text-left' : 'md:text-right'}`}>
                      <span className="text-xs font-extrabold text-cyan-400/60 tracking-widest uppercase mb-1 block">{p('flow_step')} {s.step}</span>
                      <h4 className="font-bold text-white text-base mb-2 flex items-center gap-2 flex-wrap">
                        <i className={`${s.icon} text-cyan-400 text-sm`}></i>
                        {p(s.titleKey)}
                      </h4>
                      <p className="text-slate-400 text-sm leading-relaxed text-left">{p(s.descKey)}</p>
                    </div>
                  </div>
                  <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-4 w-5 h-5 rounded-full bg-[#070b14] border-2 border-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.8)] z-10"></div>
                  <div className="hidden md:block flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          OPSI PERPANJANGAN KONTRAK
      ═══════════════════════════════════════════════ */}
      <section className="py-24 bg-[#0a0f1d] border-b border-cyan-500/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-fuchsia-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="container mx-auto px-6 max-w-5xl relative z-10">
          <div className="text-center mb-14">
            <div className="inline-flex flex-col items-center mb-3">
              <span className="text-fuchsia-400 text-xs font-bold tracking-widest uppercase">{p('ext_label')}</span>
              <svg className="w-12 h-2 text-fuchsia-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M 0 0 L 20 8 L 40 0" />
              </svg>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
              {p('ext_title_pre')}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400">
                {p('ext_title_highlight')}
              </span>
            </h2>
            <div className="w-12 h-1 bg-fuchsia-400 rounded-full mx-auto mb-4 shadow-[0_0_10px_#d946ef]"></div>
            <p className="text-slate-300 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
              {richText(p('ext_desc'))}
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-900/80 via-slate-900/70 to-fuchsia-950/20 border border-fuchsia-500/30 rounded-3xl p-8 md:p-10 shadow-[0_0_40px_rgba(217,70,239,0.1)]">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-1">
                <h4 className="font-bold text-white text-lg mb-6 flex items-center gap-3">
                  <i className="fas fa-gift text-fuchsia-400"></i>
                  {p('ext_list_title')}
                </h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {extensionPerks.map((perk, i) => (
                    <div key={i} className="flex items-center gap-3 bg-slate-900/60 border border-slate-800/60 rounded-xl p-3.5">
                      <div className="w-8 h-8 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/30 flex items-center justify-center flex-shrink-0">
                        <i className={`${perk.icon} text-fuchsia-400 text-xs`}></i>
                      </div>
                      <span className="text-slate-300 text-sm">{isEn ? perk._text_en : perk._text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="md:w-72 bg-slate-900/80 border border-fuchsia-500/30 rounded-2xl p-6 flex flex-col gap-4">
                <div className="text-center">
                  <i className="fas fa-coins text-fuchsia-400 text-3xl mb-3"></i>
                  <h4 className="font-bold text-white text-base mb-1">{p('ext_price_title')}</h4>
                  <p className="text-fuchsia-400 font-extrabold text-xl">{p('ext_price_value')}</p>
                  <p className="text-slate-400 text-xs mt-2 leading-relaxed">{p('ext_price_note')}</p>
                </div>
                <div className="border-t border-slate-800 pt-4">
                  <p className="text-xs text-slate-500 text-center leading-relaxed">{p('ext_price_note2')}</p>
                </div>
                <a
                  href="https://wa.me/6285797574754?text=Halo%20Admin%20Libix!%20Saya%20ingin%20tahu%20lebih%20lanjut%20tentang%20opsi%20perpanjangan%20kontrak%20Program%20Partnership."
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-fuchsia-500 to-purple-600 hover:from-fuchsia-400 hover:to-purple-500 text-white font-semibold py-3 rounded-xl shadow-[0_0_15px_rgba(217,70,239,0.3)] transition-all duration-300 text-sm"
                >
                  <i className="fab fa-whatsapp"></i>
                  {p('ext_cta')}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FAQ
      ═══════════════════════════════════════════════ */}
      <section className="py-24 bg-[#070b14] border-b border-cyan-500/10">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-14">
            <div className="inline-flex flex-col items-center mb-3">
              <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">{p('faq_label')}</span>
              <svg className="w-12 h-2 text-cyan-400 mt-1" viewBox="0 0 40 10" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M 0 0 L 20 8 L 40 0" />
              </svg>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
              {p('faq_title_pre')}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
                {p('faq_title_highlight')}
              </span>
            </h2>
            <div className="w-12 h-1 bg-cyan-400 rounded-full mx-auto shadow-[0_0_10px_#22d3ee]"></div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={i}
                  className={`bg-slate-900/60 border backdrop-blur-md rounded-2xl transition-all duration-300 overflow-hidden ${isOpen ? 'border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.15)]' : 'border-cyan-500/20 hover:border-cyan-500/40'}`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full p-6 text-left flex justify-between items-center gap-4 focus:outline-none"
                  >
                    <span className="font-bold text-sm md:text-base text-white flex items-center gap-3">
                      <i className="fas fa-question-circle text-cyan-400 text-lg flex-shrink-0"></i>
                      {isEn ? faq._q_en : faq._q}
                    </span>
                    <span className={`w-8 h-8 rounded-full bg-slate-800 border border-cyan-500/30 flex items-center justify-center text-cyan-400 transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180 bg-cyan-500/20' : ''}`}>
                      <i className="fas fa-chevron-down text-xs"></i>
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 border-t border-slate-800/80 text-slate-300 text-sm leading-relaxed">
                      {isEn ? faq._a_en : faq._a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          CTA FINAL
      ═══════════════════════════════════════════════ */}
      <section className="py-28 bg-[#0a0f1d] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(6,182,212,0.12) 0%, transparent 60%), radial-gradient(circle at 80% 40%, rgba(217,70,239,0.08) 0%, transparent 55%)' }} className="absolute inset-0"></div>
          <div
            className="absolute inset-0 opacity-10"
            style={{ backgroundImage: 'linear-gradient(rgba(6,182,212,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.15) 1px, transparent 1px)', backgroundSize: '50px 50px' }}
          ></div>
        </div>

        <div className="container mx-auto px-6 max-w-3xl text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-400/40 text-emerald-300 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            {p('cta_badge').replace('{days}', countdown.days)}
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
            {p('cta_title_pre')}<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-400 to-fuchsia-500">
              {p('cta_title_highlight')}
            </span>
          </h2>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-10 max-w-xl mx-auto">
            {richText(p('cta_desc'))}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <a
              href="https://wa.me/6285797574754?text=Halo%20Admin%20Libix!%20Saya%20tertarik%20dengan%20Program%20Partnership%20Website%20GRATIS%20untuk%20UMKM.%20Boleh%20info%20lebih%20lanjut%3F"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-white font-bold px-8 py-4 rounded-full shadow-[0_0_30px_rgba(52,211,153,0.5)] transition-all duration-300 hover:-translate-y-1 text-base"
            >
              <i className="fab fa-whatsapp text-xl"></i>
              {p('cta_wa')}
            </a>
            <a
              href="mailto:support@libix.tech?subject=Pendaftaran%20Program%20Partnership%20Website%20GRATIS&body=Halo%20Tim%20Libix%20Technology%2C%0A%0ASaya%20tertarik%20mendaftar%20Program%20Partnership%20Website%20GRATIS.%0A%0ANama%20Bisnis%3A%0ANama%20Owner%3A%0AJenis%20Bisnis%3A%0ANo.%20WhatsApp%3A%0A%0ATerima%20kasih."
              className="inline-flex items-center gap-2.5 border border-cyan-400/50 hover:border-cyan-400 hover:bg-cyan-500/10 text-cyan-300 font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:-translate-y-0.5 text-sm"
            >
              <i className="fas fa-envelope text-base"></i>
              {p('cta_email')}
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1.5"><i className="fas fa-envelope text-cyan-500"></i> support@libix.tech</span>
            <span className="hidden sm:block text-slate-700">|</span>
            <span className="flex items-center gap-1.5"><i className="fab fa-whatsapp text-emerald-500"></i> +62 858-5797-4754</span>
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
