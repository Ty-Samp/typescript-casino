import { redCheck } from "./RouletteHelpers";

// The practice table uses 1–36, with no zero pocket.
const pockets = [
  32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13,
  36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20,
  14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26,
];

export default function RouletteWheel({ winner }: { winner: number | null }) {
  const color = winner === null ? "" : redCheck(winner) ? "red" : "black";

  return (
    <div className="wheelContainer">
      <svg viewBox="-250 -250 500 500" aria-hidden="true">
        <defs>
          <linearGradient id="brass" x2="85%" y2="100%">
            <stop stopColor="#85501e" />
            <stop offset=".24" stopColor="#fff1ad" />
            <stop offset=".47" stopColor="#bb772c" />
            <stop offset=".76" stopColor="#ffe59b" />
            <stop offset="1" stopColor="#885219" />
          </linearGradient>
          <radialGradient id="wood">
            <stop stopColor="#170e09" />
            <stop offset=".48" stopColor="#8f4023" />
            <stop offset=".68" stopColor="#32140d" />
            <stop offset=".88" stopColor="#180c09" />
            <stop offset=".94" stopColor="#a95627" />
            <stop offset="1" stopColor="#32130b" />
          </radialGradient>
        </defs>
        <circle r="245" fill="url(#wood)" stroke="url(#brass)" strokeWidth="7" />
        <circle r="225" fill="#101820" stroke="url(#brass)" strokeWidth="5" />
        {pockets.map((n, i) => (
          <g key={n} transform={`rotate(${i * 10})`}>
            <path d="M-19.26 -220.16 A221 221 0 0 1 19.26 -220.16 L14.56 -166.36 A167 167 0 0 0 -14.56 -166.36 Z"
              fill={redCheck(n) ? "#b42539" : "#101820"} stroke="#e4bd77" />
            <text y="-188" fill="white" textAnchor="middle" fontSize="19" fontWeight="700">{n}</text>
            <path d="M-14.56 -166.36 L-12.55 -143.45" stroke="#eac98a" strokeWidth="2" />
            {winner === n && <circle cy="-155" r="9" fill="#fff8dd" />}
          </g>
        ))}
        <circle r="144" fill="url(#wood)" stroke="url(#brass)" strokeWidth="6" />
        <circle r="130" fill="none" stroke="#c98f52" />
        <circle r="103" fill="url(#brass)" />
      </svg>
      <output className={`wheelResult ${color}`} aria-live="polite" aria-atomic="true">
        {winner === null ? (
          <span>Roulette</span>
        ) : (
          <>
            <span>Winner</span>
            <strong>{winner}</strong>
            <span>{color}</span>
          </>
        )}
      </output>
    </div>
  );
}
