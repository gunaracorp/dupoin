import { ImageResponse } from "next/og";

export const alt =
  "Dupoin Futures — Broker Berlisensi BAPPEBTI sejak 2004 · dupoin.web.id";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** OG image digenerate otomatis saat build (Satori) — desain konsisten dengan identitas situs. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "70px 80px",
          backgroundColor: "#04090f",
          backgroundImage: "linear-gradient(180deg, #04090f 0%, #0b1725 100%)",
          color: "#eef6fa",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: 6,
            backgroundColor: "#3fc0c8",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            color: "#3fc0c8",
            fontSize: 25,
            fontWeight: 700,
            letterSpacing: 2,
          }}
        >
          PT DUPOIN FUTURES INDONESIA · BAPPEBTI 423/BAPPEBTI/SI/VII/2004
        </div>
        <div style={{ display: "flex", fontSize: 62, fontWeight: 800, marginTop: 28, lineHeight: 1.1 }}>
          All-in-One Trading App
        </div>
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700, color: "#3fc0c8", marginTop: 10 }}>
          Forex · Emas · Futures · Saham AS
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 36, color: "#c8d8e4", fontSize: 29 }}>
          {[
            "Spread mulai 0.0 pip  ·  Leverage 1:100",
            "Akun aktif ± 10 menit  ·  Deposit instan < 5 menit",
            "Ditemani Account Manager — Ms. Maura Shafitri",
          ].map((line) => (
            <div key={line} style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: "#f2b544", display: "flex" }} />
              {line}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 28, marginTop: 48 }}>
          <div
            style={{
              display: "flex",
              padding: "14px 36px",
              borderRadius: 28,
              backgroundColor: "#3fc0c8",
              color: "#04252a",
              fontSize: 34,
              fontWeight: 800,
            }}
          >
            dupoin.web.id
          </div>
          <div style={{ display: "flex", color: "#9fb2c1", fontSize: 29 }}>Trade with a Trusted Broker</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
