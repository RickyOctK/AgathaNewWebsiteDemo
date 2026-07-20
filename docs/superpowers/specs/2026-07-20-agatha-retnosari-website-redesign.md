# Spesifikasi Desain: Website Agatha Retnosari Redesign

**Tanggal**: 20 Juli 2026
**Status**: Draft — menunggu review user
**Target**: WordPress.com Pro Plan
**Output**: Custom WordPress theme (.zip) + Tailwind CSS

---

## 1. Ringkasan Proyek

### 1.1 Identitas Klien
- **Nama**: Agatha Retnosari, S.T., M.HP.
- **Jabatan saat ini**: Bendahara DPC PDI Perjuangan Kota Surabaya
- **Jabatan sebelumnya**: Anggota Komisi B DPRD Provinsi Jawa Timur, Fraksi PDI Perjuangan
- **Domain**: agatharetnosari.com

### 1.2 Tujuan Website
Kombinasi landing page profil profesional + blog berita/kegiatan aktif yang menjangkau Gen Z dan Milenial.

### 1.3 Target Audiens
- Gen Z (17-27 tahun) dan Milenial (28-43 tahun)
- Konstituen dan masyarakat Surabaya/Jawa Timur
- Kader dan simpatisan PDI Perjuangan
- Media dan jurnalis
- Pelaku UMKM dan komunitas

---

## 2. Identitas Visual

### 2.1 Palet Warna

| Nama | Hex | Penggunaan |
|---|---|---|
| Primary Red | `#C62828` | Aksen, tombol CTA, badge, garis dekoratif |
| Dark Red | `#8B0000` | Gradasi hero background |
| Deep Navy | `#1B1B2F` | Hero overlay gelap, footer, section alternatif |
| Cream White | `#FAF7F2` | Background utama halaman |
| Gold Accent | `#D4A853` | Highlight, badge prestasi, elemen dekoratif |
| Charcoal | `#2D2D2D` | Teks body, judul artikel |
| White | `#FFFFFF` | Card background, section kontras |

### 2.2 Tipografi

| Peran | Font | Sumber |
|---|---|---|
| Heading (H1-H4) | **Plus Jakarta Sans** | Google Fonts |
| Body, paragraph | **Inter** | Google Fonts |
| Fallback | system-ui, -apple-system, sans-serif | System |

**Hirarki ukuran**:
- H1 (Hero tagline): 3.5rem - 5rem (responsive)
- H2 (Section title): 2.25rem - 3rem
- H3 (Card title): 1.5rem
- Body: 1rem / 1.125rem
- Caption/date: 0.875rem

### 2.3 Gaya Visual
- **Bold + Clean**: Kombinasi aksen merah berani di atas latar bersih dan lapang
- Banyak white space dengan aksen merah PDIP di elemen kunci
- Foto-foto besar sebagai focal point (pendekatan humanis)
- Card-based layout untuk konten (berita, pilar, media)
- Gradasi subtle dark-to-light untuk hero dan section transisi
- Sudut rounded 8px-12px pada card dan tombol
- Shadow subtle (`box-shadow` ringan) untuk elevasi card

---

## 3. Arsitektur Theme

### 3.1 Struktur Direktori

```
agatha-theme/
├── style.css                  ← Theme header metadata
├── functions.php              ← Theme setup, enqueue, menus, supports
├── index.php                  ← Fallback template (archive)
├── front-page.php             ← Homepage template
├── single.php                 ← Single post template
├── header.php                 ← <head>, navbar, opening body tags
├── footer.php                 ← Footer, closing tags
│
├── page-templates/
│   ├── tentang.php             ← Page template: Tentang Agatha
│   ├── galeri.php              ← Page template: Galeri
│   ├── media-hub.php           ← Page template: Media Hub
│   └── kontak.php              ← Page template: Kontak
│
├── template-parts/
│   ├── hero.php                ← Hero section (homepage)
│   ├── timeline.php            ← Riwayat karir (homepage)
│   ├── berita-grid.php         ← Grid berita terbaru (homepage)
│   ├── pilar-kerja.php         ← 3 pilar kerja (homepage)
│   ├── media-teaser.php        ← Media hub teaser (homepage)
│   └── cta-section.php         ← Call-to-action section (homepage)
│
├── inc/
│   ├── enqueue.php             ← Enqueue CSS & JS
│   ├── customizer.php          ← Theme customizer options
│   ├── menus.php               ← Nav menu registration
│   └── helpers.php             ← Utility functions
│
├── assets/
│   ├── css/
│   │   └── theme.css           ← Tailwind compiled output
│   ├── js/
│   │   ├── main.js             ← Navbar scroll, observers, general
│   │   ├── animations.js       ← GSAP animations (hero, timeline)
│   │   ├── gallery.js          ← Lightbox gallery
│   │   └── media-hub.js        ← Tab filter + load more
│   └── img/
│       ├── logo.svg
│       └── pattern-bg.svg      ← PDIP pattern overlay
│
├── tailwind.config.js          ← Tailwind configuration
├── package.json                ← Build tools (PostCSS, Tailwind CLI)
└── screenshot.png              ← Theme preview (1200x900)
```

