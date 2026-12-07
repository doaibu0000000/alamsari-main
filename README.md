<div align="center">
  <img src="docs/logo.png" alt="Logo Lebak Alam Sari" width="88" height="88" />

  <h1>Lebak Alam Sari</h1>

  <p><strong>Wisata Kolam Renang Alami &amp; Camping Ground — Citepus, Ciater, Kabupaten Subang</strong></p>

  <p>
    Website profil resmi destinasi wisata keluarga <strong>Lebak Alam Sari</strong> berbasis web
    (<strong>React 19 + TypeScript + Vite 8 + Tailwind CSS 3</strong>) dengan latar hero video HD,
    animasi transisi <strong>Framer Motion</strong>, katalog fasilitas dan galeri wisata responsif,
    integrasi peta lokasi Google Maps, serta tautan reservasi langsung via WhatsApp dan media sosial.
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind%20CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Framer%20Motion-12-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
    <a href="https://www.alamsari.my.id"><img src="https://img.shields.io/badge/Website-alamsari.my.id-2E7D32?style=flat-square" alt="alamsari.my.id" /></a>
  </p>

  <p>
    <a href="#ringkasan-sistem">Ringkasan</a> &bull;
    <a href="#tampilan-aplikasi">Tampilan Aplikasi</a> &bull;
    <a href="#fitur--seksi-utama">Fitur Utama</a> &bull;
    <a href="#arsitektur--desain">Arsitektur &amp; Desain</a> &bull;
    <a href="#kustomisasi-konten--media">Kustomisasi Media</a> &bull;
    <a href="#struktur-proyek">Struktur Proyek</a> &bull;
    <a href="#instalasi--menjalankan-aplikasi">Instalasi</a>
  </p>
</div>

<p align="center">
  <img src="docs/screenshots/01-beranda-desktop.webp" alt="Tampilan Utama Website Lebak Alam Sari" width="100%" />
  <br />
  <sub><em>Tampilan Hero Video Lebak Alam Sari (<a href="https://www.alamsari.my.id">alamsari.my.id</a>) — Menampilkan panorama video alami destinasi wisata di Ciater, Subang</em></sub>
</p>

---

## Ringkasan Sistem

**Lebak Alam Sari** merupakan website resmi pengenalan wisata alam dan pemesanan informasi kunjungan untuk destinasi **Lebak Alam Sari** yang berlokasi di Kp. Citepus, Cibitung, Kecamatan Ciater, Kabupaten Subang, Jawa Barat.

Website dibangun sebagai *single-page application* (SPA) statis berkecepatan tinggi dengan konfigurasi konten terpusat di [`src/App.tsx`](src/App.tsx) dan folder media terstruktur pada `public/` untuk memudahkan pembaruan video latar, foto galeri, maupun detail kontak pengelola.

### Nilai Tambah Utama

- **Hero Video Alam Berputar Otomatis**: Bagian pembuka menyajikan video panorama lokasi (`/videos/alam-sari.mp4`) dengan fallback slideshow foto resolusi tinggi.
- **Informasi Destinasi & Fasilitas Jelas**: Mengulas keaslian sumber mata air pegunungan serta 8 sarana penunjang wisata (*Kolam Renang, Camping Ground, Kedai Kopi, Mushola, Toilet & Bilas, Area Parkir, Spot Foto, Area Bersantai*).
- **Galeri Interaktif & Peta Google Maps**: Grid galeri 8 foto responsif dengan efek *hover zoom* serta peta embed interaktif untuk mempermudah arah kedatangan pengunjung.
- **Integrasi Multi-Kanal Kontak**: Koneksi langsung ke **WhatsApp**, **Telepon**, **Email**, **TikTok**, **Instagram**, dan **Google Maps**.

---

## Tampilan Aplikasi

### Halaman Beranda — Desktop & Mobile

Antarmuka menyesuaikan ukuran layar dengan menu dropdown animatif khusus perangkat seluler serta scroll halus terkompensasi header.

<table>
  <tr>
    <th width="66%">Tampilan Desktop (1440px)</th>
    <th width="34%">Tampilan Mobile (390px)</th>
  </tr>
  <tr>
    <td valign="top">
      <img src="docs/screenshots/01-beranda-desktop.webp" alt="Tampilan Desktop Lebak Alam Sari" width="100%" />
    </td>
    <td valign="top">
      <img src="docs/screenshots/02-beranda-mobile.webp" alt="Tampilan Mobile Lebak Alam Sari" width="100%" />
    </td>
  </tr>
