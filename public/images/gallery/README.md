# 📁 Folder Gambar Galeri

Folder ini menyimpan gambar untuk **Galeri Foto** di website Lebak Alam Sari.

## 📋 Daftar File

| File | Judul | Kategori |
|------|-------|----------|
| `gallery-1.jpg` | Kolam Utama | Kolam Renang |
| `gallery-2.jpg` | Kolam Anak | Kolam Renang |
| `gallery-3.jpg` | Area Camping Malam | Camping Ground |
| `gallery-4.jpg` | Tenda Tepi Sungai | Camping Ground |
| `gallery-5.jpg` | Kedai Kopi Outdoor | Kedai Kopi |
| `gallery-6.jpg` | Kopi Hangat Senja | Kedai Kopi |
| `gallery-7.jpg` | Panorama Perbukitan | Pemandangan Alam |
| `gallery-8.jpg` | Hutan Pinus Sejuk | Pemandangan Alam |
| `gallery-9.jpg` | Taman Bermain Anak | Area Bermain |
| `gallery-10.jpg` | Playground Alam | Area Bermain |
| `gallery-11.jpg` | Spot Foto Anjungan | Spot Foto |
| `gallery-12.jpg` | Gardu Pandang | Spot Foto |

## ✏️ Cara GANTI Gambar

1. Siapkan foto baru (disarankan ukuran **800x600px** atau lebih, format `.jpg`)
2. Rename sesuai nama file yang ingin diganti, contoh: `gallery-1.jpg`
3. Copy-paste ke folder ini, **timpa file lama**
4. Refresh browser

## 🗑️ Cara HAPUS Foto

1. Hapus file dari folder ini
2. Buka `src/App.tsx`, temukan array `GALLERY_ITEMS` (sekitar baris 74+)
3. Hapus baris objek yang sesuai

## ➕ Cara TAMBAH Foto Baru

1. Simpan foto baru dengan nama `gallery-13.jpg` (lanjutkan nomornya)
2. Tambahkan ke array `GALLERY_ITEMS` di `src/App.tsx`:
   ```js
   { id: 13, title: 'Nama Foto', category: 'Kategori', image: '/images/gallery/gallery-13.jpg' },
   ```

## ⚠️ Catatan
- Format yang didukung: `.jpg`, `.jpeg`, `.png`, `.webp`
- Ukuran file disarankan **di bawah 500KB** per foto agar loading cepat
- Rasio gambar ideal: **4:3** atau **16:9**
