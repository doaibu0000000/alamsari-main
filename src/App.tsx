import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  MapPin,
  Phone,
  Waves,
  Tent,
  Coffee,
  Building2,
  Toilet,
  Car,
  Camera,
  Trees,
  ExternalLink
} from 'lucide-react';

// --- DATA DEFINITIONS ---

const NAV_LINKS = [
  { name: 'Beranda', href: '#beranda' },
  { name: 'Tentang', href: '#tentang' },
  { name: 'Fasilitas', href: '#fasilitas' },
  { name: 'Galeri', href: '#galeri' },
  { name: 'Lokasi', href: '#lokasi' },
  { name: 'Kontak', href: '#kontak' },
];

// =====================================================================
// HERO SLIDES — Gambar tersimpan di: public/images/hero/
// Untuk GANTI gambar: timpa file slide-1.jpg, slide-2.jpg, dst.
// Untuk HAPUS slide : hapus objek slide di bawah, lalu hapus file-nya.
// =====================================================================
interface HeroSlide {
  image: string;
  title: string;
  highlight: string;
  subtitle: string;
  video?: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    video: '/videos/alam-sari.mp4',
    image: '/images/hero/slide-1.jpg',
    title: 'Selamat Datang di',
    highlight: 'Lebak Alam Sari Destinasi Wisata',
    subtitle: 'Nikmati kesegaran kolam renang dengan suasana pegunungan yang sejuk, nyaman, dan cocok untuk liburan bersama keluarga maupun teman.',
  },
  /*
  {
    image: '/images/hero/slide-2.jpg',
    title: 'Petualangan Tak Terlupakan di',
    highlight: 'Area Camping Ground',
    subtitle: 'Rasakan pengalaman berkemah di tengah alam terbuka yang asri, ditemani bintang-bintang dan suara alam yang menenangkan jiwa.',
  },
  {
    image: '/images/hero/slide-3.jpg',
    title: 'Panorama Alam Memukau di',
    highlight: 'Ciater Subang',
    subtitle: 'Dikelilingi perbukitan hijau yang memukau dan udara pegunungan yang segar untuk momen liburan keluarga yang berkesan.',
  },
  {
    image: '/images/hero/slide-4.jpg',
    title: 'Santai & Nikmati Kopi di',
    highlight: 'Kedai Kopi Kami',
    subtitle: 'Nikmati sajian kopi hangat khas pegunungan sambil menikmati pemandangan alam yang hijau dan menyejukkan hati.',
  },
  */
];

const FACILITIES = [
  { icon: Waves, title: 'Kolam Renang', desc: 'Air alami yang jernih dan segar' },
  { icon: Tent, title: 'Camping Ground', desc: 'Area berkemah dengan pemandangan asri' },
  { icon: Coffee, title: 'Kedai Kopi', desc: 'Sajian kopi hangat di udara sejuk' },
  { icon: Building2, title: 'Mushola', desc: 'Tempat ibadah yang bersih dan nyaman' },
  { icon: Toilet, title: 'Toilet & Bilas', desc: 'Fasilitas sanitasi yang selalu bersih' },
  { icon: Car, title: 'Area Parkir', desc: 'Lahan parkir luas dan aman' },
  { icon: Camera, title: 'Spot Foto', desc: 'Berbagai spot estetik berlatar alam' },
  { icon: Trees, title: 'Area Bersantai', desc: 'Gazebo dan tempat rileks keluarga' },
];

