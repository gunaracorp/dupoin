"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { waLink, DEFAULT_WA_MSG } from "@/lib/site";

const CHIPS: Array<{ label: string; msg: string }> = [
  {
    label: "Buka akun",
    msg: "Halo Maura, saya mau buka akun trading di Dupoin. Boleh dipandu langkah-langkahnya?",
  },
  {
    label: "Minimal modal",
    msg: "Halo Maura, berapa minimal modal & tipe akun apa yang cocok untuk pemula?",
  },
  {
    label: "Campaign & reward",
    msg: "Halo Maura, saya mau info campaign & reward Dupoin yang sedang berjalan (Welcome Reward, Deposit Reward, dll).",
  },
  {
    label: "Deposit / WD",
    msg: "Halo Maura, gimana cara deposit & withdraw di Dupoin?",
  },
];

/** Widget WhatsApp mengambang: FAB + kartu chat + chip pesan cepat + input kirim. */
export default function WaWidget() {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const cardRef = useRef<HTMLDivElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 300);
  }, [open]);

  // Tutup kartu saat klik di luar
  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      const t = e.target as Node;
      if (cardRef.current && !cardRef.current.contains(t) && fabRef.current && !fabRef.current.contains(t)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  const send = () => {
    const text = msg.trim() || DEFAULT_WA_MSG;
    window.open(waLink(text), "_blank", "noopener");
  };

  return (
    <>
      <div ref={cardRef} className={`wa-card${open ? " open" : ""}`} id="wacard" role="dialog" aria-label="Chat WhatsApp Maura">
        <div className="wa-head">
          <Image src="/maura.jpg" alt="Maura Shafitri" width={92} height={92} />
          <div>
            <div className="nm">Ms. Maura Shafitri</div>
            <div className="st">Account Manager · Online</div>
          </div>
          <button className="wa-x" onClick={() => setOpen(false)} aria-label="Tutup">
            ✕
          </button>
        </div>
        <div className="wa-body">
          <div className="wa-bubble">
            Halo! 👋 Saya Maura dari Dupoin Futures. Mau mulai trading forex, emas, atau saham AS? Tanya apa saja — saya bantu sampai akun Anda aktif. <small>Balasan cepat via WhatsApp</small>
          </div>
          <div className="wa-chips">
            {CHIPS.map((c) => (
              <button key={c.label} className="wa-chip" onClick={() => window.open(waLink(c.msg), "_blank", "noopener")}>
                {c.label}
              </button>
            ))}
          </div>
        </div>
        <div className="wa-inputrow">
          <input
            ref={inputRef}
            type="text"
            placeholder="Tulis pesan Anda…"
            aria-label="Pesan WhatsApp"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") send();
            }}
          />
          <button className="wa-send" onClick={send} aria-label="Kirim ke WhatsApp">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2 .01 7z" />
            </svg>
          </button>
        </div>
      </div>
      <button ref={fabRef} className="wa-fab" aria-label="Chat WhatsApp Ms. Maura" onClick={() => setOpen((v) => !v)}>
        <span className="lbl">Chat Ms. Maura · Online</span>
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.96L2 22l5.18-1.5A9.94 9.94 0 1 0 12.04 2zm5.8 14.06c-.24.68-1.4 1.3-1.94 1.35-.5.05-1.12.24-3.76-1.02-2.98-1.4-4.84-4.6-4.99-4.82-.15-.22-1.18-1.66-1.18-3.16 0-1.5.79-2.24 1.07-2.55.28-.3.6-.38.8-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.6.85 2.08.92 2.23.08.15.13.32.03.52-.1.2-.15.32-.3.5-.14.17-.3.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.26 1.64 2.04 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.2.72-.85.92-1.14.2-.3.4-.24.66-.14.27.1 1.7.8 1.99.95.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
        </svg>
      </button>
    </>
  );
}
