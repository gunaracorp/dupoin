/* ============================================================
   Pusat konfigurasi situs dupoin.web.id
   Satu sumber data untuk metadata, JSON-LD, komponen & llms.txt
   ============================================================ */

export const SITE_URL = "https://dupoin.web.id";
export const SITE_NAME = "Dupoin Futures — dupoin.web.id";
export const SITE_TITLE =
  "Dupoin Futures — Broker Berlisensi BAPPEBTI | Forex, Emas, Futures, Saham AS & Komoditas Lokal";
export const SITE_DESCRIPTION =
  "All-in-One Trading App Dupoin Futures: Forex, Metal, Futures, Saham AS & Local Commodities. Broker berlisensi BAPPEBTI, OJK, anggota JFX & KBI. Welcome Reward $100, Deposit Reward, Swap Promo, Trading Competition. Spread mulai 0.0 pip — dampingi penuh oleh Ms. Maura Shafitri via WhatsApp.";
export const OG_DESCRIPTION =
  "Broker berlisensi BAPPEBTI sejak 2004. Forex · Emas · Futures · Saham AS · Komoditas Lokal dalam satu akun. Welcome Reward hingga $100. Chat WhatsApp Ms. Maura Shafitri untuk mulai.";

export const WA_NUMBER = "6281296238817";
export const WA_DISPLAY = "+62 812-9623-8817";
export const DEFAULT_WA_MSG =
  "Halo Ms. Maura, saya tertarik buka akun trading di Dupoin Futures. Mohon info lengkapnya.";
