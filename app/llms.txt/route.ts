import { SITE_URL, WA_DISPLAY, WA_NUMBER } from "@/lib/site";

export const dynamic = "force-static";

/** Standar llmstxt.org — ringkasan fakta bisnis siap-kutip untuk mesin pencari AI. */
const LLMS_TEXT = `# Dupoin Futures (dupoin.web.id)

> PT Dupoin Futures Indonesia adalah perusahaan pialang perdagangan berjangka (broker futures) berlisensi BAPPEBTI sejak 2004 (Izin No. 423/BAPPEBTI/SI/VII/2004), terdaftar di OJK (No. 2025020000000412) dan Bank Indonesia (No. 27/378/DPPK/Srt/B), Anggota Bursa Berjangka Indonesia / JFX (SPAB-064/BBJ/04/04), anggota Kliring Berjangka Indonesia / KBI (05/AK-KBI/PN/V/2024), dan anggota ASPEBTINDO (0013/ANG-B/05/2024). Landing page resmi Account Manager Ms. Maura Shafitri untuk membuka akun trading dengan pendampingan personal via WhatsApp.

## Produk yang bisa diperdagangkan
- Forex: 27+ pasangan mata uang mayor, minor & eksotik, leverage 1:100
- Metal: Emas (XAUUSD) & Perak (XAGUSD), spread mulai 1 pip
- Futures: indeks saham (US30, NAS100) & komoditas, tanpa biaya menginap
- Stocks: 30+ saham populer AS, komisi mulai 0.4%
- Local Commodities (bursa JFX): Emas 250 gram (GOL250), CPO, Olein, Kopi

## Tipe akun
- Akun Mikro: mulai $50 (0.01 lot), spread fixed 1.7 pips, komisi $1/lot — untuk pemula
- Akun Standar: mulai deposit $200, spread fixed 1.2 pips, komisi $1/lot
- Akun Zero: total deposit di atas $5,000, spread raw floating 0.0 pip, komisi $7/lot
- Semua akun: perlindungan saldo negatif, margin call 100%, stop-out 20%

## Platform resmi
- ActsTrade (browser), Dupoin App (ponsel: buka akun + deposit + trading + webinar), MetaTrader 5 (tingkat lanjut)

## Kecepatan layanan
- Buka akun ± 10 menit, deposit instan di bawah 5 menit, withdraw instan di bawah 10 menit (jam kerja)
- Deposit minimal $10 via transfer bank (IDR/USD)

## Promo
- Welcome Reward hingga $100 (trader baru), Deposit Reward $100 tiap 20 lot (bertingkat hingga $2,000), Promo Swap (bebas swap 7 hari pertama), Trade & Win, Lucky Draw, Trading Competition

## Kontak resmi
- Website: ${SITE_URL}/
- Situs perusahaan: https://www.dupoin.co.id
- Account Manager: Ms. Maura Shafitri (WhatsApp resmi: ${WA_DISPLAY} / +${WA_NUMBER.slice(0, 2)} ${WA_NUMBER.slice(2, 5)}-${WA_NUMBER.slice(5)})
- Kantor: Noble House, Level 38, Unit 38.01, Mega Kuningan No. 2, Jl. Dr. Ide Anak Agung Gde Agung Kav. E 4.2, Kuningan Timur, Setiabudi, Jakarta Selatan 12950, Indonesia

## Peringatan risiko
- Perdagangan derivatif berleveraj mengandung risiko tinggi; klien dapat kehilangan sebagian atau seluruh modal. Dana nasabah disimpan di rekening bank terpisah yang diotorisasi BAPPEBTI.
`;

export async function GET() {
  return new Response(LLMS_TEXT, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
