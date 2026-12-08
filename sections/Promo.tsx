import Reveal from "@/components/Reveal";
import { waLink } from "@/lib/site";

const SWAP_CHIPS = ["EURUSD", "GBPUSD", "AUDUSD", "NZDUSD", "USDCAD", "USDCHF", "USDJPY", "XAUUSD", "XAGUSD"];

const CAMPS = [
  {
    name: "Trade & Win",
    gold: false,
    icon: (
      <>
        <path d="M12 20V10m-4 10v-6m8 6V4" />
        <path d="M3 20h18" />
      </>
    ),
    desc: "Tingkatkan aktivitas trading selama periode program, kumpulkan poin, dan pilih sendiri reward favoritmu.",
  },
  {
    name: "Trading Competitions",
    gold: false,
    icon: (
      <>
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6m12 5h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M9 14l3-3 3 3M12 11v7" />
        <path d="M18 4v5H6V4z" />
      </>
    ),
    desc: "Kompetisi trading demo & live berhadiah cash — uji strategi dan mental juara melawan trader lain.",
  },
  {
    name: "Lucky Draw",
    gold: false,
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v4l3 2" />
      </>
    ),
    desc: "Undian berhadiah eksklusif untuk trader aktif sepanjang periode kampanye — makin trading, makin besar peluangnya.",
  },
  {
    name: "Partner Program (IB)",
    gold: false,
    icon: (
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    desc: "Terbuka untuk semua: referensikan klien & terima komisi rebate berdasarkan volume trading mereka — payout instan.",
  },
  {
    name: "New Year Surprise",
    gold: true,
    icon: (
      <>
        <rect x="3" y="8" width="18" height="13" rx="2" />
        <path d="M12 8v13M3 12h18M12 8c-2 0-4-1-4-3s2-3 4-3c1.5 0 2.5 1 2.5 2S13.5 8 12 8zm0 0c2 0 4-1 4-3s-2-3-4-3" />
      </>
    ),
    desc: "Trade, unbox, dan raih hadiah menarik sebagai perayaan tahun baru bersama Dupoin.",
  },
  {
    name: "Anniversary Reward",
    gold: true,
    icon: <path d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 14.4 7.2 16.9l.9-5.4L4.2 7.7l5.4-.8L12 2z" />,
    desc: "Dupoin menginjak usia ke-5 — ikuti perayaannya dan buka hadiah-hadiah spesial untuk trader setia.",
  },
  {
    name: "Mikro Lot Program",
    gold: false,
    icon: (
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    ),
    desc: "Program khusus modal kecil: mulai 0.01 lot dengan risiko terkendali — sempurna untuk pemula.",
  },
];

export default function Promo() {
  return (
    <section id="promo" style={{ background: "linear-gradient(180deg,transparent,rgba(63,192,200,.04) 40%,transparent)" }}>
      <div className="wrap">
        <Reveal cls="sec-head center">
          <span className="eyebrow">Campaigns Resmi Dupoin</span>
          <h2 className="h2">
            Earn Rewards and Gifts <span className="hl">as You Trade.</span>
          </h2>
          <p className="lead">
            Delapan program promosi resmi yang berjalan sepanjang tahun — turunkan biaya trading, tambah nilai deposit, dan
            raih hadiah dari aktivitas Anda.
          </p>
        </Reveal>
        <div className="promo-grid">
          <Reveal cls="promo-main holo">
            <h3>🔥 Swap Promo — Trading Tanpa Biaya Menginap</h3>
            <p>
              Klien dengan akun Standar atau Zero dapat memperdagangkan instrumen populer tanpa dikenakan biaya semalam
              (swap). Aktif selama 7 hari pertama; pertahankan aktivitas trading ≥ 50% setiap 7 hari untuk terus menikmati
              promo.
            </p>
            <div className="chips">
              {SWAP_CHIPS.map((c) => (
                <span className="chip" key={c}>
                  {c}
                </span>
              ))}
            </div>
            <a
              className="btn btn-primary btn-lg"
              style={{ marginTop: 24 }}
              href={waLink("Halo Maura, saya mau aktifkan Promo Swap Dupoin untuk akun Standar/Zero. Boleh dibantu?")}
              target="_blank"
              rel="noopener"
            >
              Aktifkan Promo Swap Saya
            </a>
          </Reveal>
          <div className="promo-side">
            <Reveal cls="promo-mini d1">
              <h3>🎁 Welcome Reward hingga $100</h3>
              <p>
                Untuk trader baru: deposit pertama min. $200, trading sesuai syarat program, lalu klaim reward — langsung
                bisa ditarik. Ada juga varian <b style={{ color: "var(--txt)" }}>tanpa deposit awal</b> (Promo Account):
                cukup verifikasi identitas, keuntungan hingga $100 bisa dicairkan.
              </p>
            </Reveal>
            <Reveal cls="promo-mini d2">
              <h3>💰 Deposit Reward hingga $2.000</h3>
              <p>
                Bonus deposit resmi Dupoin — $100 dapat diklaim untuk setiap 20 lot volume closed trading, berlaku
                bertingkat sesuai ketentuan program.
              </p>
            </Reveal>
          </div>
        </div>
        <div className="camp-grid" style={{ marginTop: 22 }}>
          {CAMPS.map((c, i) => (
            <Reveal key={c.name} cls={`card${i % 4 !== 0 ? ` d${i % 4}` : ""}`}>
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  {c.icon}
                </svg>
              </div>
              <h3>{c.name}</h3>
              <p>{c.desc}</p>
            </Reveal>
          ))}
          <Reveal cls="card d3" style={{ borderColor: "var(--line2)" }}>
            <div className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M3 11l18-7-7 18-2.5-7.5L3 11z" />
              </svg>
            </div>
            <h3>Semua Campaign, Satu Maura</h3>
            <p>Minta daftar campaign terbaru + bantuan klaim langsung lewat WhatsApp — gratis, cepat, tanpa ribet.</p>
            <a
              className="btn btn-wa btn-sm"
              style={{ marginTop: 14, width: "100%" }}
              href={waLink("Halo Maura, saya mau info semua campaign & reward Dupoin yang sedang berjalan.")}
              target="_blank"
              rel="noopener"
            >
              Tanya Campaign Terbaru
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
