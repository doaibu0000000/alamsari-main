# 📁 Folder Gambar Hero Slideshow

Folder ini menyimpan gambar untuk **Hero Slideshow** di halaman utama website Lebak Alam Sari.

## 📋 Daftar File

| File | Slide | Deskripsi |
|------|-------|-----------|
| `slide-1.jpg` | Slide 1 | Kolam renang / sambutan utama |
| `slide-2.jpg` | Slide 2 | Area Camping Ground |
| `slide-3.jpg` | Slide 3 | Panorama alam / perbukitan |
| `slide-4.jpg` | Slide 4 | Kedai Kopi |

## ✏️ Cara GANTI Gambar

1. Siapkan foto baru (disarankan ukuran **1920x1080px** atau lebih besar, format `.jpg`)
2. Rename foto sesuai nama file yang ingin diganti, contoh: `slide-1.jpg`
3. Copy-paste ke folder ini, **timpa file lama**
4. Refresh browser atau jalankan ulang `npm run dev`

## 🗑️ Cara HAPUS Slide

1. Hapus file gambar dari folder ini (misal hapus `slide-4.jpg`)
2. Buka file `src/App.tsx`
3. Hapus objek slide yang bersangkutan dari array `HERO_SLIDES` (sekitar baris 36–65)

## ➕ Cara TAMBAH Slide Baru

1. Simpan foto baru di sini dengan nama `slide-5.jpg` (lanjutkan nomornya)
2. Buka `src/App.tsx` dan tambahkan objek baru ke `HERO_SLIDES`:
   ```js
   {
     image: '/images/hero/slide-5.jpg',
     title: 'Judul Slide',
     highlight: 'Teks Warna Hijau',
     subtitle: 'Deskripsi singkat tentang foto ini.',
   },
   ```

## ⚠️ Catatan
- Format yang didukung: `.jpg`, `.jpeg`, `.png`, `.webp`
- Ukuran file disarankan **di bawah 2MB** agar loading cepat
- Rasio gambar ideal: **16:9** (landscape)
