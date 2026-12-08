export default function NotFound() {
  return (
    <>
      <style>{`
.nf-body{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center}
.nf-card{max-width:560px;width:100%;background:rgba(255,255,255,.04);border:1px solid var(--line);border-radius:24px;padding:clamp(30px,6vw,54px) clamp(22px,5vw,44px);box-shadow:0 30px 80px rgba(0,0,0,.5)}
.nf-logo{width:58px;height:58px;border-radius:14px;background:var(--teal);display:inline-flex;align-items:center;justify-content:center;margin-bottom:20px}
.nf-logo svg{width:34px;height:34px}
.nf-code{font-size:clamp(3.4rem,10vw,5.2rem);font-weight:800;letter-spacing:-.04em;background:linear-gradient(92deg,var(--teal),#2dd4bf 55%,var(--gold));-webkit-background-clip:text;background-clip:text;color:transparent}
.nf-card h1{font-size:clamp(1.2rem,3.4vw,1.6rem);margin:8px 0 12px}
.nf-card p{color:var(--mut);font-size:.95rem;margin-bottom:26px}
.nf-btns{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
.nf-hint{margin-top:22px;font-size:.78rem;color:var(--mut2)}
      `}</style>
      <div className="nf-body">
        <div className="nf-card">
          <span className="nf-logo" aria-hidden="true">
            <svg viewBox="0 0 64 64">
              <rect width="64" height="64" rx="14" fill="#3fc0c8" />
              <path d="M18 44V20h11c8 0 13 4.5 13 12s-5 12-13 12H18zm7-6h4c4 0 6-2.2 6-6s-2-6-6-6h-4v12z" fill="#071018" />
            </svg>
          </span>
          <div className="nf-code">404</div>
          <h1>Halaman Tidak Ditemukan</h1>
          <p>
            Halaman yang Anda cari mungkin sudah dipindahkan atau tidak pernah ada. Pasar tetap bergerak — jangan sampai
            ketinggalan.
          </p>
          <div className="nf-btns">
            <a className="btn b1" href="/">
              Kembali ke Beranda
            </a>
            <a className="btn b2" href="https://wa.me/6281296238817?text=Halo%20Ms.%20Maura%2C%20saya%20tadi%20menemukan%20halaman%20404%20di%20dupoin.web.id.">
              Chat Ms. Maura
            </a>
          </div>
          <p className="nf-hint">Dupoin Futures — Broker berlisensi BAPPEBTI sejak 2004</p>
        </div>
      </div>
    </>
  );
}
