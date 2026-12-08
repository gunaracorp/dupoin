import Reveal from "@/components/Reveal";

const INSIGHTS = [
  {
    name: "Market Analysis",
    icon: <path d="M2 12h4l3-9 4 18 3-9h6" />,
    desc: "Analisis pasar harian dari tim riset Dupoin: forex, emas, indeks, dan komoditas — arah tren, level kunci, dan skenario trading.",
  },
  {
    name: "Economic Calendar",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4" />
      </>
    ),
    desc: "Kalendar ekonomi real-time: rilis data makro berdampak (NFP, CPI, keputusan suku bunga) lengkap dengan waktu & perkiraan.",
  },
  {
    name: "Newsflash & Video Edukasi",
    icon: (
      <>
        <path d="M15.5 2 21 7.5 7.5 21H2v-5.5L15.5 2z" />
        <path d="M13 4.5l6.5 6.5" />
      </>
    ),
    desc: "Berita kilat pasar saat terjadi, sekilas info harian, dan video edukasi — dari pemula sampai strategi lanjutan.",
  },
];

export default function Insights() {
  return (
    <section id="insights">
      <div className="wrap">
        <Reveal cls="sec-head center">
          <span className="eyebrow">Insights Dupoin</span>
          <h2 className="h2">
            Berita & Analisis yang <span className="hl">Menggerakkan Pasar.</span>
          </h2>
          <p className="lead">
            Akses penuh ke Headline, Pandangan Pasar, Video, Sekilas Info, dan Kalendar Ekonomi — semua tersedia gratis di
            aplikasi dan web Dupoin.
          </p>
        </Reveal>
        <div className="grid3">
          {INSIGHTS.map((ins, i) => (
            <Reveal key={ins.name} cls={`card${i > 0 ? ` d${i}` : ""}`}>
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  {ins.icon}
                </svg>
              </div>
              <h3>{ins.name}</h3>
              <p>{ins.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
