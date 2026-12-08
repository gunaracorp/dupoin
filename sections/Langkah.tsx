import Reveal from "@/components/Reveal";

const STEPS = [
  { n: "1", t: "Chat Maura", d: "Klik tombol WhatsApp, sapa Maura, dan sampaikan tujuan trading Anda — gratis, tanpa komitmen." },
  { n: "2", t: "Registrasi & Verifikasi", d: "Daftar & unggah dokumen. Verifikasi pembukaan akun berjalan sepanjang waktu, akun siap ± 10 menit." },
  { n: "3", t: "Deposit", d: "Transfer bank mulai $10 (IDR/USD) — instan di bawah 5 menit, dibantu sampai masuk." },
  { n: "4", t: "Trading", d: "Pilih platform (ActsTrade, Dupoin App, MT5), lakukan transaksi pertama, pantau & kembangkan." },
];

export default function Langkah() {
  return (
    <section id="langkah" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal cls="sec-head center">
          <span className="eyebrow">Mulai dalam 10 Menit</span>
          <h2 className="h2">
            Empat Langkah Menuju <span className="hl">Transaksi Pertama.</span>
          </h2>
        </Reveal>
        <div className="steps">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} cls={`step${i > 0 ? ` d${i}` : ""}`}>
              <span className="num">{s.n}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
