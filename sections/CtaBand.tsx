import Reveal from "@/components/Reveal";
import { waLink } from "@/lib/site";

export default function CtaBand() {
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal cls="cta-band holo">
          <div className="cyber-grid" aria-hidden="true" />
          <h2>
            Pasar Bergerak Setiap Detik. <span className="grad">Mulai Hari Juga.</span>
          </h2>
          <p>Chat Ms. Maura Shafitri sekarang — konsultasi gratis, panduan personal, akun aktif hari ini juga.</p>
          <div className="btns">
            <a className="btn btn-wa btn-lg" href={waLink()} target="_blank" rel="noopener">
              <svg className="wa-ic" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.96L2 22l5.18-1.5A9.94 9.94 0 1 0 12.04 2zm5.8 14.06c-.24.68-1.4 1.3-1.94 1.35-.5.05-1.12.24-3.76-1.02-2.98-1.4-4.84-4.6-4.99-4.82-.15-.22-1.18-1.66-1.18-3.16 0-1.5.79-2.24 1.07-2.55.28-.3.6-.38.8-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.6.85 2.08.92 2.23.08.15.13.32.03.52-.1.2-.15.32-.3.5-.14.17-.3.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.26 1.64 2.04 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.2.72-.85.92-1.14.2-.3.4-.24.66-.14.27.1 1.7.8 1.99.95.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
              </svg>
              WhatsApp +62 812-9623-8817
            </a>
            <a className="btn btn-ghost btn-lg" href="#akun">
              Lihat Tipe Akun
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
