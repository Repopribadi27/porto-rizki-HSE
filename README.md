# Portofolio K3 & HSE — Ahmad Rizki Syah Putra, S.T.

Situs portofolio satu halaman (dark-only, tema **Smoked Obsidian**) untuk seorang
Ahli K3 Umum (AK3U) Kemenaker RI. Konten tersedia **bilingual** (`id` / `en`) dan
seluruh teks terpusat di satu berkas data.

- **Live:** https://porto-ahmad-rizki.vercel.app/
- **Stack:** Vite 6 · React 19 · TypeScript (strict) · Tailwind CSS v4 · motion · GSAP + Lenis · Embla Carousel
- **Deploy:** Vercel (konfigurasi di `vercel.json`)

## Menjalankan secara lokal

```bash
npm ci          # instal dependensi sesuai package-lock.json
npm run dev     # server pengembangan Vite
```

## Skrip

| Skrip | Kegunaan |
| --- | --- |
| `npm run dev` | Server pengembangan Vite |
| `npm run build` | Type-check (`tsc -b`) lalu build produksi ke `dist/` |
| `npm run preview` | Pratinjau hasil build produksi |
| `npm run lint` | ESLint (flat config) untuk seluruh `*.ts` / `*.tsx` |
| `npm run typecheck` | Type-check saja tanpa emit |
| `npm run test` | Unit test Vitest (sekali jalan) |
| `npm run test:watch` | Mode watch Vitest |

## Struktur

```
src/
├── App.tsx                     # Komposisi halaman + state lintas-seksi
├── main.tsx                    # Entry React
├── index.css                   # Tailwind v4 + token desain Smoked Obsidian
├── data/portfolioData.ts       # Sumber tunggal seluruh konten bilingual
├── lib/                        # Utilitas (cn, dsb.)
└── components/
    ├── Navbar.tsx              # Kapsul kaca navigasi + drawer mobile
    ├── SectionRail.tsx         # Rel titik navigasi bagian (desktop lebar)
    ├── Modals.tsx              # Contact, Resume, Command Palette, Case Study, Lightbox 4K
    ├── ui/                     # Primitif (glass surface, dock, lens, marquee, ticker, border beam)
    ├── bento/                  # Seksi besar: hero, kredensial, MetricsBand, kapabilitas,
    │                           #   FieldGallery, SpotlightInspection, ControlStack,
    │                           #   ToolsK3Showcase, CaseStudiesSection, endorsement,
    │                           #   timeline, TechSheet, QueryConsole
    └── reactbits/              # Komponen animasi (BlurText, SpotlightCard, Magnet)
```

### Pemuatan bertahap

`ToolsK3Showcase`, `FieldGallery`, `QueryConsole`, dan seluruh modal dimuat lewat
`React.lazy()` sehingga bundel awal tidak ikut membawa simulator IBPR, lightbox 4K,
galeri lapangan, konsol tanya-jawab, maupun command palette.

## Aksesibilitas & SEO

- `<h1>` tunggal di hero (`#hero-heading`) dan struktur heading berurutan per seksi.
- Navigasi utama, brand, daftar kompetensi, tombol "kembali ke atas", dan CTA galeri
  berupa elemen `<a>` dengan `href` asli, sehingga bisa dibuka di tab baru, di-bookmark,
  dan dirayapi mesin pencari.
- Skip-link "Lewati ke konten utama" sebagai fokus pertama.
- `canonical`, kartu Open Graph/Twitter, serta **JSON-LD `Person`** (kredensial, keahlian,
  kontak) di `index.html`.
- Semua `<img>` memiliki `alt`, `width`/`height` eksplisit, dan `loading="lazy"`
  (kecuali avatar hero yang `eager`) untuk mencegah pergeseran tata letak (CLS).
- `prefers-reduced-motion` dihormati (Lenis dinonaktifkan, animasi dipendekkan) dan
  `:focus-visible` diberi outline kontras.

## Kualitas kode

- `tsconfig` memakai `strict`, `noUnusedLocals`, dan `noUnusedParameters`.
- ESLint flat config (`eslint.config.js`) mencakup aturan `react-hooks`.
- Unit test Vitest memverifikasi integritas konten bilingual, keunikan `id`, dan
  penurunan risiko pada skenario showcase (`src/data/portfolioData.test.ts`).
- GitHub Actions menjalankan lint → test → build pada setiap PR (`.github/workflows/ci.yml`).