### 3.2 Build Toolchain
- **Tailwind CSS v3** via standalone CLI — output single `theme.css`
- **GSAP** via CDN (`@gsap/core` + `@gsap/scrolltrigger`)
- **Alpine.js** via CDN untuk interaktivitas ringan
- CSS dan JS di-enqueue via `wp_enqueue_scripts` hook
- No build step required server-side — compiled CSS di-commit langsung

### 3.3 WordPress Features
- `add_theme_support('post-thumbnails')`
- `add_theme_support('title-tag')`
- `add_theme_support('html5')`
- `add_theme_support('custom-logo')`
- Register nav menu: `primary` (header), `footer` (footer links)
- Customizer: logo, warna primer, link social media

---

## 4. Layout Halaman

### 4.1 Homepage (`front-page.php`)

**Struktur top-to-bottom**:

1. **Navbar** — fixed top, transparan saat di hero → solid (white + shadow) setelah scroll > 50px
   - Logo kiri: "Agatha Retnosari"
   - Nav links: Beranda, Tentang, Berita, Galeri, Media Hub, Kontak
   - Mobile: hamburger menu → off-canvas drawer

2. **Hero Section** — full viewport height (100vh)
   - Background: gradasi `#8B0000` ke `#C62828` + pattern PDIP overlay (opacity 5%)
   - Dua kolom:
     - Kiri: Foto Agatha (potrait), overlay merah transparan, border subtle
     - Kanan: Tagline "Melayani dengan Hati, Bekerja untuk Rakyat" (Plus Jakarta Sans, 3.5-5rem, white), badge PDIP logo + nama, CTA buttons ("Tentang Agatha" + "Berita Terkini")
   - Animasi: teks stagger fade-up + foto slide-in (GSAP, on load)

3. **Riwayat Karir** — section cream background
   - Judul: "Perjalanan Karir"
   - Vertical timeline: garis merah vertikal di tengah, milestone kiri-kanan bergantian
   - Minimal 5 milestone: Bendahara DPC PDIP Surabaya (2024), Anggota DPRD Jatim Komisi B (2019-2024), kalau ada data sebelumnya
   - Animasi: fade-in + slide horizontal saat di-scroll (Intersection Observer)

4. **Berita Terbaru** — section white background
   - Judul: "Berita & Kegiatan Terbaru"
   - Grid 1 besar (kiri, featured post) + 2 card (kanan, stacked)
   - Setiap card: thumbnail (aspect 16:9), kategori badge, judul, tanggal, excerpt pendek
   - Tombol: "Lihat Semua Berita →" (link ke /berita-kegiatan)
   - Animasi: hover lift + shadow

5. **Fokus Isu (3 Pilar Kerja)** — section cream background
   - Judul: "Fokus Perjuangan"
   - 3 card horizontal: UMKM & Ekonomi Kerakyatan, Kesehatan & Kesejahteraan, Pendidikan & Pemberdayaan
   - Setiap card: ikon, judul, deskripsi singkat (2-3 kalimat)
   - Animasi: ikon pulse subtle saat hover

6. **Media Hub Teaser** — section dark navy background
   - Judul: "Media Hub" (white text)
   - Horizontal scrollable row: 4-6 thumbnail video/reels/infografis
   - Setiap item: thumbnail 16:9, play icon overlay, judul
   - Tombol: "Kunjungi Media Hub →"

7. **CTA / Gabung Komunitas** — section red gradient background
   - Teks: "Ikuti Perjalanan Agatha Membangun Surabaya"
   - Social media icon grid: Instagram, YouTube, TikTok, Facebook
   - Newsletter opt-in: input email + tombol "Berlangganan"

8. **Footer** — deep navy background
   - 3 kolom: Brand + deskripsi singkat, Quick Links, Social Media
   - Copyright: "© 2026 Agatha Retnosari. All rights reserved."

### 4.2 Tentang Agatha (`page-templates/tentang.php`)