export const waLink = (msg?: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg ?? DEFAULT_WA_MSG)}`;

export const NAV_LINKS: Array<{ href: string; label: string }> = [
  { href: "#produk", label: "Produk" },
  { href: "#akun", label: "Tipe Akun" },
  { href: "#platform", label: "Platform" },
  { href: "#keunggulan", label: "Keunggulan" },
  { href: "#promo", label: "Campaign" },
  { href: "#insights", label: "Insights" },
  { href: "#maura", label: "Kontak" },
  { href: "#faq", label: "FAQ" },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "Apakah Dupoin Futures broker yang legal & diatur?",
    a: "Ya. PT Dupoin Futures Indonesia disahkan & diatur oleh BAPPEBTI (Izin No. 423/BAPPEBTI/SI/VII/2004), terdaftar di OJK (No. 2025020000000412) dan Bank Indonesia (No. 27/378/DPPK/Srt/B). Dupoin adalah Anggota Bursa JFX (SPAB-064/BBJ/04/04), anggota Kliring Berjangka Indonesia KBI (05/AK-KBI/PN/V/2024), serta anggota ASPEBTINDO (0013/ASPEBTINDO/ANG-B/05/2024).",
  },
  {
    q: "Berapa modal minimal untuk mulai trading?",
    a: "Akun Mikro bisa dimulai dari $50 dengan ukuran kontrak kecil (0.01 lot) — dirancang untuk pemula. Akun Standar mulai $200, dan Akun Zero untuk total deposit di atas $5,000 dengan spread raw 0.0 pip. Deposit sendiri minimal $10 per transaksi via transfer bank (IDR/USD).",
  },
  {
    q: "Berapa lama proses buka akun, deposit, dan withdraw?",
    a: "Pembukaan akun ± 10 menit dengan verifikasi yang berjalan sepanjang waktu. Deposit instan di bawah 5 menit (kapan saja). Penarikan instan di bawah 10 menit selama jam operasional kerja, dan hanya ke rekening bank atas nama yang sama untuk keamanan.",
  },
  {
    q: "Produk apa saja yang bisa saya tradingkan?",
    a: "Lima pasar sekaligus dalam satu akun: Forex (27+ pasangan, spread mulai 0.0 pip), Metal — Emas & Perak (spread mulai 1 pip), Futures indeks saham & komoditas (tanpa biaya menginap), 30+ saham populer AS (komisi mulai 0.4%), dan Local Commodities bursa JFX — dengan leverage 1:100.",
  },
  {
    q: "Apa itu Local Commodities di Dupoin?",
    a: "Local Commodities adalah produk bursa berjangka lokal Indonesia (melalui keanggotaan JFX Dupoin) yang bisa Anda tradingkan tanpa memegang aset fisiknya: Emas 250 gram (GOL250), CPO/minyak sawit, Olein, dan Kopi. Contoh kebutuhan margin GOL250: Rp 2.000.000 untuk posisi Spot Month dan Rp 1.500.000 untuk Futures Month. Konsultasikan spesifikasi kontrak terbaru kepada Ms. Maura.",
  },
  {
    q: "Platform apa yang harus saya pakai?",
    a: "Tiga pilihan resmi: ActsTrade di browser (tanpa instalasi, sekali klik), Dupoin App di ponsel (buka akun + deposit + trading + webinar live), dan MetaTrader 5 untuk trader tingkat lanjut (Expert Advisor, back-testing, kustomisasi penuh). Anda bisa memakai semuanya dengan satu akun.",
  },
  {
    q: "Bagaimana cara mendapatkan Welcome Reward, Deposit Reward & campaign lainnya?",
    a: "Welcome Reward hingga $100 untuk trader baru (deposit pertama min. $200 + trading sesuai syarat; tersedia juga varian tanpa deposit awal via Promo Account). Deposit Reward: $100 diklaim untuk setiap 20 lot volume closed, bertingkat hingga $2.000. Promo Swap berlaku untuk akun Standar & Zero — bebas swap 7 hari pertama, pertahankan aktivitas trading ≥ 50% per periode. Ada juga Trade & Win, Lucky Draw, Trading Competitions, dan reward musiman — Ms. Maura menginformasikan syarat terbaru via WhatsApp.",
  },
  {
    q: "Apakah dana saya aman?",
    a: "Seluruh dana nasabah disimpan dalam rekening bank terpisah yang diotorisasi BAPPEBTI, terpisah dari operasional perusahaan. Seluruh tipe akun juga dilengkapi perlindungan saldo negatif, dengan margin call 100% dan stop-out 20%.",
  },
];

/* ============ JSON-LD (schema.org) ============ */

const org = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  "@id": `${SITE_URL}/#organization`,
  name: "PT Dupoin Futures Indonesia",
  alternateName: "Dupoin Futures",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  description:
    "Perusahaan pialang perdagangan berjangka (broker futures) berlisensi BAPPEBTI sejak 2004. Menyediakan perdagangan Forex, Metal (Emas & Perak), Futures indeks & komoditas, 30+ Saham populer AS, dan Local Commodities bursa JFX dalam satu akun — dengan dukungan Account Manager pribadi Ms. Maura Shafitri via WhatsApp.",
  telephone: "+62-812-9623-8817",
  areaServed: { "@type": "Country", name: "Indonesia" },
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Noble House, Level 38, Unit 38.01, Mega Kuningan No. 2, Jl. Dr. Ide Anak Agung Gde Agung Kav. E 4.2, Kuningan Timur",
    addressLocality: "Setiabudi, Jakarta Selatan",
    postalCode: "12950",
    addressCountry: "ID",
  },
  sameAs: ["https://www.dupoin.co.id"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Tipe Akun Trading Dupoin",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Akun Mikro",
          description:
            "Modal & ukuran kontrak kecil untuk pemula, mulai $50 dengan 0.01 lot. Spread fixed 1.7 pips, komisi $1/lot, leverage 1:100, perlindungan saldo negatif.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Akun Standar",
          description:
            "Kategori default seluruh trader Dupoin, mulai deposit $200. Spread fixed 1.2 pips, komisi $1/lot, volume hingga 50 lot per trade.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Akun Zero",
          description:
            "Untuk total deposit di atas $5,000. Spread raw floating 0.0 pip, komisi $7/lot, upgrade dari Akun Standar.",
        },
      },
    ],
  },
  employee: { "@id": `${SITE_URL}/#maura` },
  knowsLanguage: ["id", "en"],
} as const;

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  description:
    "Landing resmi Account Manager Dupoin Futures: buka akun trading Forex, Emas, Futures, Saham AS & Komoditas Lokal dengan pendampingan personal.",
  inLanguage: "id",
  publisher: { "@id": `${SITE_URL}/#organization` },
} as const;

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#maura`,
  name: "Maura Shafitri",
  honorificPrefix: "Ms.",
  jobTitle: "Account Manager",
  worksFor: { "@id": `${SITE_URL}/#organization` },
  description:
    "Account Manager Dupoin Futures yang mendampingi klien dari registrasi, verifikasi, deposit pertama, hingga transaksi pertama — konsultasi gratis dalam Bahasa Indonesia via WhatsApp.",
  telephone: "+62-812-9623-8817",
  knowsLanguage: ["id", "en"],
  image: `${SITE_URL}/maura.jpg`,
} as const;

const faq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/#faq`,
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
} as const;

export const JSON_LD_SCHEMAS: readonly object[] = [org, website, person, faq];
