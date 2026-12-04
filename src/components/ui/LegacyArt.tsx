import { site } from "@/content/site";

const GOLD = "bg-gradient-to-b from-[#fff1b8] via-[#e2b44a] to-[#8f5f12]";

export type LegacyStat = { value: number; label: string };

/**
 * "25 years" feature panel. Layered red / burgundy / black field with the brand
 * hexagon texture, concentric gold rings, a metallic gold numeral with a slow
 * light sweep, and a stats strip. Mirrors in RTL; the number follows `site.facts`.
 */
export function LegacyArt({
  label,
  caption,
  stats,
}: {
  label: string;
  caption: string;
  stats: LegacyStat[];
  sizes?: string;
}) {
  const years = site.facts.legacyYears;
  return (
    <div
      role="img"
      aria-label={label}
      className="on-dark cut-both relative isolate aspect-[3/2] w-full overflow-hidden [--cut:3rem] bg-[#1a0507]"
    >
      {/* colour field */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_72%_12%,#e0182f_0%,rgba(181,18,38,0.6)_30%,transparent_62%),radial-gradient(ellipse_at_6%_100%,#7a121c_0%,transparent_55%),linear-gradient(135deg,#4a0d12_0%,#230609_55%,#0d0405_100%)]"
      />
      <div aria-hidden className="hex-bg absolute inset-0 -z-10 opacity-40" />

      {/* concentric gold rings behind the numeral */}
      <svg aria-hidden viewBox="0 0 400 400" fill="none" className="absolute -top-[18%] start-[2%] -z-10 h-[125%] rtl:-scale-x-100">
        <circle cx="200" cy="200" r="190" stroke="#e2b44a" strokeOpacity="0.16" />
        <circle cx="200" cy="200" r="150" stroke="#e2b44a" strokeOpacity="0.22" strokeDasharray="2 6" strokeLinecap="round" />
        <circle cx="200" cy="200" r="110" stroke="#e2b44a" strokeOpacity="0.30" />
      </svg>

      {/* angled wedges */}
      <div aria-hidden className="absolute -bottom-px end-0 -z-10 h-[58%] w-[48%] bg-brand/85 rtl:-scale-x-100 [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
      <div aria-hidden className="absolute -bottom-px end-0 -z-10 h-[36%] w-[30%] bg-burgundy rtl:-scale-x-100 [clip-path:polygon(100%_0,100%_100%,0_100%)]" />

      {/* double gold frame */}
      <div aria-hidden className="absolute inset-[3.5%] border border-[#e2b44a]/45 [clip-path:polygon(0_0,calc(100%-2.4rem)_0,100%_2.4rem,100%_100%,2.4rem_100%,0_calc(100%-2.4rem))]" />
      <div aria-hidden className="absolute inset-[5%] border border-[#e2b44a]/15 [clip-path:polygon(0_0,calc(100%-2.2rem)_0,100%_2.2rem,100%_100%,2.2rem_100%,0_calc(100%-2.2rem))]" />

      {/* gold hexagon */}
      <svg aria-hidden viewBox="0 0 200 230" fill="none" className="absolute end-[6%] top-[14%] h-[52%] rtl:-scale-x-100">
        <defs>
          <linearGradient id="legacy-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff1b8" />
            <stop offset="0.5" stopColor="#e2b44a" />
            <stop offset="1" stopColor="#8f5f12" />
          </linearGradient>
        </defs>
        <polygon points="100,4 192,57 192,173 100,226 8,173 8,57" stroke="url(#legacy-gold)" strokeWidth="2.5" />
        <polygon points="100,28 172,69 172,161 100,202 28,161 28,69" stroke="#e2b44a" strokeOpacity="0.4" />
      </svg>

      <div aria-hidden className="absolute inset-0 flex flex-col justify-between px-[8%] pb-[7%] pt-[8%]">
        {/* caption */}
        <div className="flex items-center gap-4">
          <span className={`h-0.5 w-12 ${GOLD}`} />
          <span className="font-display text-[clamp(0.6rem,1.3vw,0.85rem)] font-bold uppercase tracking-[0.32em] text-[#f6e3a1]">
            {caption}
          </span>
        </div>

        {/* numeral */}
        <div className="relative -my-1 leading-none">
          <span className="display gold-shine block pb-[0.04em] text-[clamp(6.5rem,23vw,15.5rem)] leading-[0.8] tracking-[-0.04em] [filter:drop-shadow(0_10px_24px_rgba(0,0,0,0.55))]">
            {years}
          </span>
        </div>

        {/* stats strip */}
        <dl className="grid max-w-[78%] grid-cols-3 border-t border-[#e2b44a]/50 pt-3">
          {stats.map((s) => (
            <div key={s.label} className="border-s border-[#e2b44a]/25 ps-3 first:border-s-0 first:ps-0 sm:ps-4">
              <dd className={`display bg-clip-text text-[clamp(1.1rem,2.6vw,1.9rem)] leading-none text-transparent ${GOLD}`}>{s.value}</dd>
              <dt className="mt-1 text-[clamp(0.5rem,1vw,0.68rem)] uppercase leading-tight tracking-[0.1em] text-white/70">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