</table>

---

### Profil Destinasi & Fasilitas Unggulan

Seksi pengenalan destinasi berdampingan dengan foto kawasan kolam alami diikuti grid 8 kartu fasilitas wisata bernuansa hijau alami (`#2E7D32`).

<table>
  <tr>
    <th width="50%">Tentang Lebak Alam Sari</th>
    <th width="50%">Daftar 8 Fasilitas Unggulan</th>
  </tr>
  <tr>
    <td valign="top">
      <img src="docs/screenshots/03-tentang-alam-sari.webp" alt="Section Tentang Lebak Alam Sari" width="100%" />
    </td>
    <td valign="top">
      <img src="docs/screenshots/04-fasilitas-unggulan.webp" alt="Section Fasilitas Lebak Alam Sari" width="100%" />
    </td>
  </tr>
</table>

---

### Galeri Wisata & Lokasi Ciater

Menampilkan dokumentasi langsung kolam renang, area *camping*, kedai kopi, serta lokasi tersemat di Google Maps kawasan Citepus–Ciater, Subang.

<table>
  <tr>
    <th width="50%">Galeri Foto Wisata</th>
    <th width="50%">Peta Lokasi &amp; Alamat Lengkap</th>
  </tr>
  <tr>
    <td valign="top">
      <img src="docs/screenshots/05-galeri-wisata.webp" alt="Galeri Wisata Lebak Alam Sari" width="100%" />
    </td>
    <td valign="top">
      <img src="docs/screenshots/06-lokasi-peta-ciater.webp" alt="Peta Lokasi Lebak Alam Sari Ciater Subang" width="100%" />
    </td>
  </tr>
</table>

---

### Kontak Pengunjung & Footer Website

Menghadirkan 6 kartu kontak resmi dengan tautan langsung (*Alamat Maps, Telepon, Email, TikTok, Instagram, WhatsApp*) serta footer navigasi lengkap.

<table>
  <tr>
    <th width="50%">Hubungi Kami &amp; Media Sosial</th>
    <th width="50%">Footer &amp; Ringkasan Lokasi</th>
  </tr>
  <tr>
    <td valign="top">
      <img src="docs/screenshots/07-kontak-dan-sosmed.webp" alt="Kartu Kontak dan Media Sosial" width="100%" />
    </td>
    <td valign="top">
      <img src="docs/screenshots/08-footer-website.webp" alt="Footer Website Lebak Alam Sari" width="100%" />
    </td>
  </tr>
</table>

---

## Fitur & Seksi Utama

| Seksi / Anchor | Komponen & Isi |
| :--- | :--- |
| **Navbar Sticky** | Logo bundar **Lebak Alam Sari**, menu navigasi antar seksi (`#beranda`, `#tentang`, `#fasilitas`, `#galeri`, `#lokasi`, `#kontak`), tombol CTA *Hubungi Kami*, dan drawer mobile `AnimatePresence`. |
| **Hero (`#beranda`)** | Pemutar video otomatis `/videos/alam-sari.mp4` dengan dukungan fallback ke slideshow gambar `HERO_SLIDES`. |
| **Tentang Kami (`#tentang`)** | Foto panorama lokasi (`/images/hero/slide-3.jpg`) dan narasi wisata alam kolam renang pegunungan serta area kemah. |
| **Fasilitas (`#fasilitas`)** | 8 kartu interaktif berbasis `lucide-react` (*Kolam Renang, Camping Ground, Kedai Kopi, Mushola, Toilet & Bilas, Area Parkir, Spot Foto, Area Bersantai*). |
| **Galeri (`#galeri`)** | Grid foto beresponsif 1–4 kolom (`gallery-1.jpg` s/d `gallery-8.jpg`) lengkap dengan *hover overlay* kategori & judul. |
| **Lokasi (`#lokasi`)** | Embed Google Maps wilayah Lebak Alam Sari, Subang dan kartu alamat lengkap (`Kp. Citepus, Cibitung, Kec. Ciater`). |
| **Kontak (`#kontak`)** | 6 kartu tautan langsung menuju Google Maps, Telepon, Gmail, TikTok (`@lebak_alamsari`), Instagram (`@lebak_alamsari`), dan WhatsApp (`+62 831-6222-7911`). |

