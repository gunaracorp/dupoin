import Reveal from "@/components/Reveal";

const PLATFORMS = [
  {
    name: "ActsTrade — Web",
    icon: (
      <>
        <rect x="2" y="4" width="20" height="14" rx="2" />
        <path d="M8 21h8m-4-3v3M6 12l3-3 3 2 4-4" />
      </>
    ),
    bars: ["30%", "55%", "40%", "75%", "60%", "90%", "70%"],
    desc: "Trading sederhana, cepat & andal langsung dari browser — tanpa instalasi, semua sistem operasi.",
    feats: ["Analisis grafik komprehensif", "Perdagangan sekali klik", "Wawasan pasar & video edukasi", "Deposit & penarikan langsung"],
  },
  {
    name: "Dupoin App — Mobile",
    icon: (
      <>
        <rect x="7" y="2" width="10" height="20" rx="2.5" />
        <path d="M11 18h2M9.5 6h5" />
      </>
    ),
    bars: ["45%", "70%", "50%", "85%", "60%", "95%", "75%"],
    desc: "Platform all-in-one paling mutakhir: buka akun, kelola dana, webinar live — semuanya dari genggaman.",
    feats: ["Analisis canggih & grafik lengkap", "Manajemen akun & dana mulus", "Update peristiwa ekonomi real-time", "Wawasan pasar & live webinar"],
  },
  {
    name: "MetaTrader 5",
    icon: <path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2z" />,
    bars: ["35%", "60%", "80%", "50%", "90%", "65%", "75%"],
    desc: "Standar kelas dunia untuk trader serius — kustomisasi penuh sesuai gaya trading Anda.",
    feats: ["Eksekusi cepat & jenis pesanan lengkap", "Trading otomatis (Expert Advisor)", "Back-testing strategi", "Notifikasi email & push"],
  },
];

export default function Platform() {
  return (
    <section id="platform">
      <div className="wrap">
        <Reveal cls="sec-head center">
          <span className="eyebrow">Platform Trading</span>
          <h2 className="h2">
            Pilih Medan Tempurmu. <span className="hl">Browser, HP, atau MT5.</span>
          </h2>
          <p className="lead">
            Tiga platform resmi Dupoin dengan kondisi trading yang konsisten — akun, dana, dan wawasan pasar tersinkron di
            semua perangkat.
          </p>
        </Reveal>
        <div className="grid3">
          {PLATFORMS.map((p, i) => (
            <Reveal key={p.name} cls={`card plat-card${i > 0 ? ` d${i}` : ""}`}>
              <div className="plat-ill">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
                  {p.icon}
                </svg>
                <div className="mini-bars">
                  {p.bars.map((h, j) => (
                    <i key={j} style={{ height: h }} />
                  ))}
                </div>
              </div>
              <h3>{p.name}</h3>
              <p style={{ marginBottom: 4 }}>{p.desc}</p>
              <ul className="plat-feats">
                {p.feats.map((f) => (
                  <li key={f}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
