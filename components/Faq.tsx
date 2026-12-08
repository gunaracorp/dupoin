"use client";

import { useEffect, useRef, useState } from "react";
import { FAQ_ITEMS } from "@/lib/site";

/** Accordion FAQ — satu item terbuka, animasi tinggi halus (set tinggi via DOM). */
export default function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const listRef = useRef<Array<HTMLDivElement | null>>([]);

  const toggle = (i: number) => {
    if (openIdx === i) {
      const a = listRef.current[i];
      if (a) a.style.maxHeight = "";
      setOpenIdx(null);
      return;
    }
    if (openIdx !== null && listRef.current[openIdx]) {
      listRef.current[openIdx].style.maxHeight = "";
    }
    const a = listRef.current[i];
    if (a) a.style.maxHeight = a.scrollHeight + "px";
    setOpenIdx(i);
  };

  // Hitung ulang tinggi panel terbuka saat viewport berubah
  useEffect(() => {
    const onResize = () => {
      if (openIdx === null) return;
      const a = listRef.current[openIdx];
      if (a) a.style.maxHeight = a.scrollHeight + "px";
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [openIdx]);

  return (
    <div className="faq-list">
      {FAQ_ITEMS.map((item, i) => (
        <div key={i} className={`faq${openIdx === i ? " open" : ""}`}>
          <button className="faq-q" onClick={() => toggle(i)} aria-expanded={openIdx === i}>
            {item.q}
            <span className="pm">{openIdx === i ? "−" : "+"}</span>
          </button>
          <div
            className="faq-a"
            ref={(el) => {
              listRef.current[i] = el;
            }}
          >
            <p>{item.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
