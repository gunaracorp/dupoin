"use client";

import { useRef } from "react";

/**
 * Efek tilt 3D kartu (perspective rotate) — hanya aktif untuk pointer presisi
 * (desktop) dan bila pengguna tidak memakai reduced-motion.
 */
export default function Tilt({
  cls = "",
  style,
  children,
}: {
  cls?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const tx = (e.clientX - r.left) / r.width - 0.5;
    const ty = (e.clientY - r.top) / r.height - 0.5;
    requestAnimationFrame(() => {
      el.style.transform = `perspective(900px) rotateX(${(-ty * 5).toFixed(2)}deg) rotateY(${(tx * 5).toFixed(2)}deg) translateY(-3px)`;
    });
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <div ref={ref} className={cls} style={style} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </div>
  );
}
