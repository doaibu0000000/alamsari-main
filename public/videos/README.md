# Panduan Kustomisasi Video Lebak Alam Sari

Untuk mengganti video latar belakang (background video) di awal tampilan dengan video Anda sendiri:

1. Simpan file video Anda ke dalam folder ini dengan nama **`alam-sari.mp4`** (atau nama file pilihan Anda).
2. Buka file [App.tsx](file:///c:/Users/panda/Downloads/web%20wisata/alamsari-web/src/App.tsx).
3. Cari konstanta `HERO_SLIDES` di bagian atas file.
4. Ganti nilai parameter `video` pada slide pertama:
   ```typescript
   video: '/videos/alam-sari.mp4',
   ```
5. Simpan file, dan Vite akan memperbarui halaman secara otomatis untuk menampilkan video lokal Anda!