// =====================================================================
// GALLERY ITEMS — Gambar tersimpan di: public/images/gallery/
// Untuk GANTI gambar: timpa file gallery-1.jpg, gallery-2.jpg, dst.
// Untuk HAPUS foto  : hapus objek di bawah, lalu hapus file-nya.
// =====================================================================
const GALLERY_ITEMS = [
  { id: 1, title: 'Kolam Renang', category: 'Kolam Renang', image: '/images/gallery/gallery-1.jpg' },
  { id: 2, title: 'Camping Ground', category: 'Camping Ground', image: '/images/gallery/gallery-2.jpg' },
  { id: 3, title: 'Kedai Kopi', category: 'Kedai Kopi', image: '/images/gallery/gallery-3.jpg' },
  { id: 4, title: 'Mushola', category: 'Mushola', image: '/images/gallery/gallery-4.jpg' },
  { id: 5, title: 'Toilet & Bilas', category: 'Toilet & Bilas', image: '/images/gallery/gallery-5.jpg' },
  { id: 6, title: 'Area Parkir', category: 'Area Parkir', image: '/images/gallery/gallery-6.jpg' },
  { id: 7, title: 'Spot Foto', category: 'Spot Foto', image: '/images/gallery/gallery-7.jpg' },
  { id: 8, title: 'Area Bersantai', category: 'Area Bersantai', image: '/images/gallery/gallery-8.jpg' },
];

const TiktokOriginal = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...props}>
    <path fill="#24f6f3" d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v3.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v6.39c0 2.2-1.07 4.38-2.86 5.61-1.61 1.1-3.72 1.4-5.61.8-1.92-.61-3.5-2.14-4.14-4.04-.68-2-.1-4.28 1.32-5.83 1.37-1.49 3.42-2.16 5.37-1.87v3.08c-1.12-.2-2.31.06-3.17.84-.87.79-1.21 2.01-.89 3.12.3 1.05 1.2 1.88 2.27 2.11 1.22.27 2.53-.15 3.25-1.16.59-.83.84-1.89.84-2.9v-13.2h3.31z" transform="translate(0.5, 0.5)" />
    <path fill="#fe2c55" d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v3.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v6.39c0 2.2-1.07 4.38-2.86 5.61-1.61 1.1-3.72 1.4-5.61.8-1.92-.61-3.5-2.14-4.14-4.04-.68-2-.1-4.28 1.32-5.83 1.37-1.49 3.42-2.16 5.37-1.87v3.08c-1.12-.2-2.31.06-3.17.84-.87.79-1.21 2.01-.89 3.12.3 1.05 1.2 1.88 2.27 2.11 1.22.27 2.53-.15 3.25-1.16.59-.83.84-1.89.84-2.9v-13.2h3.31z" transform="translate(-0.5, -0.5)" />
    <path fill="#000000" d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v3.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v6.39c0 2.2-1.07 4.38-2.86 5.61-1.61 1.1-3.72 1.4-5.61.8-1.92-.61-3.5-2.14-4.14-4.04-.68-2-.1-4.28 1.32-5.83 1.37-1.49 3.42-2.16 5.37-1.87v3.08c-1.12-.2-2.31.06-3.17.84-.87.79-1.21 2.01-.89 3.12.3 1.05 1.2 1.88 2.27 2.11 1.22.27 2.53-.15 3.25-1.16.59-.83.84-1.89.84-2.9v-13.2h3.31z" />
  </svg>
);

const InstagramOriginal = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...props}>
    <defs>
      <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f09433" />
        <stop offset="25%" stopColor="#e6683c" />
        <stop offset="50%" stopColor="#dc2743" />
        <stop offset="75%" stopColor="#cc2366" />
        <stop offset="100%" stopColor="#bc1888" />
      </linearGradient>
    </defs>
    <path fill="url(#ig-grad)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0z" />
    <path fill="#fff" d="M12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8z" />
    <path fill="#fff" d="M18.406 4.155a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const WhatsappOriginal = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...props}>
    <path fill="#25D366" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

