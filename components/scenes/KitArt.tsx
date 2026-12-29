/**
 * Concept elevations of the branded activation kit (flat front views, Keystone navy + cyan).
 * Drawn in SVG so they stay crisp and on-brand; real production drawings come after approval.
 */
const NAVY = "#142142";
const DEEP = "#1c2b5e";
const CYAN = "#5ec4dc";
const ICE = "#b3e4ee";

function Mark({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  // simplified cube cross
  const c = (cx: number, cy: number, f: string) => <rect x={cx} y={cy} width={9 * s} height={9 * s} rx={1.5 * s} fill={f} transform={`rotate(45 ${cx + 4.5 * s} ${cy + 4.5 * s})`} />;
  return (
    <g>
      {c(x + 9 * s, y, ICE)}
      {c(x, y + 9 * s, CYAN)}
      {c(x + 18 * s, y + 9 * s, CYAN)}
      {c(x + 9 * s, y + 18 * s, ICE)}
      {c(x + 9 * s, y + 9 * s, "#7fd0e3")}
    </g>
  );
}

function Word({ x, y, size = 14, fill = "#fff", anchor = "start" }: { x: number; y: number; size?: number; fill?: string; anchor?: "start" | "middle" }) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={800} fill={fill} fontFamily="Inter Tight, Inter, sans-serif" textAnchor={anchor} letterSpacing={-0.3}>
      KeyMobile
    </text>
  );
}

function QR({ x, y, s = 18 }: { x: number; y: number; s?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={s} height={s} rx={2} fill="#fff" />
      <rect x={x + 3} y={y + 3} width={5} height={5} fill={NAVY} />
      <rect x={x + s - 8} y={y + 3} width={5} height={5} fill={NAVY} />
      <rect x={x + 3} y={y + s - 8} width={5} height={5} fill={NAVY} />
      <rect x={x + s - 7} y={y + s - 7} width={3} height={3} fill={NAVY} />
    </g>
  );
}

