<div align="center">
  <img src="./public/libix-logo.png" alt="Logo LIBIX" width="120" />
  <h1>LIBIX — Website Resmi</h1>
  <p>Website perusahaan teknologi LIBIX untuk memperkenalkan layanan, produk, dan portofolio.</p>
  <p>
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19" /></a>
    <a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite 8" /></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" /></a>
    <a href="https://github.com/Libix-Technology/libix-web"><img src="https://img.shields.io/badge/LIBIX-Technology-0B1220?logo=github&logoColor=white" alt="LIBIX Technology" /></a>
  </p>
  <p>
    <a href="#tentang-proyek">Tentang</a> ·
    <a href="#fitur">Fitur</a> ·
    <a href="#teknologi">Teknologi</a> ·
    <a href="#mulai">Mulai</a> ·
    <a href="#halaman">Halaman</a>
  </p>
</div>

## Tentang proyek

Website ini adalah situs profil dan layanan **LIBIX**, startup teknologi yang berfokus pada pengembangan solusi perangkat lunak. Pengunjung dapat mengenal layanan, melihat informasi produk dan portofolio, serta menemukan informasi dukungan dan kebijakan.

Website dibuat sebagai Single Page Application (SPA) dengan React dan React Router. Konten tersedia dalam **Bahasa Indonesia dan Bahasa Inggris**; pilihan bahasa disesuaikan dengan preferensi tersimpan atau bahasa browser/lokasi pengunjung.

## Fitur

- Halaman utama untuk memperkenalkan LIBIX, layanan, blog, dan informasi biaya.
- Halaman layanan: SaaS, pengembangan web dan aplikasi, pemeliharaan, aplikasi dan game, serta AI.
- Halaman tentang, kemitraan dan portofolio, FAQ, kebijakan privasi, dan syarat dan ketentuan.
- Navigasi antarhalaman dan URL yang dilokalkan untuk Bahasa Indonesia dan Inggris.
- Tampilan responsif dengan komponen dan animasi antarmuka.

## Teknologi

| Teknologi | Kegunaan |
| --- | --- |
| [React 19](https://react.dev/) | Komponen dan antarmuka aplikasi |
| [Vite 8](https://vite.dev/) | Dev server dan proses build |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling antarmuka |
| [React Router](https://reactrouter.com/) | Routing halaman |
| [i18next](https://www.i18next.com/) dan [react-i18next](https://react.i18next.com/) | Terjemahan Bahasa Indonesia dan Inggris |

## Mulai

Pastikan Node.js dan npm tersedia, lalu jalankan:

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite di terminal.

### Perintah lain

```bash
npm run build    # Membuat build produksi di direktori dist/
npm run preview  # Menjalankan pratinjau build produksi
npm run lint     # Memeriksa kode dengan ESLint
```

## Struktur proyek

```text
src/
├── Product/       # Halaman detail layanan
├── assets/        # Aset dan logo proyek
├── i18n/          # Konfigurasi dan terjemahan ID/EN
├── layouts/       # Navbar, footer, dan komponen layout
├── App.jsx        # Aplikasi dan pemetaan halaman
└── routing.js     # Rute lokal dan bahasa Inggris
public/            # Aset statis yang disajikan langsung
```

## Halaman

| Halaman | Bahasa Indonesia | English |
| --- | --- | --- |
| Beranda | `/` | `/` |
| Tentang LIBIX | `/tentang-kami` | `/about-us` |
| FAQ | `/pertanyaan-umum` | `/frequently-asked-questions` |
| SaaS | `/aplikasi-langganan` | `/subscription-software` |
| Pengembangan web dan aplikasi | `/pengembangan-web-aplikasi` | `/web-app-development` |
| Pemeliharaan web dan aplikasi | `/pemeliharaan-web-aplikasi` | `/web-app-maintenance` |
| Aplikasi dan game | `/aplikasi-dan-game` | `/apps-and-games` |
| Kecerdasan buatan | `/kecerdasan-buatan` | `/artificial-intelligence` |
| Kemitraan dan portofolio | `/program-kemitraan` | `/partnership-program` |

Halaman kebijakan privasi dan syarat dan ketentuan juga tersedia dalam kedua bahasa.

## Bahasa

Terjemahan disimpan di `src/i18n/id.json` dan `src/i18n/en.json`. Untuk memperbarui teks antarmuka, sesuaikan key terjemahan di kedua file tersebut.

---

<div align="center">
  Dibuat dengan React, Vite, dan <strong>LIBIX</strong>.
</div>
