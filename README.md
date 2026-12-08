<div align="center">

<img src="./assets/banner.svg" alt="Dupoin Futures — Next.js 15 + TypeScript" width="100%"/>

# ⚡ dupoin — Landing Next.js + TypeScript

**Landing page resmi Account Manager Dupoin Futures — diconvert dari HTML statis menjadi aplikasi [Next.js 15](https://nextjs.org) + [TypeScript](https://www.typescriptlang.org) yang siap deploy ke Vercel dalam sekali klik.**

[![Next.js 15](https://img.shields.io/badge/Next.js-15.5-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![TypeScript Strict](https://img.shields.io/badge/TypeScript-strict-blue?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![React 19](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Static](https://img.shields.io/badge/Routes-100%25_Static-success?style=for-the-badge&logo=vercel&logoColor=white)](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
[![First Load JS](https://img.shields.io/badge/First_Load_JS-114_kB-f2b544?style=for-the-badge)](#-performa)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/gunaracorp/dupoin&project-name=dupoin&repository-name=dupoin)

<img src="./assets/wave.svg" alt="wave" width="60%"/>

</div>

---

## ✨ Tentang Proyek Ini

Landing page **dupoin.web.id** — All-in-One Trading App PT Dupoin Futures Indonesia (broker berlisensi **BAPPEBTI sejak 2004**) — sepenuhnya diconvert ke **Next.js App Router + TypeScript strict** tanpa menghilangkan satu pun fitur: ticker harga live, candle chart animasi, starfield konstelasi, widget WhatsApp interaktif, dan seluruh mesin SEO yang kini **auto-generate dari kode**.

```text
HTML statis  ──convert──▶  Next.js 15 (App Router)
  270 KB monolit             23 komponen TSX terstruktur
  SEO manual                 SEO digenerate otomatis oleh framework
```

## 🎨 Fitur Interaktif (semua dipertahankan)

| Fitur | Implementasi | Komponen |
|---|---|---|
| 📈 Candle chart XAUUSD live | `<canvas>` + requestAnimationFrame, pause saat tab hidden | `Terminal.tsx` |
| 🧮 Tabel bid/ask berkedip | Interval 1.3s + flash class u/d | `Terminal.tsx` |
| 📜 Ticker tape 14 simbol | Marquee CSS, pause saat hover | `Tape.tsx` |
| ✨ Starfield konstelasi hero | Canvas + garis jarak antar-bintang | `HeroFX.tsx` |
| 🖱️ Glow kursor hero | rAF mousemove (pointer presisi saja) | `HeroFX.tsx` |
| 🔢 Statistik count-up | IntersectionObserver + easing cubic | `Counter.tsx` |
| 👻 Scroll-reveal | IntersectionObserver + jaring pengaman 2.4s | `Reveal.tsx` |
| 🌀 Tilt 3D kartu akun | Perspektif mengikuti mouse | `Tilt.tsx` |
| ❓ Accordion FAQ | State React + animasi tinggi | `Faq.tsx` |
| 💬 Widget WhatsApp lengkap | FAB + kartu + chip + input kirim | `WaWidget.tsx` |
| 🧭 Nav solid + menu mobile | Scroll listener + burger state | `Nav.tsx` |

Semua animasi otomatis **menrespect `prefers-reduced-motion`** dan **pause saat tab tidak aktif** — hemat baterai, ramah aksesibilitas.

## 🚀 SEO Full-Autopilot (perbedaan terbesar vs HTML statis)

| SEO | HTML statis (dulu) | Next.js (sekarang) |
|---|---|---|
| `robots.txt` | File manual | ✅ `app/robots.ts` — Google + **21 bot AI eksplisit** (GPTBot, ClaudeBot, PerplexityBot, …) |
| `sitemap.xml` | File manual | ✅ `app/sitemap.ts` — `lastModified` selalu segar |
| `manifest.webmanifest` | File manual | ✅ `app/manifest.ts` |
| `llms.txt` (standar AI) | File manual | ✅ `app/llms.txt/route.ts` |
| Open Graph 1200×630 | JPG manual | ✅ **`app/opengraph-image.tsx` digenerate saat build** (Satori) |
| JSON-LD × 4 schema | Duplikat manual | ✅ **Satu sumber data** di `lib/site.ts` → UI & schema tidak pernah berbeda |
| FAQ Page schema | Copy manual | ✅ Generate dari array `FAQ_ITEMS` yang sama dengan UI |
| Favicon set | 5 file manual | ✅ `favicon.ico` + `icon.svg` + `apple-icon.png` auto-serve |

> 🧠 **Kenapa ini penting untuk ChatGPT/Perplexity/Claude**: `llms.txt` memberi ringkasan bisnis siap-kutip, `robots.txt` membuka eksplisit crawler AI, dan `FAQPage` schema membuat konten eligible jadi jawaban langsung — mesin pencari AI menyukai data terstruktur.

## 🏗️ Struktur Proyek

```text
dupoin/
├── app/
│   ├── layout.tsx              # Metadata SEO + next/font + JSON-LD + Nav/Footer
│   ├── page.tsx                # Komposisi 13 section
│   ├── globals.css             # Design system gelap teal-gold (0 dependensi CSS)
│   ├── not-found.tsx           # 404 kustom (noindex)
│   ├── robots.ts               # robots.txt generator
│   ├── sitemap.ts              # sitemap.xml generator
│   ├── manifest.ts             # PWA manifest generator
│   ├── llms.txt/route.ts       # llms.txt untuk mesin pencari AI
│   ├── opengraph-image.tsx     # OG image auto-generate (Satori)
│   ├── icon.svg                # Favicon modern
│   ├── favicon.ico             # Favicon klasik
│   └── apple-icon.png          # Ikon iOS
├── components/                 # 10 komponen client (interaktif)
│   ├── Nav.tsx  Tape.tsx  HeroFX.tsx  Terminal.tsx
│   ├── Counter.tsx  Reveal.tsx  Tilt.tsx
│   └── Faq.tsx  WaWidget.tsx  ToTop.tsx
├── sections/                   # 13 section server (SEO-renderable)
│   ├── Hero.tsx  Produk.tsx  Akun.tsx  Platform.tsx
│   ├── Keunggulan.tsx  Dana.tsx  Promo.tsx  Insights.tsx
│   ├── Maura.tsx  Langkah.tsx  FaqSection.tsx  CtaBand.tsx
│   └── Footer.tsx
├── lib/
│   └── site.ts                 # ⭐ Satu sumber: URL, WA, FAQ, JSON-LD
├── public/                     # Aset statis + security.txt (RFC 9116)
└── assets/                     # README banner & wave (SVG animasi)
```

**Arsitektur**: Server Components untuk semua konten (indexable, tanpa JS), Client Components hanya untuk interaksi — hasil: **100% route static**, First Load JS **114 kB**.

## 🚀 Jalankan Lokal

```bash
git clone https://github.com/gunaracorp/dupoin.git
cd dupoin
npm install
npm run dev        # → http://localhost:3000
```

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Development server (hot reload) |
| `npm run build` | Build produksi + type-check strict |
| `npm start` | Jalankan hasil build produksi |

## ☁️ Deploy ke Vercel

**Cara 1 — Sekali klik** (paling cepat): klik tombol Deploy di atas.

**Cara 2 — Dashboard**:
1. Push/merge ke `main` (repo ini sudah terhubung bila di-import).
2. [vercel.com/new](https://vercel.com/new) → Import `gunaracorp/dupoin`.
3. Framework auto-detect **Next.js** → Deploy. Nol konfigurasi.

**Cara 3 — CLI**:
```bash
npm i -g vercel
vercel --prod
```

**Pasang domain `dupoin.web.id`**: Project Settings → Domains → `dupoin.web.id` + `www` → arahkan DNS CNAME ke `cname.vercel-dns.com`. Redirect `www → non-www` & HTTPS otomatis (menggantikan `.htaccess`).

## 🔧 Kustomisasi Cepat

Semua teks, nomor WhatsApp, lisensi, FAQ, dan schema terpusat di **satu file**:

```ts
// lib/site.ts
export const WA_NUMBER = "6281296238817";
export const FAQ_ITEMS = [...];        // UI accordion & FAQPage schema sekaligus
export const JSON_LD_SCHEMAS = [...];  // FinancialService, WebSite, Person, FAQPage
```

Ubah di satu tempat → halaman, SEO, dan Google Rich Results ikut berubah.

## 🏛️ Kredibilitas & Legalitas

| Regulator / Bursa | Nomor |
|---|---|
| BAPPEBTI | 423/BAPPEBTI/SI/VII/2004 |
| OJK | 2025020000000412 |
| Bank Indonesia | 27/378/DPPK/Srt/B |
| Bursa JFX | SPAB-064/BBJ/04/04 |
| KBI | 05/AK-KBI/PN/V/2024 |
| ASPEBTINDO | 0013/ANG-B/05/2024 |

**Kantor**: Noble House, Level 38, Unit 38.01, Mega Kuningan No. 2, Jakarta Selatan 12950 · **Account Manager**: Ms. Maura Shafitri · **WhatsApp resmi**: +62 812-9623-8817

## ⚠️ Peringatan Risiko

> Perdagangan produk berjangka / derivatif menggunakan leverage mengandung risiko kerugian tinggi dan mungkin tidak sesuai untuk semua investor. Kinerja masa lalu tidak mencerminkan kinerja masa depan. Jangan pernah menggunakan dana yang tidak sanggup Anda tanggung kerugiannya.

---

<div align="center">

<img src="./assets/wave.svg" alt="wave" width="60%"/>

**Dibangun dengan Next.js 15 · TypeScript · Zero CSS framework**

Website: [dupoin.web.id](https://dupoin.web.id) · Perusahaan: [dupoin.co.id](https://www.dupoin.co.id)

</div>
