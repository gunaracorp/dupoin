import Reveal from "@/components/Reveal";

function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function Dana() {
  return (
    <section id="dana">
      <div className="wrap">
        <Reveal cls="sec-head center">
          <span className="eyebrow">Deposit & Penarikan</span>
          <h2 className="h2">
            Dana Secepat <span className="hl">Sinyal Anda.</span>
          </h2>
          <p className="lead">
            Keamanan dana nasabah adalah prioritas utama — seluruh dana disimpan dalam rekening bank terpisah yang
            diotorisasi BAPPEBTI.
          </p>
        </Reveal>
        <div className="fund">
          <Reveal cls="fund-card">
            <h3>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth={2}>
                <path d="M12 5v14m-7-7h14" />
              </svg>
              Deposit
            </h3>
            <div className="big-time">
              {"< 5 menit"} <small>· instan</small>
            </div>
            <p>Transfer bank, diproses kapan saja.</p>
            <ul className="fund-feats">
              <li>
                <Check />
                Minimal deposit <b style={{ color: "var(--txt)" }}>&nbsp;10 USD</b>
              </li>
              <li>
                <Check />
                Mata uang: IDR & USD
              </li>
              <li>
                <Check />
                Waktu operasional: kapan saja
              </li>
              <li>
                <Check />
                Atas nama PT Dupoin Futures Indonesia
              </li>
            </ul>
            <p className="fund-note">
              Rekening perusahaan terpisah & diotorisasi BAPPEBTI. Panduan transfer bank langkah demi langkah dibantu
              langsung oleh Ms. Maura via WhatsApp.
            </p>
          </Reveal>
          <Reveal cls="fund-card d1">
            <h3>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth={2}>
                <path d="M12 19V5m-7 7h14" />
              </svg>
              Penarikan Dana
            </h3>
            <div className="big-time">
              {"< 10 menit"} <small>· instan</small>
            </div>
            <p>Profit Anda, hak Anda — cair cepat.</p>
            <ul className="fund-feats">
              <li>
                <Check />
                Minimal penarikan <b style={{ color: "var(--txt)" }}>&nbsp;10 USD</b>
              </li>
              <li>
                <Check />
                Mata uang: IDR & USD
              </li>
              <li>
                <Check />
                Selama jam operasional kerja
              </li>
              <li>
                <Check />
                Hanya ke rekening atas nama yang sama
              </li>
            </ul>
            <p className="fund-note">
              Bank Anda mungkin mengenakan biaya transaksi tambahan — rujuk jumlah yang diterima sesungguhnya. Waktu
              proses dapat bervariasi sesuai informasi penarikan.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
