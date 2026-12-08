import Reveal from "@/components/Reveal";

const AWARDS = [
  { yr: "2025", t: "Most Trusted Broker", by: "by CNN" },
  { yr: "2023", t: "Best Broker in Indonesia", by: "Penghargaan industri" },
  { yr: "A+++", t: "Rating Tertinggi", by: "dari BAPPEBTI" },
];

const WHY = [
  { n: "01", t: "Solusi dalam Satu Genggaman", d: "Registrasi, buka akun, deposit & penarikan, hingga transaksi — semua lancar lewat web dan aplikasi." },
  { n: "02", t: "Tipe Akun Variatif", d: "Spread kompetitif mulai 1 pip untuk emas dan 0.0 pip untuk forex — biaya transaksi lebih rendah." },
  { n: "03", t: "Platform Beragam", d: "ActsTrade, Dupoin App, dan MetaTrader 5 dengan leverage hingga 100 kali." },
  { n: "04", t: "Dana Masuk Keluar Efisien", d: "Multi-mata uang via layanan API — sebagian besar transaksi instan selama jam kerja." },
  { n: "05", t: "Verifikasi Sepanjang Waktu", d: "Layanan verifikasi pembukaan akun berkelanjutan — akses trading cepat tanpa menunggu lama." },
  { n: "06", t: "Alat & Layanan Komprehensif", d: "Analisis pasar, berita real-time, pelatihan & edukasi untuk meningkatkan kualitas trading Anda." },
  { n: "07", t: "Program Trader", d: "Ikut program mikro lot, promo swap, dan berbagai program lainnya untuk optimasi profitabilitas." },
  { n: "08", t: "Promosi Sepanjang Tahun", d: "Deposit Reward, Welcome Reward, dan rangkaian promosi lain sepanjang tahun." },
];

export default function Keunggulan() {
  return (
    <section id="keunggulan" style={{ background: "linear-gradient(180deg,transparent,rgba(242,181,68,.035) 45%,transparent)" }}>
      <div className="wrap">
        <Reveal cls="sec-head center">
          <span className="eyebrow">Kenapa Dupoin</span>
          <h2 className="h2">
            Broker yang <span className="hl">Dipercaya Pasar</span> — Bukan Sekadar Klaim.
          </h2>
          <p className="lead">Lisensi berlapis, penghargaan independen, dan infrastruktur yang bekerja untuk Anda setiap saat.</p>
        </Reveal>
        <div className="awards">
          {AWARDS.map((a, i) => (
            <Reveal key={a.t} cls={`award${i > 0 ? ` d${i}` : ""}`}>
              <span className="yr">{a.yr}</span>
              <b>{a.t}</b>
              <span>{a.by}</span>
            </Reveal>
          ))}
        </div>
        <div className="why-grid">
          {WHY.map((w, i) => (
            <Reveal key={w.n} cls={`why${i % 4 !== 0 ? ` d${i % 4}` : ""}`}>
              <span className="n">{w.n}</span>
              <h3>{w.t}</h3>
              <p>{w.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