const GmailOriginal = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...props}>
    <path fill="#ea4335" d="M1.5 4.5L12 12.375 22.5 4.5V3c0-1.242-1-2.25-2.25-2.25H3.75C2.508.75 1.5 1.758 1.5 3v1.5z" />
    <path fill="#fbbc04" d="M1.5 4.5v14.25C1.5 20.408 2.508 21.417 3.75 21.417h2.25V10.5L1.5 4.5z" />
    <path fill="#4285f4" d="M6 10.5v10.917h12V10.5L12 15 6 10.5z" />
    <path fill="#34a853" d="M22.5 4.5v14.25c0 1.658-1.008 2.667-2.25 2.667H18V10.5l4.5-6z" />
  </svg>
);

const CONTACT_INFO = [
  { icon: MapPin, title: 'Alamat', detail: 'Kp. Citepus, Cibitung, Kec. Ciater, Kab. Subang, Jawa Barat', href: 'https://maps.app.goo.gl/mZ8mirnsd2a7R5Wa7?g_st=ac', color: 'text-red-500', bg: 'bg-red-50' },
  { icon: Phone, title: 'Nomor Telepon', detail: '0889-7063-6578', href: 'tel:+6288970636578', color: 'text-blue-500', bg: 'bg-blue-50' },
  { icon: GmailOriginal, title: 'Email', detail: 'lebakalamsaricibitung@gmail.com', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=lebakalamsaricibitung@gmail.com', color: '', bg: 'bg-gray-50' },
  { icon: TiktokOriginal, title: 'TikTok', detail: '@lebak_alamsari', href: 'https://www.tiktok.com/@lebak_alamsari', color: '', bg: 'bg-gray-50' },
  { icon: InstagramOriginal, title: 'Instagram', detail: '@lebak_alamsari', href: 'https://instagram.com/lebak_alamsari', color: '', bg: 'bg-gray-50' },
  { icon: WhatsappOriginal, title: 'WhatsApp', detail: '0831-6222-7911', href: 'https://wa.me/6283162227911', color: '', bg: 'bg-gray-50' },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentSlide] = useState(0);

  const handleMobileNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    // Wait for the menu close animation to finish before scrolling
    setTimeout(() => {
      const id = href.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        const navbarHeight = 80;
        const top = el.getBoundingClientRect().top + window.scrollY - navbarHeight;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 350);
  };

  // Slideshow navigation disabled for single video

  return (
    <div className="font-sans bg-[#F8FAF8] text-gray-800 antialiased selection:bg-[#2E7D32] selection:text-white min-h-screen">

      {/* --- 1. NAVBAR --- */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#beranda" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#2E7D32] shadow-md group-hover:scale-105 transition-all duration-300 bg-[#1B5E20] flex items-center justify-center shrink-0">
                <img src="/logo.jpg" alt="Logo Lebak Alam Sari" className="w-full h-full object-cover scale-[1.18]" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold font-serif-heading tracking-tight text-gray-900 leading-none">
                  Lebak <span className="text-[#2E7D32]">Alam Sari</span>
                </span>
                <span className="text-[10px] tracking-widest text-[#2E7D32] font-bold uppercase mt-1">Ciater - Subang</span>
              </div>
            </a>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-gray-600 hover:text-[#2E7D32] transition-colors relative py-1 group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#2E7D32] group-hover:w-full transition-all duration-300 rounded-full" />
                </a>
              ))}
            </div>

            {/* Desktop CTA Button */}
            <div className="hidden md:block">
              <a
                href="#kontak"
                className="px-5 py-2.5 rounded-xl bg-[#2E7D32] text-white text-sm font-semibold hover:bg-[#1B5E20] shadow-md hover:shadow-emerald-900/20 hover:scale-105 active:scale-95 transition-all duration-300 inline-block"
              >
                Hubungi Kami
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2.5 rounded-xl bg-gray-100 text-gray-700 hover:text-[#2E7D32] focus:outline-none"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 space-y-3 shadow-xl"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleMobileNavClick(e, link.href)}
                  className="block px-3 py-2.5 rounded-lg text-base font-medium text-gray-700 hover:bg-emerald-50 hover:text-[#2E7D32] transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#kontak"
                onClick={(e) => handleMobileNavClick(e, '#kontak')}
                className="mt-2 w-full block text-center px-5 py-2.5 rounded-xl bg-[#2E7D32] text-white text-sm font-semibold hover:bg-[#1B5E20] transition-all duration-300"
              >
                Hubungi Kami
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* --- 2. HERO SECTION --- */}
      <section id="beranda" className="w-full bg-[#0d1a0f] pt-20">
        <div className="w-full flex justify-center">
          {HERO_SLIDES[currentSlide].video ? (
            <video
              src={HERO_SLIDES[currentSlide].video}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-auto"
            />
          ) : (
            <img
              src={HERO_SLIDES[currentSlide].image}
              alt={HERO_SLIDES[currentSlide].highlight}
              className="w-full h-auto"
            />
          )}
        </div>
      </section>

      {/* --- 3. TENTANG KAMI --- */}
      <section id="tentang" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/hero/slide-3.jpg"
                alt="Keindahan Alam Lebak Alam Sari"
                className="w-full h-[450px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-[#2196F3]/10 rounded-full blur-3xl -z-0" />
            <div className="absolute -top-6 -left-6 w-64 h-64 bg-[#2E7D32]/10 rounded-full blur-3xl -z-0" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#2E7D32]/10 text-[#2E7D32] text-sm font-semibold">
              <Trees className="w-4 h-4" /> Tentang Kami
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif-heading text-gray-900 leading-tight">
              Kesegaran Alam Ciater dalam Satu Destinasi
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg font-light">
              Lebak Alam Sari merupakan destinasi wisata keluarga unggulan yang menawarkan kesegaran kolam renang alami langsung dari sumber pegunungan.
            </p>
            <p className="text-gray-600 leading-relaxed font-light">
              Dikelilingi oleh pemandangan yang memukau dan udara pegunungan yang segar, kami menyediakan area camping eksklusif, tempat bersantai yang nyaman, serta fasilitas modern terlengkap untuk memastikan momen liburan Anda bersama keluarga dan teman menjadi tak terlupakan.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- 4. FASILITAS --- */}
      <section id="fasilitas" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold font-serif-heading text-gray-900 mb-4">Fasilitas Unggulan</h2>
            <p className="text-gray-600 font-light">
              Kami menyajikan berbagai sarana penunjang kenyamanan untuk melengkapi aktivitas liburan Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {FACILITIES.map((facility, index) => {
              const IconComponent = facility.icon;
              return (
                <motion.div
                  key={facility.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="p-6 rounded-2xl bg-[#F8FAF8] border border-gray-100 hover:border-[#2E7D32]/30 hover:shadow-xl hover:shadow-emerald-900/5 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[#2E7D32] mb-4 shadow-sm group-hover:bg-[#2E7D32] group-hover:text-white transition-colors">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{facility.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed font-light">{facility.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- 5. GALERI --- */}
      <section id="galeri" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-serif-heading text-gray-900 mb-4">Galeri Wisata</h2>
          <p className="text-gray-600 font-light">
            Intip keindahan dan keseruan momen yang ada di Lebak Alam Sari.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group relative overflow-hidden rounded-2xl shadow-md h-64 cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-xs font-semibold text-[#2196F3] uppercase tracking-wider mb-1">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-white font-serif-heading">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- 6. LOKASI --- */}
      <section id="lokasi" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold font-serif-heading text-gray-900 mb-4">Lokasi Kami</h2>
            <p className="text-gray-600 font-light">
              Akses mudah menuju lokasi wisata kami di kawasan Ciater, Subang.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 mb-8 h-[400px]">
            <iframe
              title="Lokasi Lebak Alam Sari"
              src="https://maps.google.com/maps?q=Lebak%20Alam%20Sari,%20Subang&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>

          <div className="p-6 rounded-2xl bg-[#F8FAF8] flex items-center gap-4 max-w-2xl mx-auto border border-gray-200">
            <div className="p-3 bg-[#2E7D32] text-white rounded-xl shrink-0 shadow-md">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900">Alamat Lengkap</h4>
              <p className="text-gray-600 text-sm font-light">
                Kp. Citepus, Cibitung, Kecamatan Ciater, Kabupaten Subang, Jawa Barat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- 7. KONTAK --- */}
      <section id="kontak" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-serif-heading text-gray-900 mb-4">Hubungi Kami</h2>
          <p className="text-gray-600 font-light">
            Punya pertanyaan atau ingin melakukan pemesanan tempat? Kami siap membantu.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CONTACT_INFO.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-white shadow-md hover:shadow-lg border border-gray-100 flex flex-col items-start justify-between transition-shadow"
              >
                <div className="w-full">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${item.bg} ${item.color}`}>
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-gray-600 text-sm font-light break-words">{item.detail}</p>
                </div>
                {item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 text-xs font-semibold text-[#2E7D32] hover:underline flex items-center gap-1"
                  >
                    Buka Tautan <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* --- 8. FOOTER --- */}
      <footer className="bg-[#0d1a0f] text-gray-400 pt-16 pb-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
            {/* Logo & Description */}
            <div className="md:col-span-4 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-emerald-600 bg-[#1B5E20] shadow-lg shrink-0">
                  <img src="/logo.jpg" alt="Logo Lebak Alam Sari" className="w-full h-full object-cover scale-[1.18]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-base font-bold font-serif-heading text-white leading-snug">Lebak Alam Sari</span>
                  <span className="text-[10px] tracking-[0.18em] text-emerald-500 font-semibold uppercase">Citepus · Subang · Jawa Barat</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">
                Destinasi wisata kolam renang bernuansa alam terbaik di Subang, cocok untuk liburan keluarga yang menyenangkan dan berkesan.
              </p>
            </div>

            {/* Navigation */}
            <div className="md:col-span-2 md:col-start-6">
              <h4 className="text-white font-semibold text-sm mb-5 tracking-wide">Navigasi</h4>
              <ul className="space-y-3 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-gray-400 hover:text-emerald-400 transition-colors duration-200">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Alamat */}
            <div className="md:col-span-3">
              <h4 className="text-white font-semibold text-sm mb-5 tracking-wide">Alamat</h4>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                Kp. Citepus, Cibitung,<br />
                Kecamatan Ciater,<br />
                Kabupaten Subang, Jawa Barat.
              </p>
            </div>

            {/* Sosial Media */}
            <div className="md:col-span-2">
              <h4 className="text-white font-semibold text-sm mb-5 tracking-wide">Sosial Media</h4>
              <div className="flex flex-col gap-3">
                <a
                  href="https://www.tiktok.com/@lebak_alamsari"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm text-gray-400 hover:text-white transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 group-hover:bg-emerald-700/60 group-hover:border-emerald-600 flex items-center justify-center transition-all duration-200">
                    <TiktokOriginal className="w-5 h-5" />
                  </div>
                  TikTok
                </a>
                <a
                  href="https://instagram.com/lebak_alamsari"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm text-gray-400 hover:text-white transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 group-hover:bg-emerald-700/60 group-hover:border-emerald-600 flex items-center justify-center transition-all duration-200">
                    <InstagramOriginal className="w-5 h-5" />
                  </div>
                  Instagram
                </a>
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm text-gray-400 hover:text-white transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 group-hover:bg-emerald-700/60 group-hover:border-emerald-600 flex items-center justify-center transition-all duration-200">
                    <WhatsappOriginal className="w-5 h-5" />
                  </div>
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
            <span>© 2026 <span className="text-gray-400 font-medium">Lebak Alam Sari</span>. All rights reserved.</span>
            <span>Citepus · Ciater · Subang · Jawa Barat</span>
          </div>
        </div>
      </footer>
    </div>
  );
}