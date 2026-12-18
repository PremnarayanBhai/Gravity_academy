import type { ArtId } from "@/data/courses";

/*
 * Original "clay" educational illustrations drawn as SVG (no external assets).
 * Each composition is built from small shaded primitives so cards stay light and crisp.
 */

const I = "#30318f";
const N = "#1b1d55";
const G = "#ffcb05";
const GD = "#e9a800";
const L = "#c9cdfb";
const C = "#f2876b";
const P = "#fffdf6";

type At = { x: number; y: number; s?: number; r?: number };
const tf = ({ x, y, s = 1, r = 0 }: At) => `translate(${x} ${y}) rotate(${r}) scale(${s})`;

function Book({ c = I, spine = N, ...at }: At & { c?: string; spine?: string }) {
  return (
    <g transform={tf(at)}>
      <rect x="0" y="0" width="96" height="20" rx="5" fill={c} />
      <rect x="6" y="4" width="84" height="12" rx="2" fill={P} />
      <rect x="0" y="0" width="12" height="20" rx="4" fill={spine} />
      <rect x="40" y="8" width="34" height="3" rx="1.5" fill={c} opacity="0.25" />
    </g>
  );
}
function Pencil(at: At) {
  return (
    <g transform={tf(at)}>
      <rect x="0" y="0" width="88" height="12" rx="3" fill={G} />
      <rect x="0" y="0" width="88" height="4" rx="2" fill="#fff27a" />
      <rect x="-10" y="0" width="12" height="12" rx="3" fill="#f4a3a8" />
      <rect x="-1" y="0" width="6" height="12" fill="#c9cbe0" />
      <path d="M88 0 L104 6 L88 12 Z" fill="#ddb084" />
      <path d="M99 4 L104 6 L99 8 Z" fill="#3a3a48" />
    </g>
  );
}
function Notebook(at: At) {
  return (
    <g transform={tf(at)}>
      <rect x="0" y="0" width="70" height="86" rx="8" fill={I} />
      <rect x="8" y="4" width="62" height="78" rx="5" fill={P} />
      {[18, 30, 42, 54, 66].map((y) => (
        <rect key={y} x="16" y={y} width={y === 18 ? 30 : 46} height="2.5" rx="1" fill={L} />
      ))}
      <rect x="14" y="4" width="2" height="78" fill={C} opacity="0.5" />
    </g>
  );
}
function Flask(at: At) {
  return (
    <g transform={tf(at)}>
      <path d="M22 0 h20 v26 l22 44 a8 8 0 0 1 -7 12 h-50 a8 8 0 0 1 -7 -12 l22 -44 z" fill="#eef0ff" stroke={I} strokeWidth="4" strokeLinejoin="round" />
      <path d="M12 56 h40 l10 18 a4 4 0 0 1 -4 6 h-52 a4 4 0 0 1 -4 -6 z" fill={G} />
      <circle cx="26" cy="66" r="3.5" fill="#fff" opacity="0.8" />
      <circle cx="38" cy="60" r="2.5" fill="#fff" opacity="0.8" />
      <rect x="18" y="-4" width="28" height="8" rx="4" fill={I} />
    </g>
  );
}
function Calculator(at: At) {
  return (
    <g transform={tf(at)}>
      <rect x="0" y="0" width="58" height="76" rx="10" fill={I} />
      <rect x="8" y="8" width="42" height="16" rx="4" fill={L} />
      <rect x="30" y="13" width="15" height="6" rx="2" fill={I} opacity="0.6" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={8 + c * 15} y={31 + r * 14} width="11" height="9" rx="3" fill={r === 2 && c === 2 ? G : "#5557b8"} />),
      )}
    </g>
  );
}
function Chart(at: At & { arrow?: boolean }) {
  return (
    <g transform={tf(at)}>
      <rect x="0" y="0" width="84" height="66" rx="10" fill="#fff" />
      {[18, 30, 22, 44].map((h, i) => (
        <rect key={i} x={12 + i * 17} y={56 - h} width="11" height={h} rx="3" fill={i === 3 ? G : i % 2 ? I : L} />
      ))}
      {at.arrow !== false && <path d="M10 40 L32 26 L48 34 L74 12" fill="none" stroke={C} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />}
      {at.arrow !== false && <path d="M64 11 L75 11 L74 22" fill="none" stroke={C} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />}
    </g>
  );
}
function Atom(at: At) {
  return (
    <g transform={tf(at)} fill="none" strokeWidth="4">
      {[0, 60, 120].map((r) => (
        <ellipse key={r} cx="0" cy="0" rx="44" ry="16" stroke={r === 60 ? GD : I} transform={`rotate(${r})`} />
      ))}
      <circle cx="0" cy="0" r="10" fill={C} stroke="none" />
      <circle cx="44" cy="0" r="5" fill={G} stroke="none" />
      <circle cx="-22" cy="-38" r="5" fill={I} stroke="none" />
    </g>
  );
}
function Target(at: At) {
  return (
    <g transform={tf(at)}>
      <circle r="34" fill="#fff" />
      <circle r="34" fill="none" stroke={I} strokeWidth="6" />
      <circle r="21" fill="none" stroke={G} strokeWidth="6" />
      <circle r="9" fill={I} />
      <path d="M2 -2 L36 -36" stroke={N} strokeWidth="4" strokeLinecap="round" />
      <path d="M30 -44 L40 -40 L44 -30 L36 -36 Z" fill={C} />
    </g>
  );
}
function Cap(at: At) {
  return (
    <g transform={tf(at)}>
      <path d="M18 34 v18 c0 8 52 8 52 0 v-18" fill={N} />
      <path d="M44 4 L88 26 L44 48 L0 26 Z" fill={I} />
      <path d="M44 4 L88 26 L44 30 L0 26 Z" fill="#4446ad" />
      <circle cx="44" cy="26" r="4" fill={G} />
      <path d="M44 26 L74 36 v20" stroke={G} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M70 54 h8 l-2 12 h-4 z" fill={G} />
    </g>
  );
}
function Globe(at: At) {
  return (
    <g transform={tf(at)}>
      <circle r="32" fill={L} />
      <path d="M-20 -18 c10 -6 18 2 14 10 c-4 8 -16 6 -18 16 c-2 6 -10 2 -10 -6 c0 -10 6 -16 14 -20z M8 -26 c8 0 16 6 14 12 c-2 4 -10 2 -12 8 c-2 4 4 10 -2 14 c-6 2 -8 -8 -8 -14 c0 -8 0 -20 8 -20z" fill={I} />
      <path d="M-42 6 a44 44 0 0 0 84 -12" fill="none" stroke={GD} strokeWidth="4" strokeLinecap="round" />
      <rect x="-4" y="36" width="8" height="10" fill={GD} />
      <rect x="-20" y="44" width="40" height="8" rx="4" fill={G} />
    </g>
  );
}
function OpenBook(at: At) {
  return (
    <g transform={tf(at)}>
      <path d="M0 8 Q 30 -2 56 8 V60 Q 30 50 0 60 Z" fill={P} stroke={I} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M112 8 Q 82 -2 56 8 V60 Q 82 50 112 60 Z" fill="#fff" stroke={I} strokeWidth="3.5" strokeLinejoin="round" />
      {[20, 30, 40].map((y) => (
        <g key={y}>
          <path d={`M10 ${y} Q 30 ${y - 5} 46 ${y}`} stroke={L} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d={`M66 ${y} Q 82 ${y - 5} 102 ${y}`} stroke={L} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}
function Dna(at: At) {
  const pts = Array.from({ length: 7 }, (_, i) => i);
  return (
    <g transform={tf(at)}>
      {pts.map((i) => {
        const y = i * 13;
        const w = Math.sin(i * 0.9) * 20;
        return (
          <g key={i}>
            <path d={`M${-w} ${y} L${w} ${y}`} stroke={L} strokeWidth="4" strokeLinecap="round" />
            <circle cx={-w} cy={y} r="5.5" fill={I} />
            <circle cx={w} cy={y} r="5.5" fill={i % 2 ? G : C} />
          </g>
        );
      })}
    </g>
  );
}
function Heart(at: At) {
  return (
    <g transform={tf(at)}>
      <path d="M0 10 C -4 -6 -26 -6 -26 10 C -26 24 -6 34 0 42 C 6 34 26 24 26 10 C 26 -6 4 -6 0 10 Z" fill={C} />
      <path d="M-20 16 h10 l5 -9 l7 18 l5 -9 h13" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}
function Briefcase(at: At) {
  return (
    <g transform={tf(at)}>
      <rect x="22" y="0" width="34" height="16" rx="6" fill="none" stroke={N} strokeWidth="6" />
      <rect x="0" y="10" width="78" height="54" rx="10" fill={I} />
      <rect x="0" y="28" width="78" height="6" fill={N} />
      <rect x="32" y="24" width="14" height="14" rx="3" fill={G} />
    </g>
  );
}
function Pie(at: At) {
  return (
    <g transform={tf(at)}>
      <circle r="30" fill={L} />
      <path d="M0 0 V-30 A30 30 0 0 1 28.5 9.3 Z" fill={I} />
      <path d="M4 -4 L32 5 A30 30 0 0 1 18 26 Z" fill={G} transform="translate(4 2)" />
    </g>
  );
}
function Coin(at: At) {
  return (
    <g transform={tf(at)}>
      <ellipse cx="0" cy="6" rx="20" ry="8" fill={GD} />
      <ellipse cx="0" cy="0" rx="20" ry="8" fill={G} />
      <text x="0" y="4" textAnchor="middle" fontSize="11" fontWeight="800" fill={N} fontFamily="var(--font-display)">₹</text>
    </g>
  );
}
function Symbol({ ch, ...at }: At & { ch: string }) {
  return (
    <text transform={tf(at)} fontSize="26" fontWeight="800" fill={I} fontFamily="var(--font-display)" opacity="0.85">
      {ch}
    </text>
  );
}
function Sparkle(at: At) {
  return <path transform={tf(at)} d="M0 -9 C1 -2 2 -1 9 0 C2 1 1 2 0 9 C-1 2 -2 1 -9 0 C-2 -1 -1 -2 0 -9Z" fill={G} />;
}

const scenes: Record<ArtId, React.ReactNode> = {
  school: (
    <>
      <Notebook x={128} y={40} r={8} />
      <Book x={22} y={104} c={I} />
      <Book x={30} y={84} c={G} spine={GD} />
      <Book x={26} y={64} c={C} spine="#d96a50" />
      <Pencil x={56} y={20} r={-24} s={0.9} />
      <Sparkle x={196} y={30} />
    </>
  ),
  "higher-secondary": (
    <>
      <Chart x={118} y={30} />
      <Flask x={24} y={42} s={0.95} />
      <Calculator x={150} y={66} s={0.85} r={10} />
      <Sparkle x={104} y={24} />
    </>
  ),
  entrance: (
    <>
      <Atom x={74} y={78} s={1.05} />
      <Target x={170} y={92} s={0.85} />
      <Symbol ch="π" x={150} y={36} />
      <Symbol ch="Σ" x={18} y={40} s={0.8} />
      <Sparkle x={196} y={36} />
    </>
  ),
  college: (
    <>
      <Book x={18} y={112} c={I} />
      <Book x={26} y={92} c={L} spine="#9da3ea" />
      <Cap x={22} y={34} s={0.95} r={-6} />
      <Chart x={126} y={58} />
      <Sparkle x={196} y={36} />
    </>
  ),
  science: (
    <>
      <Flask x={34} y={36} />
      <Atom x={150} y={70} s={0.8} />
      <Sparkle x={112} y={30} />
    </>
  ),
  commerce: (
    <>
      <Calculator x={34} y={36} r={-8} />
      <Chart x={112} y={52} />
      <Coin x={120} y={38} />
    </>
  ),
  humanities: (
    <>
      <Globe x={64} y={70} />
      <OpenBook x={104} y={78} s={0.85} />
      <Sparkle x={182} y={40} />
    </>
  ),
  jee: (
    <>
      <Atom x={70} y={74} />
      <Symbol ch="∫" x={142} y={60} s={1.4} />
      <Symbol ch="x²" x={160} y={116} />
      <Sparkle x={184} y={30} />
    </>
  ),
  neet: (
    <>
      <Dna x={62} y={30} />
      <Heart x={150} y={66} s={1.1} />
      <Sparkle x={190} y={34} />
    </>
  ),
  bcom: (
    <>
      <Chart x={34} y={44} s={1.1} />
      <Coin x={160} y={110} />
      <Coin x={176} y={96} s={0.85} />
      <Sparkle x={170} y={40} />
    </>
  ),
  bba: (
    <>
      <Briefcase x={36} y={56} />
      <Pie x={160} y={66} />
      <Sparkle x={196} y={120} />
    </>
  ),
};

export function ProgrammeArt({ art, className }: { art: ArtId; className?: string }) {
  return (
    <svg viewBox="0 0 220 160" className={className} aria-hidden="true">
      <ellipse cx="112" cy="148" rx="86" ry="7" fill={N} opacity="0.08" />
      {scenes[art]}
    </svg>
  );
}