---

## Arsitektur & Desain

| Komponen | Teknologi / Implementasi |
| :--- | :--- |
| **Framework & Bundler** | React 19, TypeScript (~6.0), Vite 8 (`@vitejs/plugin-react`) |
| **Styling & Design System** | Tailwind CSS 3.4 + palet kustom (`nature-500: #2E7D32`, `nature-600: #1B5E20`, `pool-500: #2196F3`, `pool-600: #1976D2`) |
| **Tipografi** | Google Fonts — **Playfair Display** (heading) & **Poppins** (body UI) |
| **Animasi & Ikon** | Framer Motion 12 (`whileInView`, `AnimatePresence`) & Lucide React (`1.25`) + ikon SVG merek asli |
| **Linting & Build** | Oxlint (`oxlint`) + kompilasi produksi statis `tsc -b && vite build` |

---

## Kustomisasi Konten & Media

Proyek dilengkapi panduan terpisah langsung di dalam folder aset media serta konstanta data terpusat di [`src/App.tsx`](src/App.tsx):

| Target Pembaruan | Lokasi Berkas & Panduan |
| :--- | :--- |
| **Video Latar Hero** | Timpa file `public/videos/alam-sari.mp4` atau atur `HERO_SLIDES` di [`src/App.tsx`](src/App.tsx) (panduan di [`public/videos/README.md`](public/videos/README.md)). |
| **Gambar Slide Hero** | Kelola `public/images/hero/` & `HERO_SLIDES` (panduan di [`public/images/hero/README.md`](public/images/hero/README.md)). |
| **Foto Galeri Wisata** | Timpa/tambah `public/images/gallery/gallery-*.jpg` & sesuaikan `GALLERY_ITEMS` (panduan di [`public/images/gallery/README.md`](public/images/gallery/README.md)). |
| **Alamat, Peta & Kontak** | Ubah konstanta `CONTACT_INFO` dan tautan footer di [`src/App.tsx`](src/App.tsx). |

---

## Struktur Proyek

```text
alamsari-main/
├── public/
│   ├── logo.jpg                # Logo resmi Lebak Alam Sari
│   ├── images/
│   │   ├── hero/               # Aset gambar hero (slide-3.jpg & README panduan)
│   │   └── gallery/            # Aset foto galeri wisata (gallery-1..12.jpg & README panduan)
│   └── videos/
│       └── alam-sari.mp4       # Video latar utama hero & README panduan
├── docs/                       # Aset dokumentasi (logo.png & screenshots/*.webp)
├── src/
│   ├── App.tsx                 # Data konten, navigasi, seluruh section & footer website
│   ├── App.css                 # Gaya tambahan komponen
│   ├── index.css               # Konfigurasi Tailwind directives & gaya dasar
│   └── main.tsx                # Entry point React DOM
├── index.html                  # HTML utama beserta pemuatan font Playfair Display & Poppins
├── tailwind.config.js          # Konfigurasi tema warna nature/pool & font Poppins
├── vite.config.ts              # Konfigurasi Vite bundler
└── package.json                # Skrip dev/build/lint & daftar dependensi
```

---

## Instalasi & Menjalankan Aplikasi

### 1. Prasyarat

- **Node.js 20+** & **npm**

### 2. Pengaturan Lokal & Build

1. **Kloning repositori & pasang dependensi**
   ```bash
   git clone https://github.com/doaibu0000000/alamsari-main.git
   cd alamsari-main
   npm install
   ```

2. **Jalankan server pengembangan**
   ```bash
   npm run dev
   ```
   Akses situs secara lokal melalui URL yang ditampilkan Vite di terminal (bawaan: `http://localhost:5173`).

3. **Pemeriksaan kode & build produksi**
   ```bash
   # Jalankan linter (Oxlint)
   npm run lint

   # Bangun bundle statis siap publikasi ke folder dist/
   npm run build

   # Pratinjau hasil build produksi secara lokal
   npm run preview
   ```

Untuk publikasi ke server web/hosting statis, cukup sajikan seluruh isi folder hasil kompilasi **`dist/`**.

---

<p align="center">
  <sub><strong>Lebak Alam Sari</strong> &mdash; Wisata Kolam Renang Alami &amp; Camping Ground · Citepus, Ciater, Subang</sub>
</p>
