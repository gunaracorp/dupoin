"use client";

import { useEffect, useRef, useState } from "react";
import { waLink } from "@/lib/site";

type Row = {
  sym: string;
  p: number;
  dec: number;
  open: number;
};

const MKT_DATA: Row[] = [
  { sym: "XAUUSD", p: 2381.4, dec: 2, open: 2381.4 },
  { sym: "EURUSD", p: 1.0842, dec: 4, open: 1.0842 },
  { sym: "GBPUSD", p: 1.2731, dec: 4, open: 1.2731 },
  { sym: "BTCUSD", p: 97420, dec: 0, open: 97420 },
  { sym: "NAS100", p: 17890, dec: 0, open: 17890 },
];

type Candle = { o: number; h: number; l: number; c: number; ticks: number };

/** Terminal live: candle chart XAUUSD, tabel bid/ask, tombol konsultasi. Harga ilustrasi animasi. */
export default function Terminal() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const goldRef = useRef<HTMLSpanElement>(null);
  const rowsRef = useRef<Array<HTMLDivElement | null>>([]);
  const [flash, setFlash] = useState<Record<string, "u" | "d">>({});

  // Candle chart
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = 520, H = 190, pad = 8, CW = 9, GAP = 3;
    cv.width = W * dpr;
    cv.height = H * dpr;
    ctx.scale(dpr, dpr);
    const maxCandles = Math.floor((W - pad * 2) / (CW + GAP));
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const newCandle = (open: number): Candle => ({ o: open, h: open, l: open, c: open, ticks: 6 });
    let price = 2372;
    const candles: Candle[] = [];
    for (let i = 0; i < maxCandles; i++) {
      const c = newCandle(price);
      for (let s = 0; s < 6; s++) {
        c.c += rnd(-6, 6.4);
        c.h = Math.max(c.h, c.c);
        c.l = Math.min(c.l, c.c);
      }
      price = c.c;
      candles.push(c);
    }
    const yOf = (p: number, hi: number, lo: number) => pad + ((hi - p) / (hi - lo || 1)) * (H - pad * 2);
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      let hi = -1e9, lo = 1e9;
      candles.forEach((c) => { hi = Math.max(hi, c.h); lo = Math.min(lo, c.l); });
      ctx.strokeStyle = "rgba(255,255,255,0.05)";
      ctx.lineWidth = 1;
      for (let g = 1; g < 4; g++) {
        const gy = pad + (g * (H - pad * 2)) / 4;
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
      }
      const last = candles[candles.length - 1];
      ctx.strokeStyle = "rgba(63,192,200,0.5)";
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(0, yOf(last.c, hi, lo)); ctx.lineTo(W, yOf(last.c, hi, lo)); ctx.stroke();
      ctx.setLineDash([]);
      candles.forEach((c, i) => {
        const x = pad + i * (CW + GAP);
        const col = c.c >= c.o ? "#2dd4a0" : "#ef5f5f";
        ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(x + CW / 2, yOf(c.h, hi, lo));
        ctx.lineTo(x + CW / 2, yOf(c.l, hi, lo));
        ctx.stroke();
        const t = yOf(Math.max(c.o, c.c), hi, lo);
        const b = yOf(Math.min(c.o, c.c), hi, lo);
        ctx.fillRect(x, t, CW, Math.max(2, b - t));
      });
      ctx.fillStyle = "rgba(63,192,200,0.9)";
      ctx.font = "600 10px monospace";
      ctx.fillText(last.c.toFixed(2), W - 64, yOf(last.c, hi, lo) - 5);
    };
    const tick = () => {
      if (document.hidden) return;
      const last = candles[candles.length - 1];
      last.c += rnd(-7, 7.4);
      last.h = Math.max(last.h, last.c);
      last.l = Math.min(last.l, last.c);
      last.ticks--;
      if (last.ticks <= 0) {
        const nc = newCandle(last.c);
        nc.c = last.c + rnd(-2, 2);
        nc.h = Math.max(nc.h, nc.c);
        nc.l = Math.min(nc.l, nc.c);
        candles.push(nc);
      }
      while (candles.length > maxCandles) candles.shift();
      draw();
      if (goldRef.current) {
        goldRef.current.textContent = last.c.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });
      }
    };
    draw();
    const iv = window.setInterval(tick, 420);
    return () => window.clearInterval(iv);
  }, []);

  // Market rows
  useEffect(() => {
    const iv = window.setInterval(() => {
      if (document.hidden) return;
      setFlash({});
      MKT_DATA.forEach((m, i) => {
        const d = m.p * 0.00035;
        const delta = (Math.random() - 0.5) * 2 * d;
        m.p = Math.max(0.0001, m.p + delta);
        const el = rowsRef.current[i];
        if (!el) return;
        const spread = m.dec === 0 ? m.p * 0.0004 : m.dec === 4 ? 0.00012 : 0.35;
        const bid = m.p - spread / 2;
        const ask = m.p + spread / 2;
        const chg = ((m.p - m.open) / m.open) * 100;
        const fmt = (v: number) =>
          v.toLocaleString("en-US", {
            minimumFractionDigits: m.dec === 0 ? 0 : 2,
            maximumFractionDigits: m.dec === 0 ? 0 : m.dec === 4 ? 4 : 2,
          });
        const fb = el.querySelector<HTMLElement>(".bid");
        const fa = el.querySelector<HTMLElement>(".ask");
        const fc = el.querySelector<HTMLElement>(".chg");
        if (fb) fb.textContent = fmt(bid);
        if (fa) fa.textContent = fmt(ask);
        if (fc) {
          fc.innerHTML = `<span class="${chg >= 0 ? "chg-up" : "chg-dn"}">${chg >= 0 ? "▲" : "▼"} ${Math.abs(chg).toFixed(2)}%</span>`;
        }
        el.classList.remove("flash-u", "flash-d");
        void el.offsetWidth;
        el.classList.add(delta >= 0 ? "flash-u" : "flash-d");
      });
    }, 1300);
    return () => window.clearInterval(iv);
  }, []);

  const openWa = (msg: string) => window.open(waLink(msg), "_blank", "noopener");

  return (
    <div className="term" aria-label="Ilustrasi terminal trading">
      <div className="term-head">
        <div className="term-title">
          <span className="dot" /> LIVE TERMINAL · DUPOIN
        </div>
        <div className="term-pair">
          XAUUSD <span ref={goldRef}>2,381.40</span>
        </div>
      </div>
      <canvas ref={canvasRef} width={520} height={190} aria-hidden="true" id="chart" />
      <div className="mkt" id="mkt">
        <div className="mkt-row hd">
          <span>Simbol</span>
          <span className="num">Bid</span>
          <span className="num">Ask</span>
          <span className="num">Perubahan</span>
        </div>
        {MKT_DATA.map((m, i) => (
          <div
            key={m.sym}
            className="mkt-row"
            ref={(el) => {
              rowsRef.current[i] = el;
            }}
          >
            <span className="sym">{m.sym}</span>
            <span className="num bid">—</span>
            <span className="num ask">—</span>
            <span className="num chg">—</span>
          </div>
        ))}
      </div>
      <div className="term-actions">
        <button
          className="sell"
          onClick={() => openWa("Halo Ms. Maura, saya mau tanya soal SELL / posisi short di Dupoin. Boleh dibantu?")}
        >
          SELL · Konsultasi
        </button>
        <button
          className="buy"
          onClick={() => openWa("Halo Ms. Maura, saya mau buka akun & mulai trading di Dupoin. Langkahnya gimana?")}
        >
          BUY · Mulai Trading
        </button>
      </div>
      <p className="term-note">
        * Harga pada panel ini adalah ilustrasi animasi. Harga real-time tersedia di ActsTrade, Dupoin App & MetaTrader 5.
      </p>
    </div>
  );
}
