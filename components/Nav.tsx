"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { NAV_LINKS, waLink, WA_DISPLAY } from "@/lib/site";

function WaIcon({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.96L2 22l5.18-1.5A9.94 9.94 0 1 0 12.04 2zm5.8 14.06c-.24.68-1.4 1.3-1.94 1.35-.5.05-1.12.24-3.76-1.02-2.98-1.4-4.84-4.6-4.99-4.82-.15-.22-1.18-1.66-1.18-3.16 0-1.5.79-2.24 1.07-2.55.28-.3.6-.38.8-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.6.85 2.08.92 2.23.08.15.13.32.03.52-.1.2-.15.32-.3.5-.14.17-.3.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.26 1.64 2.04 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.2.72-.85.92-1.14.2-.3.4-.24.66-.14.27.1 1.7.8 1.99.95.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tutup menu mobile bila viewport melebar ke desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 860) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Langsung ke konten utama
      </a>
      <nav className={`nav${solid ? " solid" : ""}`} id="nav">
        <div className="nav-in">
          <a href="#beranda" className="brand" aria-label="Dupoin Futures">
            <Image src="/logo.png" alt="Logo Dupoin" width={431} height={180} priority style={{ height: 26, width: "auto" }} />
            <span className="badge-reg">FUTURES · BAPPEBTI 423</span>
          </a>
          <div className="nav-links">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </div>
          <div className="nav-cta">
            <a className="btn btn-wa btn-sm" href={waLink()} target="_blank" rel="noopener">
              <WaIcon className="wa-ic" />
              Chat Maura
            </a>
            <a className="btn btn-primary btn-sm" href="#langkah">
              Buka Akun
            </a>
            <button
              className={`burger${open ? " x" : ""}`}
              id="burger"
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>
      <div className={`m-nav${open ? " open" : ""}`} id="mnav">
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a href={waLink()} target="_blank" rel="noopener" style={{ color: "var(--wa)", fontWeight: 700 }}>
          → Chat WhatsApp Ms. Maura ({WA_DISPLAY})
        </a>
      </div>
    </>
  );
}
