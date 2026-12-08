import Reveal from "@/components/Reveal";
import Tilt from "@/components/Tilt";
import { waLink } from "@/lib/site";

const ACCOUNTS = [
  {
    name: "Akun Mikro",
    price: "Mulai <b>$50</b> <small>/ 0.01 lot</small>",
    tag: null,
    featured: false,
    feats: [
      "Modal & ukuran kontrak kecil — ideal pemula",
      "Spread fixed 1.7 pips",
      "Komisi $1 per lot (Forex & Metal)",
      "Volume 0.01 – 1 lot per trade",
      "Perlindungan saldo negatif",
    ],
    cta: "Aktifkan Akun Mikro",
    wa: "Halo Maura, saya mau aktifkan Akun Mikro Dupoin (mulai $50). Boleh dibantu?",
    btn: "btn-ghost",
  },
  {
    name: "Akun Standar",
    price: "Mulai <b>$200</b> <small>deposit</small>",
    tag: "Terpopuler",
    featured: true,
    feats: [
      "Kategori default seluruh trader Dupoin",
      "Spread fixed 1.2 pips",
      "Komisi $1 per lot (Forex & Metal)",
      "Volume 0.1 – 50 lot · maks 200 order",
      "Perlindungan saldo negatif",
    ],
    cta: "Buka Akun Standar",
    wa: "Halo Maura, saya mau buka Akun Standar Dupoin (mulai $200). Boleh dibantu?",
    btn: "btn-primary",
  },
  {
    name: "Akun Zero",
    price: "Total deposit <b>$5,000</b> <small>+</small>",
    tag: "Pro",
    featured: false,
    feats: [
      "Upgrade dari Akun Standar",
      "Spread raw floating 0.0 pip",
      "Komisi $7 per lot (Forex & Metal)",
      "Volume 0.1 – 50 lot · maks 200 order",
      "Perlindungan saldo negatif",
    ],
    cta: "Upgrade ke Zero",
    wa: "Halo Maura, saya mau upgrade ke Akun Zero Dupoin (spread raw 0.0). Boleh dibantu?",
    btn: "btn-ghost",
  },
];

const SPECS: Array<[string, string, string, string]> = [
  ["Spread mulai dari", "1.7 pips", "1.2 pips", "0.0 pip"],
  ["Tipe spread", "Fixed", "Fixed", "Floating"],
  ["Leverage", "1 : 100", "1 : 100", "1 : 100"],
  ["Komisi Forex / Metal", "$1 / lot", "$1 / lot", "$7 / lot"],
  ["Komisi Futures", "$1 / lot", "$1 / lot", "$1 / lot"],
  ["Komisi Stocks", "0.4%", "0.4%", "0.4%"],
  ["Minimal deposit", "$50", "$200", "$5,000"],
  ["Volume minimal / maks per trade", "0.01 / 1 lot", "0.1 / 50 lots", "0.1 / 50 lots"],
  ["Maksimum total posisi", "100 orders", "200 orders", "200 orders"],
  ["Maksimum net positions", "1 lot", "200 lots", "200 lots"],
  ["Batas & level stop", "Mulai 30 poin", "Mulai 30 poin", "Mulai 30 poin"],
  ["Margin call / Stop-out", "100% / 20%", "100% / 20%", "100% / 20%"],
  ["Promo Swap", "Tersedia*", "Tersedia*", "Tersedia*"],
  ["Perlindungan saldo negatif", "Ya", "Ya", "Ya"],
];

export default function Akun() {
  return (
    <section id="akun" style={{ background: "linear-gradient(180deg,transparent,rgba(63,192,200,.045) 30%,transparent)" }}>
      <div className="wrap">
        <Reveal cls="sec-head center">
          <span className="eyebrow">Tipe Akun</span>
          <h2 className="h2">
            Trading Accounts Tailored to <span className="hl">Your Goals.</span>
          </h2>
          <p className="lead">
            Tiga tipe akun yang dirancang menyesuaikan kebutuhan & tujuan trading Anda: mulai kecil dengan Mikro, seimbang
            dengan Standar, atau efisiensi biaya maksimal dengan Zero spread raw.
          </p>
        </Reveal>
        <div className="grid3">
          {ACCOUNTS.map((a, i) => (
            <Reveal key={a.name} cls={i === 1 ? "d1" : i === 2 ? "d2" : ""}>
              <Tilt
                cls="card acc-card holo"
                style={a.featured ? { borderColor: "var(--line2)", boxShadow: "0 0 40px rgba(63,192,200,.10)" } : undefined}
              >
                {a.tag && <span className={`tag${a.tag === "Pro" ? " gd" : ""}`}>{a.tag}</span>}
                <h3>{a.name}</h3>
                <div className="acc-price" dangerouslySetInnerHTML={{ __html: a.price }} />
                <ul className="acc-feats">
                  {a.feats.map((f) => (
                    <li key={f}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a className={`btn ${a.btn}`} href={waLink(a.wa)} target="_blank" rel="noopener">
                  {a.cta}
                </a>
              </Tilt>
            </Reveal>
          ))}
        </div>
        <Reveal cls="scroll-x">
          <table>
            <thead>
              <tr>
                <th>Spesifikasi</th>
                <th>Mikro</th>
                <th>Standar</th>
                <th>Zero</th>
              </tr>
            </thead>
            <tbody>
              {SPECS.map((row) => (
                <tr key={row[0]}>
                  <td>{row[0]}</td>
                  <td>{row[1]}</td>
                  <td>{row[2]}</td>
                  <td>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <p className="tbl-note">
          * Syarat & ketentuan berlaku. Komisi stocks 0.4% untuk semua tipe akun. Produk tersedia: Forex, Metal, Futures,
          Stocks & Local Commodities di seluruh tipe akun.
        </p>
      </div>
    </section>
  );
}