export function KitArt({ kind, className = "" }: { kind: string; className?: string }) {
  const common = { className, viewBox: "0 0 240 170", xmlns: "http://www.w3.org/2000/svg" } as const;
  switch (kind) {
    case "kiosk":
      return (
        <svg {...common}>
          <rect x="40" y="18" width="160" height="22" rx="4" fill={NAVY} />
          <Mark x={52} y={20} s={0.55} />
          <Word x={74} y={34} size={13} />
          <rect x="52" y="40" width="6" height="70" fill="#2a355c" />
          <rect x="182" y="40" width="6" height="70" fill="#2a355c" />
          <rect x="70" y="56" width="100" height="62" rx="4" fill="#0b1230" stroke={CYAN} strokeWidth="1.2" />
          <text x="120" y="80" fontSize="9" fill="#fff" textAnchor="middle" fontWeight={700}>Discovery Day</text>
          <text x="120" y="94" fontSize="7" fill={ICE} textAnchor="middle">Upgrade · Learn · Explore</text>
          <rect x="40" y="110" width="160" height="44" rx="4" fill={DEEP} />
          <rect x="40" y="110" width="160" height="5" fill={CYAN} />
          <QR x={52} y={124} s={22} />
          <text x="82" y="134" fontSize="8" fill="#fff" fontWeight={700}>Scan to download</text>
          <text x="82" y="145" fontSize="6.5" fill={ICE}>We never ask for your PIN or OTP</text>
        </svg>
      );
    case "booth":
      return (
        <svg {...common}>
          <rect x="150" y="10" width="56" height="140" rx="3" fill={NAVY} />
          <Mark x={164} y={22} s={0.9} />
          <Word x={178} y={78} size={10} anchor="middle" />
          <text x="178" y="96" fontSize="7" fill={ICE} textAnchor="middle">Your life is moving.</text>
          <text x="178" y="106" fontSize="7" fill={ICE} textAnchor="middle">Your banking should too.</text>
          <QR x={169} y={118} s={18} />
          <rect x="30" y="92" width="112" height="58" rx="4" fill={DEEP} />
          <rect x="30" y="92" width="112" height="6" fill={CYAN} />
          <Word x={86} y={128} size={14} anchor="middle" />
          <rect x="56" y="74" width="26" height="18" rx="2" fill="#0b1230" stroke={ICE} strokeWidth="0.8" />
          <rect x="92" y="78" width="14" height="14" rx="2" fill="#0b1230" stroke={ICE} strokeWidth="0.8" />
        </svg>
      );
    case "pos":
      return (
        <svg {...common}>
          <rect x="20" y="20" width="200" height="30" rx="3" fill={NAVY} />
          <Mark x={30} y={24} s={0.7} />
          <Word x={60} y={41} size={14} />
          <text x="210" y="40" fontSize="8" fill={CYAN} textAnchor="end" fontWeight={700}>KeyMobile point</text>
          <rect x="20" y="50" width="200" height="100" fill="#e9e2d3" opacity=".15" />
          <rect x="34" y="64" width="80" height="70" rx="3" fill="#0b1230" stroke={ICE} strokeWidth="0.8" />
          <text x="74" y="92" fontSize="8" fill="#fff" textAnchor="middle" fontWeight={700}>Ask about</text>
          <text x="74" y="104" fontSize="8" fill="#fff" textAnchor="middle" fontWeight={700}>KeyMobile</text>
          <QR x={130} y={70} s={30} />
          <rect x="128" y="108" width="80" height="34" rx="3" fill={DEEP} />
          <text x="168" y="128" fontSize="7" fill={ICE} textAnchor="middle">Agent demo station</text>
        </svg>
      );
    case "tent":
      return (
        <svg {...common}>
          <path d="M30 60 L120 18 L210 60 Z" fill={NAVY} />
          <rect x="30" y="60" width="180" height="16" fill={CYAN} />
          <Word x={120} y={72} size={11} fill={NAVY} anchor="middle" />
          <Mark x={108} y={32} s={0.7} />
          <rect x="34" y="76" width="4" height="78" fill="#2a355c" />
          <rect x="202" y="76" width="4" height="78" fill="#2a355c" />
          <rect x="60" y="112" width="120" height="42" rx="3" fill={DEEP} />
          <text x="120" y="130" fontSize="8" fill="#fff" textAnchor="middle" fontWeight={700}>Demo station</text>
          <text x="120" y="143" fontSize="6.5" fill={ICE} textAnchor="middle">Assisted install · approved demo journeys</text>
        </svg>
      );
    case "van":
      return (
        <svg {...common}>
          <path d="M20 58 h140 v70 h-140 z" fill={NAVY} />
          <path d="M160 74 h34 l22 26 v28 h-56 z" fill={DEEP} />
          <path d="M166 80 h24 l14 18 h-38 z" fill="#0b1230" stroke={ICE} strokeWidth="0.6" />
          <rect x="20" y="58" width="140" height="6" fill={CYAN} />
          <Mark x={32} y={74} s={1} />
          <Word x={70} y={96} size={19} />
          <text x="70" y="112" fontSize="8" fill={ICE}>The key to every moment that matters.</text>
          <circle cx="58" cy="132" r="14" fill="#11151f" />
          <circle cx="58" cy="132" r="6" fill="#6b7585" />
          <circle cx="186" cy="132" r="14" fill="#11151f" />
          <circle cx="186" cy="132" r="6" fill="#6b7585" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect x="20" y="14" width="200" height="100" rx="4" fill={NAVY} />
          <rect x="20" y="14" width="200" height="6" fill={CYAN} />
          <Mark x={34} y={34} s={1} />
          <Word x={64} y={54} size={16} />
          <text x="64" y="70" fontSize="7" fill={ICE}>Live demo station</text>
          <rect x="160" y="34" width="48" height="64" rx="3" fill="#0b1230" stroke={ICE} strokeWidth="0.8" />
          <rect x="40" y="114" width="160" height="40" rx="3" fill={DEEP} />
          <rect x="70" y="100" width="22" height="14" rx="2" fill="#0b1230" stroke={ICE} strokeWidth="0.6" />
          <rect x="148" y="100" width="22" height="14" rx="2" fill="#0b1230" stroke={ICE} strokeWidth="0.6" />
          <text x="120" y="138" fontSize="8" fill="#fff" textAnchor="middle" fontWeight={700}>KeyMobile Discovery Stand</text>
        </svg>
      );
  }
}
