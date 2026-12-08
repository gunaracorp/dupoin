import Reveal from "@/components/Reveal";

const PRODUCTS = [
  {
    name: "Forex",
    gold: false,
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.6 4 5.7 4 9s-1.5 6.4-4 9c-2.5-2.6-4-5.7-4-9s1.5-6.4 4-9z" />
      </>
    ),
    desc: "27+ pasangan mata uang mayor, minor & eksotik dengan likuiditas terbaik untuk scalping maupun swing.",
    specs: [
      ["Spread mulai dari", "0.0 pip"],
      ["Leverage", "1 : 100"],
      ["Margin", "Rendah"],
    ],
  },
  {
    name: "Metal — Emas & Perak",
    gold: true,
    icon: (
      <>
        <path d="M6 3h12l4 6-10 12L2 9l4-6z" />
        <path d="M2 9h20M9 3l3 6 3-6M12 21 9 9m3 12 3-12" />
      </>
    ),
    desc: "Lindungi portofolio dengan XAUUSD & XAGUSD. Instrumen favorit saat volatilitas pasar meningkat.",
    specs: [
      ["Spread mulai dari", "1 pip"],
      ["Leverage", "1 : 100"],
      ["Margin", "Rendah"],
    ],
  },
  {
    name: "Futures Indeks",
    gold: false,
    icon: (
      <>
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </>
    ),
    desc: "Indeks saham global & komoditas berjangka — ekspresi paling langsung untuk arah pasar jangka pendek.",
    specs: [
      ["Spread", "Kompetitif"],
      ["Biaya menginap", "Tanpa biaya"],
      ["Margin", "Rendah"],
    ],
  },
  {
    name: "Stocks — Saham AS",
    gold: false,
    icon: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
        <path d="M14 2v6h6M8 13h8M8 17h5" />
      </>
    ),
    desc: "30+ saham populer AS: Apple, Tesla, NVIDIA, Amazon, dan lainnya. Long atau short, cocok untuk pedagang harian.",
    specs: [
      ["Komisi mulai dari", "0.4%"],
      ["Posisi", "Long / Short"],
      ["Gaya", "Day trading"],
    ],
  },
  {
    name: "Local Commodities",
    gold: true,
    icon: (
      <>
        <path d="M21 8 12 3 3 8v8l9 5 9-5V8z" />
        <path d="M3 8l9 5 9-5M12 13v8" />
      </>
    ),
    desc: "Komoditas lokal bursa berjangka JFX tanpa pegang aset fisik: Emas 250gr (GOL250), CPO/minyak sawit, Olein & Kopi.",
    specs: [
      ["GOL250 · margin mulai", "Rp 1,5 jt"],
      ["Bursa", "JFX"],
      ["Kontrak", "Spot & Futures"],
    ],
  },
];

export default function Produk() {
  return (
    <section id="produk">
      <div className="wrap">
        <Reveal cls="sec-head center">
          <span className="eyebrow">Instrumen Perdagangan</span>
          <h2 className="h2">
            Lima Pasar Dunia. <span className="hl">Satu Akun Dupoin.</span>
          </h2>
          <p className="lead">
            Diversifikasi strategi Anda mulai dari kursi ruang tamu: lirik pasar valuta asing saat Asia terbuka, amankan
            emas saat New York ramai, pegang saham AS favorit, atau ekspor komoditas lokal bursa JFX — semuanya tanpa
            pindah-pindah platform.
          </p>
        </Reveal>
        <div className="grid-auto">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.name} cls={`card${i > 0 ? ` d${i % 4 === 0 ? 3 : i}` : ""}`}>
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  {p.icon}
                </svg>
              </div>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <div className="specs">
                {p.specs.map(([k, v]) => (
                  <span className="spec" key={v}>
                    {k} <b>{v}</b>
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
