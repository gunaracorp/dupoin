"use client";

import { useEffect, useRef } from "react";

/**
 * Pembungkus animasi scroll-reveal (menggantikan class .rv di versi statis).
 * Class CSS visualnya diteruskan lewat prop `cls`, observer menambahkan "in".
 * Ada jaring pengaman: semua konten tampil maksimal 2.4 detik setelah mount.
 */
export default function Reveal({
  cls = "",
  style,
  children,
}: {
  cls?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    io.observe(el);
    const safety = window.setTimeout(() => el.classList.add("in"), 2400);
    return () => {
      io.disconnect();
      window.clearTimeout(safety);
    };
  }, []);

  return (
    <div ref={ref} className={cls ? `rv ${cls}` : "rv"} style={style}>
      {children}
    </div>
  );
}
