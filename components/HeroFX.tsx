"use client";

import { useEffect, useRef } from "react";

/**
 * FX hero: starfield canvas (titik + garis konstelasi) & glow yang mengikuti kursor.
 * Otomatis pause saat tab tersembunyi / hero keluar viewport / reduced-motion.
 */
export default function HeroFX() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  // Starfield
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stars = canvasRef.current;
    if (!stars || reduce) return;
    const sctx = stars.getContext("2d");
    if (!sctx) return;
    const hero = stars.parentElement as HTMLElement;

    let sW = 0, sH = 0;
    type P = { x: number; y: number; vx: number; vy: number; r: number; tw: number };
    let pts: P[] = [];
    const sdpr = () => Math.min(2, window.devicePixelRatio || 1);

    const resize = () => {
      const dpr = sdpr();
      sW = hero.offsetWidth;
      sH = hero.offsetHeight;
      stars.width = sW * dpr;
      stars.height = sH * dpr;
      stars.style.width = sW + "px";
      stars.style.height = sH + "px";
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pts = [];
      const n = Math.min(85, Math.max(30, Math.floor((sW * sH) / 15000)));
      for (let i = 0; i < n; i++) {
        pts.push({
          x: Math.random() * sW,
          y: Math.random() * sH,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          r: Math.random() * 1.5 + 0.5,
          tw: Math.random() * 6.28,
        });
      }
    };
    resize();
    window.addEventListener("resize", resize);

    let visible = true;
    const io = new IntersectionObserver((en) => (visible = en[0].isIntersecting));
    io.observe(stars);
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (document.hidden || !visible) return;
      sctx.clearRect(0, 0, sW, sH);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx; p.y += p.vy; p.tw += 0.025;
        if (p.x < -4) p.x = sW + 4; else if (p.x > sW + 4) p.x = -4;
        if (p.y < -4) p.y = sH + 4; else if (p.y > sH + 4) p.y = -4;
        sctx.fillStyle = `rgba(63,192,200,${(0.3 + Math.sin(p.tw) * 0.28).toFixed(2)})`;
        sctx.beginPath();
        sctx.arc(p.x, p.y, p.r, 0, 6.2832);
        sctx.fill();
      }
      sctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const dsq = dx * dx + dy * dy;
          if (dsq < 8100) {
            sctx.strokeStyle = `rgba(63,192,200,${((1 - dsq / 8100) * 0.35).toFixed(2)})`;
            sctx.beginPath();
            sctx.moveTo(pts[i].x, pts[i].y);
            sctx.lineTo(pts[j].x, pts[j].y);
            sctx.stroke();
          }
        }
      }
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Glow kursor
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
    const glow = glowRef.current;
    if (!glow || reduce || !fine) return;
    const hero = glow.parentElement as HTMLElement;
    let raf: number | null = null;
    const move = (e: MouseEvent) => {
      if (raf) return;
      const r = hero.getBoundingClientRect();
      const mx = e.clientX - r.left;
      const my = e.clientY - r.top;
      raf = requestAnimationFrame(() => {
        glow.style.transform = `translate(${mx - 170}px, ${my - 170}px)`;
        raf = null;
      });
    };
    hero.addEventListener("mousemove", move);
    return () => {
      hero.removeEventListener("mousemove", move);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" id="stars" />
      <div ref={glowRef} aria-hidden="true" id="glowdot" />
    </>
  );
}
