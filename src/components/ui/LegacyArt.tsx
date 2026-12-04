import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";

const CX = 200;
const CY = 200;

/** Scalloped (starburst) outline for the medal edge. */
function burst(points: number, outer: number, inner: number) {
  return Array.from({ length: points * 2 }, (_, i) => {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI * i) / points - Math.PI / 2;
    return `${(CX + r * Math.cos(a)).toFixed(2)},${(CY + r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
}

const star = (x: number, y: number, r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const rr = i % 2 === 0 ? r : r * 0.42;
    const a = (Math.PI * i) / 5 - Math.PI / 2;
    return `${(x + rr * Math.cos(a)).toFixed(2)},${(y + rr * Math.sin(a)).toFixed(2)}`;
  }).join(" ");

/**
 * Anniversary medal: round badge with scalloped gold edge, red/burgundy face,
 * curved caption text, a metallic "25" and two ribbon tails. Pure SVG in the
 * brand palette plus gold. The number follows `site.facts.legacyYears`.
 */
export function LegacyArt({ label, caption, lang = "en" }: { label: string; caption: string; lang?: Locale; sizes?: string }) {
  const years = site.facts.legacyYears;
  const ar = lang === "ar";
  return (
    <div role="img" aria-label={label} className="relative mx-auto aspect-[400/470] w-full max-w-[26rem] [overflow-x:clip]">
      {/* soft round backdrop */}
      <div aria-hidden className="absolute left-1/2 top-[42%] aspect-square w-[112%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(181,18,38,0.10)_0%,rgba(181,18,38,0.04)_55%,transparent_70%)]" />

      <svg aria-hidden viewBox="0 0 400 470" className="relative size-full overflow-visible drop-shadow-[0_18px_30px_rgba(74,13,18,0.35)]">
        <defs>
          <linearGradient id="lg-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff1b8" />
            <stop offset="0.5" stopColor="#e2b44a" />
            <stop offset="1" stopColor="#8f5f12" />
          </linearGradient>
          <linearGradient id="lg-gold-d" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#8f5f12" />
            <stop offset="0.5" stopColor="#f3d98a" />
            <stop offset="1" stopColor="#b8862a" />
          </linearGradient>
          <radialGradient id="lg-face" cx="50%" cy="38%" r="70%">
            <stop offset="0" stopColor="#d3162d" />
            <stop offset="0.55" stopColor="#8a0f1e" />
            <stop offset="1" stopColor="#2a070a" />
          </radialGradient>
          <linearGradient id="lg-ribbon" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b51226" />
            <stop offset="1" stopColor="#4a0d12" />
          </linearGradient>
          <path id="lg-top" d="M 72,200 A 128,128 0 0 1 328,200" />
          <path id="lg-bottom" d="M 56,200 A 144,144 0 0 0 344,200" />
        </defs>

        {/* ribbon tails */}
        <g stroke="url(#lg-gold)" strokeWidth="2.5" strokeLinejoin="round">
          <path d="M128,318 L214,352 L184,462 L150,432 L112,458 Z" fill="url(#lg-ribbon)" />
          <path d="M272,318 L186,352 L216,462 L250,432 L288,458 Z" fill="url(#lg-ribbon)" />
        </g>

        {/* scalloped gold edge */}
        <polygon points={burst(40, 196, 184)} fill="url(#lg-gold-d)" />
        <circle cx={CX} cy={CY} r="176" fill="#1a0507" />
        <circle cx={CX} cy={CY} r="170" fill="none" stroke="url(#lg-gold)" strokeWidth="3" />

        {/* face */}
        <circle cx={CX} cy={CY} r="160" fill="url(#lg-face)" />
        <circle cx={CX} cy={CY} r="112" fill="none" stroke="#e2b44a" strokeOpacity="0.55" strokeWidth="1.5" />
        <circle cx={CX} cy={CY} r="160" fill="none" stroke="#e2b44a" strokeOpacity="0.5" strokeWidth="1" strokeDasharray="1 5" strokeLinecap="round" />

        {/* curved captions */}
        <text fill="#f6e3a1" fontSize={ar ? 21 : 17} fontWeight="800" letterSpacing={ar ? 0 : 5} textAnchor="middle" style={{ fontFamily: "var(--font-display)" }}>
          <textPath href="#lg-top" startOffset="50%">
            {ar ? caption : caption.toUpperCase()}
          </textPath>
        </text>
        <text fill="#f6e3a1" fontSize="12.5" fontWeight="700" letterSpacing="4" textAnchor="middle" style={{ fontFamily: "var(--font-display)" }}>
          <textPath href="#lg-bottom" startOffset="50%">
            HIGH WAY GROUP OF COMPANY
          </textPath>
        </text>
        <polygon points={star(62, 200, 8)} fill="url(#lg-gold)" />
        <polygon points={star(338, 200, 8)} fill="url(#lg-gold)" />

        {/* numeral */}
        <text
          x={CX}
          y="238"
          textAnchor="middle"
          fontSize="132"
          fontWeight="800"
          letterSpacing="-5"
          fill="url(#lg-gold)"
          stroke="#2a070a"
          strokeWidth="1.2"
          style={{ fontFamily: "var(--font-display)", fontVariationSettings: "'wdth' 112" }}
        >
          {years}
        </text>
        <line x1="140" y1="262" x2="260" y2="262" stroke="url(#lg-gold)" strokeWidth="2" />
        <polygon points={star(CX, 262, 7)} fill="url(#lg-gold)" />
      </svg>
    </div>
  );
}
