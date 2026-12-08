import Image from "next/image";
import Reveal from "@/components/Reveal";
import { waLink, WA_DISPLAY } from "@/lib/site";

const POINTS = [
  "Panduan buka akun & verifikasi langkah demi langkah",
  "Bantuan deposit & penarikan pertama",
  "Info promo & reward terbaru lebih dulu",
  "Konsultasi edukasi trading Bahasa Indonesia",
];

export default function Maura() {
  return (
    <section id="maura">
      <div className="wrap">
        <Reveal cls="sec-head center">
          <span className="eyebrow">Pendampingan Personal</span>
          <h2 className="h2">Anda Tidak Trading Sendirian.</h2>
          <p className="lead">
            Belajar platform? Bingung cara deposit? Butuh panduan buka akun? Account Manager pribadi kami siap membantu —
            langsung satu klik ke WhatsApp.
          </p>
        </Reveal>
        <Reveal cls="maura-wrap">
          <div className="maura-photo">
            <span className="ring" aria-hidden="true" />
            <Image
              src="/maura.jpg"
              alt="Ms. Maura Shafitri — Account Manager Dupoin Futures"
              width={512}
              height={512}
              sizes="(max-width: 860px) 240px, 380px"
            />
            <span className="online">Online</span>
          </div>
          <div className="maura-info">
            <span className="role">Account Manager · Dupoin Futures</span>
            <h3>Ms. Maura Shafitri</h3>
            <p>
              &ldquo;Saya dampingi Anda dari nol: registrasi, verifikasi, deposit pertama, sampai transaksi pertama Anda.
              Pertanyaan sekecil apa pun — jawab langsung, tanpa bot, tanpa antre.&rdquo;
            </p>
            <ul className="maura-points">
              {POINTS.map((p) => (
                <li key={p}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {p}
                </li>
              ))}
            </ul>
            <div className="maura-cta">
              <a className="btn btn-wa btn-lg" href={waLink()} target="_blank" rel="noopener">
                <svg className="wa-ic" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.96L2 22l5.18-1.5A9.94 9.94 0 1 0 12.04 2zm5.8 14.06c-.24.68-1.4 1.3-1.94 1.35-.5.05-1.12.24-3.76-1.02-2.98-1.4-4.84-4.6-4.99-4.82-.15-.22-1.18-1.66-1.18-3.16 0-1.5.79-2.24 1.07-2.55.28-.3.6-.38.8-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.6.85 2.08.92 2.23.08.15.13.32.03.52-.1.2-.15.32-.3.5-.14.17-.3.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.26 1.64 2.04 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.2.72-.85.92-1.14.2-.3.4-.24.66-.14.27.1 1.7.8 1.99.95.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
                </svg>
                Chat Maura Sekarang
              </a>
              <span className="maura-num">
                WhatsApp resmi
                <br />
                <b>{WA_DISPLAY}</b>
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
