import Reveal from "@/components/Reveal";
import HeroFX from "@/components/HeroFX";
import Terminal from "@/components/Terminal";
import Counter from "@/components/Counter";
import { waLink } from "@/lib/site";

const STATS = [
  { end: 27, suffix: "+", label: "Pasangan Forex" },
  { end: 0, decimals: 1, suffix: " pip", label: "Spread mulai dari" },
  { end: 10, suffix: " mnt", label: "Buka akun real" },
  { end: 30, suffix: "+", label: "Saham populer AS" },
  { end: 100, prefix: "1:", suffix: "", label: "Leverage" },
  { end: 5, prefix: "<", suffix: " mnt", label: "Deposit instan" },
];

const REGULATORS = [
  { d: "M12 2 4 6v6c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10V6l-8-4z", t: "BAPPEBTI · 423/BAPPEBTI/SI/VII/2004" },
  { d: "M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6", t: "OJK · 2025020000000412" },
  { d: "M12 7v10M9 10h4a2 2 0 1 1 0 4H9", t: "Bank Indonesia · 27/378/DPPK/Srt/B", circle: true },
  { d: "M4 20V8m5 12V4m5 16v-9m5 9V7", t: "Anggota JFX · SPAB-064/BBJ/04/04" },
  { d: "M21 3 12 12", t: "KBI · 05/AK-KBI/PN/V/2024", arc: true },
  { d: "M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 14.4 7.2 16.9l.9-5.4L4.2 7.7l5.4-.8L12 2z", t: "ASPEBTINDO · 0013/ANG-B/05/2024" },
];

export default function Hero() {
  return (
    <header className="hero" id="beranda">
      <HeroFX />
      <div className="wrap">
        <div className="hero-grid">
          <Reveal>
            <span className="hero-chip">
              <span className="dot" /> Trade with a Trusted Broker · Berlisensi BAPPEBTI sejak 2004
            </span>
            <h1>
              All-in-One Trading App: <span className="grad">Forex, Emas, Saham AS & Komoditas Lokal</span> — Ditemani
              Langsung oleh Maura.
            </h1>
            <p className="sub">
              Satu aplikasi untuk lima pasar dunia: valuta asing, logam mulia, indeks berjangka, saham populer AS, hingga
              komoditas lokal bursa JFX. Spread kompetitif, eksekusi cepat, dan pendampingan personal dari Account Manager
              berpengalaman — langsung lewat WhatsApp.
            </p>
            <div className="hero-btns">
              <a className="btn btn-wa btn-lg" href={waLink()} target="_blank" rel="noopener">
                <svg className="wa-ic" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.96L2 22l5.18-1.5A9.94 9.94 0 1 0 12.04 2zm5.8 14.06c-.24.68-1.4 1.3-1.94 1.35-.5.05-1.12.24-3.76-1.02-2.98-1.4-4.84-4.6-4.99-4.82-.15-.22-1.18-1.66-1.18-3.16 0-1.5.79-2.24 1.07-2.55.28-.3.6-.38.8-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.6.85 2.08.92 2.23.08.15.13.32.03.52-.1.2-.15.32-.3.5-.14.17-.3.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.26 1.64 2.04 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.2.72-.85.92-1.14.2-.3.4-.24.66-.14.27.1 1.7.8 1.99.95.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
                </svg>
                Konsultasi Gratis via WhatsApp
              </a>
              <a className="btn btn-ghost btn-lg" href="#produk">
                Lihat Produk & Spread <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero-stats">
              {STATS.map((s) => (
                <div className="stat" key={s.label}>
                  <Counter end={s.end} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal cls="d2">
            <Terminal />
          </Reveal>
        </div>
      </div>
      <div className="trust">
        <div className="wrap trust-in">
          <span className="trust-lab">Diatur & Diawasi</span>
          {REGULATORS.map((r) => (
            <span className="reg" key={r.t}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                {r.circle && <circle cx="12" cy="12" r="9" />}
                {r.arc && <path d="M21 12a9 9 0 1 1-9-9" />}
                <path d={r.d} />
              </svg>
              {r.t}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