## Konten

Semua teks, tautan, metrik, dan jalur gambar berada di `src/data/portfolioData.ts`.
Menambah studi kasus atau modul Tools K3 cukup dilakukan di berkas itu; tipe
TypeScript akan menandai bila ada terjemahan `id`/`en` yang belum lengkap.

Gambar sumber beresolusi tinggi disimpan di `public/images/` (galeri Tools K3 dalam
WebP 4K untuk desktop dan HD untuk mobile).

## Peta bagian halaman

Setiap bagian punya `id` yang dipakai oleh navbar, rel navigasi, dan command palette.

| `id` | Bagian | Berkas |
| --- | --- | --- |
| `kredensial` | Kredensial resmi & kesiapan sektor | `bento/CredentialsSection.tsx` |
| `angka` | Rekam jejak angka (metrik animasi) | `bento/MetricsBand.tsx` |
| `lapangan` | Dokumentasi lapangan (foto asli) | `bento/FieldGallery.tsx` |
| `senter` | Senter inspeksi bahaya (mask kursor) | `bento/SpotlightInspection.tsx` |
| `lapis` | Tumpukan lapis kendali risiko | `bento/ControlStack.tsx` |
| `tools-k3` | Galeri 4K + simulator Tools K3 | `bento/ToolsK3Showcase.tsx` |
| `karya` | Studi kasus HSE | `bento/CaseStudiesSection.tsx` |
| `profil` | Rekam K3 & verifikasi | `bento/EndorsementCarousel.tsx` |
| `sistem` | Alur penanganan risiko 4 tahap | `bento/ProcessTimelineVisuals.tsx` |
| `lembar` | Lembar teknis monokrom (blueprint) | `bento/TechSheet.tsx` |
| `tanya` | Tanya-jawab rekruter | `bento/QueryConsole.tsx` |
| `faq` | FAQ kualifikasi & penempatan | `App.tsx` |

`MetricsBand` menganimasikan angka dengan `NumberTicker` saat masuk viewport, namun
nilai sebenarnya tetap ada sebagai teks (`sr-only`) agar terbaca pembaca layar dan
mesin pencari. `QueryConsole` mengikuti pola WAI-ARIA tablist: panah atas/bawah,
panah kiri/kanan, `Home`, dan `End` berpindah antar jawaban.

`SpotlightInspection` menyimpan dua salinan lembar bahaya: lapisan dasar yang tetap
memenuhi kontras baca, dan lapisan terang yang dibuka lewat `mask-image` radial
mengikuti kursor. Salinan terang ditandai `aria-hidden` supaya pembaca layar hanya
mendengar satu versi, dan tombol "Sorot seluruh lembar" (`aria-pressed`) menjadi
jalan masuk tanpa kursor. Pada perangkat sentuh atau `prefers-reduced-motion`,
mask langsung dimatikan sehingga seluruh isi terbaca tanpa interaksi.

`ControlStack` memakai `position: sticky` bertingkat tanpa animasi apa pun, jadi
tetap utuh saat Lenis dimatikan maupun saat pengguna meminta gerak minimal.
`TechSheet` menghidupkan grain `feTurbulence` hanya di dalam panelnya sendiri; pola
ini mengikuti anjuran sumber bahwa biaya repaint sebaiknya dibatasi pada satu bidang
kecil, bukan seluruh halaman.

## Dokumentasi lapangan

Tiga foto lapangan asli disimpan sebagai WebP dua ukuran di `public/images/field/`
(1080 px dan 540 px) dan disajikan lewat `srcset` + `sizes`, lalu ditata sebagai bento
bertingkat di `src/components/bento/FieldGallery.tsx`:

| Berkas | Ukuran | Isi |
| --- | --- | --- |
| `01-inspection-checklist.webp` | 144 KB (1080 px) | Verifikasi checklist & dokumen izin kerja |
| `02-site-patrol.webp` | 302 KB (1080 px) | Patroli area plant & observasi bahaya |
| `03-hse-officer.webp` | 189 KB (1080 px) | Identifikasi personel K3 di area kerja |

Total galeri ≈ 928 KB, turun dari 8,2 MB PNG asli (≈ 89%). Setiap kartu membuka pemirsa
layar penuh yang sama dengan galeri Tools K3 (`ImageLightbox4KModal`), mendukung
`Escape`, panah kiri/kanan, dan pembesaran 100% → 150% → 210%.
