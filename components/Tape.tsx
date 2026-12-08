"use client";

/** Ticker tape harga — marquee CSS, berhenti saat di-hover. */
const TAPE_DATA: Array<[string, string, string, 0 | 1]> = [
  ["EURUSD", "1.0842", "+0.12%", 1],
  ["GBPUSD", "1.2731", "-0.08%", 0],
  ["USDJPY", "151.42", "+0.21%", 1],
  ["XAUUSD", "2,381.40", "+0.55%", 1],
  ["XAGUSD", "28.14", "+0.31%", 1],
  ["AUDUSD", "0.6592", "+0.09%", 1],
  ["USDCAD", "1.3564", "-0.05%", 0],
  ["USDCHF", "0.8912", "-0.11%", 0],
  ["NZDUSD", "0.6031", "+0.04%", 1],
  ["US30", "39,142", "+0.42%", 1],
  ["NAS100", "17,890", "+0.68%", 1],
  ["AAPL", "224.10", "+1.02%", 1],
  ["TSLA", "248.50", "-0.44%", 0],
  ["NVDA", "121.86", "+1.85%", 1],
];

function Items() {
  return (
    <>
      {TAPE_DATA.map(([sym, px, chg, up]) => (
        <span key={sym + chg} className="tape-item">
          <b>{sym}</b> {px}{" "}
          <span className={up ? "up" : "dn"}>
            {up ? "▲" : "▼"} {chg}
          </span>
        </span>
      ))}
    </>
  );
}

export default function Tape() {
  return (
    <div className="tape" aria-hidden="true">
      <div className="tape-track" id="tape">
        <Items />
        <Items />
      </div>
    </div>
  );
}