1. **Mini Hero** — foto Agatha full-width (height: 50vh), overlay, nama + jabatan center
2. **Bio Singkat** — 2 kolom: narasi perjalanan hidup (kiri), foto candid/kegiatan (kanan)
3. **Visi & Misi** — 2x2 card grid, masing-masing card: ikon + judul + deskripsi
4. **Pencapaian** — ikon + angka + deskripsi singkat, layout horizontal

### 4.3 Berita & Kegiatan (index.php / archive)

1. **Header** — "Berita & Kegiatan" + filter tabs (Semua, UMKM, Kesehatan, Pendidikan, Partai, dll — berdasarkan kategori WordPress)
2. **Grid Posts** — 3 kolom, card: thumbnail, kategori badge, judul, tanggal, excerpt
3. **Pagination** — Load More button (AJAX) atau numbered pagination
4. **Sidebar** (opsional) — kategori, post populer, arsip

### 4.4 Galeri (`page-templates/galeri.php`)

1. **Header** — "Galeri Kegiatan"
2. **Masonry Grid** — layout bata tidak rata untuk visual menarik
3. **Lightbox** — klik foto membesar dari posisi asli, navigasi next/prev, caption
4. **Filter** — album/kategori (jika banyak foto)
5. Sumber: WordPress media library + gallery shortcode

### 4.5 Media Hub (`page-templates/media-hub.php`)

1. **Header** — "Media Hub" + subjudul "Konten & Liputan Terkini"
2. **Tab Navigasi** — Semua | Video | Podcast | Infografis | Liputan
3. **Mixed Content Feed** — layout masonry-style:
   - Video: thumbnail 16:9 + play button overlay + durasi
   - Podcast: waveform graphic + judul + durasi
   - Infografis: thumbnail vertikal + judul
   - Liputan: thumbnail + sumber media
4. **Load More** — AJAX append konten baru
5. **Detail View** — klik item → modal/overlay dengan embed video/audio player

### 4.6 Kontak (`page-templates/kontak.php`)

1. **Header** — "Hubungi & Ikuti"
2. **Form Kontak** — Nama, Email, Subjek, Pesan → kirim via WordPress email
3. **Social Media Grid** — Instagram, YouTube, TikTok, Facebook: ikon besar + username
4. **Lokasi** — Google Maps embed (Kantor DPC PDIP Surabaya)
5. Footer CTA sudah mencakup newsletter di homepage

---

## 5. Spesifikasi Animasi & Interaksi

| # | Elemen | Animasi | Pemicu | Durasi | Library |
|---|---|---|---|---|---|
| 1 | Navbar | Background putih + shadow muncul | Scroll > 50px | 200ms | CSS transition |
| 2 | Hero teks | Stagger fade-up + slide-up | On page load | 400ms/stagger | GSAP |
| 3 | Hero foto | Slide-in dari kiri + fade | On page load | 600ms | GSAP |
| 4 | Hero badge PDIP | Scale-in + fade | On page load (delay) | 400ms | GSAP |
| 5 | Timeline milestone | Fade-in + slide horizontal (kiri/kanan alternating) | Masuk viewport (60% visible) | 500ms | Intersection Observer + CSS |
| 6 | News cards | Hover: translateY(-4px) + box-shadow meningkat | Hover | 300ms | CSS transition |
| 7 | News card thumbnail | Scale(1.05) subtle zoom | Hover | 400ms | CSS transform |
| 8 | Pilar kerja ikon | Pulse scale(1.1) + glow | Hover | 300ms | CSS transform |
| 9 | Masonry galeri | Fade-in + scale | Masuk viewport | 400ms/stagger | Intersection Observer |
| 10 | Lightbox | Scale dari posisi thumbnail asli ke center | Klik | 300ms | CSS + JS |
| 11 | Media tab switch | Crossfade konten (opacity transition) | Klik tab | 300ms | Alpine.js / CSS |
| 12 | Load More button | Spinner → konten baru fade-in + slide-up | Klik | 400ms | AJAX + CSS |
| 13 | Form submit | Spinner → toast sukses/error | Submit | N/A | Alpine.js |
| 14 | Scroll-to-top | Tombol fade-in | Scroll > 300px | 200ms | CSS transition |
| 15 | Mobile menu | Overlay slide dari kanan | Klik hamburger | 300ms | CSS transform |

### 5.1 Prinsip Animasi
- **GSAP** untuk animasi kompleks: hero section, timeline milestone
- **Intersection Observer API** untuk semua scroll-triggered animasi (timeline, galeri masonry)
- **CSS transitions** untuk semua hover state dan interaksi ringan
- **Alpine.js** untuk interaktivitas stateful: tab switching, mobile menu, form, load more
- Semua animasi **menghormati `prefers-reduced-motion`** — jika user setting reduce motion, animasi dimatikan
- Durasi animasi cepat tapi halus: **300-500ms range**

