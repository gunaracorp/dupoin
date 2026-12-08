"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Angka statistik yang menghitung naik saat masuk viewport (ease-out cubic).
 * Ada jaring pengaman 2.4 detik agar konten selalu tampil.
 */
export default function Counter({
  end,
  decimals = 0,
  prefix = "",
  suffix = "",
}: {
  end: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [val, setVal] = useState(end);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          setStarted(true);
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    const safety = window.setTimeout(() => setStarted(true), 2400);
    return () => {
      io.disconnect();
      window.clearTimeout(safety);
    };
  }, []);

  useEffect(() => {
    if (!started) return;
    let t0: number | null = null;
    let raf = 0;
    const dur = 1200;
    const step = (ts: number) => {
      if (t0 === null) t0 = ts;
      const k = Math.min(1, (ts - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      setVal(end * e);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [started, end]);

  return (
    <b ref={ref}>
      {prefix}
      {decimals ? val.toFixed(decimals) : Math.round(val)}
      {suffix}
    </b>
  );
}
