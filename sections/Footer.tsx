import Image from "next/image";

const LICENSES = [
  "BAPPEBTI — 423/BAPPEBTI/SI/VII/2004",
  "OJK — 2025020000000412",
  "Bank Indonesia — 27/378/DPPK/Srt/B",
  "JFX — SPAB-064/BBJ/04/04",
  "KBI — 05/AK-KBI/PN/V/2024",
  "ASPEBTINDO — 0013/ANG-B/05/2024",
];

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Image src="/logo-footer.png" alt="Dupoin" width={431} height={180} style={{ height: 26, width: "auto", marginBottom: 14 }} />
            <p>
              PT Dupoin Futures Indonesia — perusahaan pialang perdagangan Forex, Metal, Futures, Stocks & Local
              Commodities. All-in-One Trading App yang menggabungkan teknologi, pasar keuangan, dan analitika untuk
              pengalaman perdagangan online yang mutakhir, edukatif, dan intuitif. Trade with a Trusted Broker.
            </p>
          </div>
          <div>
            <h4>Perizinan & Keanggotaan</h4>
            <ul>
              {LICENSES.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Kantor & Kontak</h4>
            <p>
              Noble House, Level 38, Unit 38.01,
              <br />
              Mega Kuningan No. 2, Jl. Dr. Ide Anak Agung Gde Agung Kav. E 4.2, Kuningan Timur, Setiabudi, Jakarta Selatan
              12950
            </p>
            <ul style={{ marginTop: 10 }}>
              <li>Website: www.dupoin.co.id</li>
              <li>Account Manager: Ms. Maura Shafitri</li>
              <li style={{ color: "var(--green)", fontWeight: 700 }}>WA: +62 812-9623-8817</li>
            </ul>
          </div>
        </div>
        <div className="risk">
          <b>Peringatan Risiko:</b> Perdagangan produk berjangka / derivatif (forex, metal, indeks, saham) menggunakan
          leverage mengandung risiko kerugian yang tinggi dan mungkin tidak sesuai untuk semua investor. Pergerakan harga
          dapat terjadi sangat cepat sehingga Anda dapat kehilangan sebagian atau seluruh modal. Kinerja masa lalu tidak
          mencerminkan kinerja masa depan. Pastikan Anda memahami sepenuhnya risiko yang terlibat sebelum bertransaksi, dan
          jangan pernah menggunakan dana yang tidak sanggup Anda tanggung kerugiannya.
        </div>
        <div className="copy">
          <span>© 2026 PT Dupoin Futures Indonesia. Hak cipta dilindungi.</span>
          <span>Landing page marketing · Account Manager Ms. Maura Shafitri · WhatsApp +62 812-9623-8817</span>
        </div>
      </div>
    </footer>
  );
}