---

## 6. Strategi Konten WordPress

### 6.1 Post Types & Taxonomies

| Konten | WordPress Entity | Catatan |
|---|---|---|
| Berita & Kegiatan | `post` | Post standar, menggunakan categories + tags |
| Kategori Berita | `category` | UMKM, Kesehatan, Pendidikan, Partai, Komunitas, dll |
| Galeri Foto | `post` atau media gallery | Post dengan format "Gallery" atau page dengan gallery block |
| Media Hub | `post` | Post dengan custom field `media_type` (Video, Podcast, Infografis, Liputan) dan `media_url` |
| Halaman Statis | `page` | Tentang, Galeri, Media Hub, Kontak |
| Homepage | `page` + `front-page.php` | Static page sebagai front page |

### 6.2 Custom Fields (Media Hub)
Menggunakan WordPress native custom fields (tanpa plugin ACF, agar ringan):
- `media_type`: enum — 'video', 'podcast', 'infographic', 'coverage'
- `media_url`: URL embed (YouTube, Spotify, etc.)
- `media_duration`: string opsional (durasi video/podcast)

### 6.3 Navigasi
- **Primary Menu**: Beranda, Tentang, Berita, Galeri, Media Hub, Kontak
- **Footer Menu**: Quick links + Privacy Policy
- **Social Menu**: Ikon-only links ke Instagram, YouTube, TikTok, Facebook

---

## 7. Pertimbangan Teknis

### 7.1 WordPress.com Pro Compatibility
- Custom theme BISA diupload via **Appearance → Themes → Upload Theme**
- Format: file `.zip` berisi folder theme
- Semua fungsi WordPress standard (custom fields, post thumbnails, menus) didukung penuh
- CDN untuk Google Fonts, GSAP, dan Alpine.js (tidak bisa npm install di server)
- **Constraint**: Tidak bisa install plugin custom — pastikan semua fungsionalitas ada di theme

### 7.2 Performa Target
- **Lighthouse Performance**: Target ≥ 90
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- Strategi: CSS minimal (Tailwind purge unused), JS lazy-load, gambar optimized

### 7.3 Responsive Breakpoints
- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px+
- **Wide**: 1440px+ (max-width container)

### 7.4 Browser Support
- Chrome, Firefox, Safari, Edge (latest 2 versions)
- Mobile Safari, Chrome Android
- Not required: IE11

---

## 8. Batasan & Scope

### Included (In Scope)
- Custom WordPress theme dari nol
- 6 halaman: Home, Tentang, Berita, Galeri, Media Hub, Kontak
- Semua animasi dan interaksi sesuai spesifikasi di Section 5
- Integrasi Tailwind CSS
- Responsif penuh (mobile-first)
- Optimasi SEO dasar (title tag, meta description, semantic HTML)
- Template single post untuk halaman detail berita
- Dokumentasi cara upload & aktivasi theme

### Not Included (Out of Scope)
- Migrasi konten existing (bantuan teknis disediakan, tapi eksekusi migrasi oleh user)
- Plugin development
- E-commerce / toko online
- Membership / login area
- Multilingual
- A/B testing
- Analytics setup (hanya placeholder untuk Google Analytics ID)

---

## 9. Acceptance Criteria

1. Theme dapat diupload dan diaktifkan di WordPress.com Pro tanpa error
2. Semua 6 halaman merender dengan benar di mobile, tablet, desktop
3. Hero section menampilkan background gradasi merah PDIP dengan pattern
4. Timeline karir tampil dengan animasi scroll
5. Grid berita menampilkan post terbaru dari WordPress
6. Media Hub dapat memfilter konten berdasarkan tab (Semua/Video/Podcast/dll)
7. Galeri memiliki lightbox yang berfungsi
8. Form kontak mengirim email dengan benar
9. Mobile menu berfungsi di layar < 768px
10. Lighthouse score ≥ 85 (Performance, Accessibility, Best Practices, SEO)

---

## 10. Open Questions (untuk dikonfirmasi sebelum implementasi)

1. Data riwayat karir: apa saja milestone yang ingin ditampilkan? (posisi, tahun, organisasi)
2. Apakah ada foto profesional Agatha yang akan digunakan untuk hero? (format: potrait, resolusi tinggi)
3. Apakah ada tagline resmi yang ingin digunakan selain yang diusulkan?
4. Apakah perlu integrasi dengan feed Instagram/TikTok real-time di Media Hub?
5. Apakah logo PDIP versi high-res tersedia untuk digunakan?

---

*End of Specification*
