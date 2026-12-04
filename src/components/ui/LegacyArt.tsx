import { site } from "@/content/site";

const GOLD = "bg-gradient-to-b from-[#fff1b8] via-[#e2b44a] to-[#8f5f12]";

/**
 * "25 years" feature panel: layered red / burgundy / black field with the brand
 * hexagon texture, a metallic gold numeral, gold hexagon outline and a gold
 * year-by-year ruler. Mirrors in RTL; the number follows `site.facts`.
 */
export function LegacyArt({ label, caption }: { label: string; caption: string; sizes?: string }) {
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
        className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_78%_18%,#d3162d_0%,rgba(181,18,38,0.55)_32%,transparent_62%),radial-gradient(ellipse_at_8%_100%,#6b1019_0%,transparent_55%),linear-gradient(135deg,#4a0d12_0%,#230609_55%,#111_100%)]"
      />
      <div aria-hidden className="hex-bg absolute inset-0 -z-10 opacity-45" />

      {/* layered angled wedges */}
      <div aria-hidden className="absolute -bottom-px end-0 -z-10 h-[62%] w-[52%] bg-brand/90 rtl:-scale-x-100 [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
      <div aria-hidden className="absolute -bottom-px end-0 -z-10 h-[40%] w-[34%] bg-burgundy rtl:-scale-x-100 [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
      <div aria-hidden className="absolute -bottom-px end-0 -z-10 h-[20%] w-[18%] bg-ink rtl:-scale-x-100 [clip-path:polygon(100%_0,100%_100%,0_100%)]" />

      {/* gold frame */}
      <div aria-hidden className="absolute inset-[3.5%] border border-[#e2b44a]/40 [clip-path:polygon(0_0,calc(100%-2.4rem)_0,100%_2.4rem,100%_100%,2.4rem_100%,0_calc(100%-2.4rem))]" />

      {/* gold hexagon outline */}
      <svg aria-hidden viewBox="0 0 200 230" fill="none" className="absolute end-[4%] top-1/2 h-[78%] -translate-y-1/2 rtl:-scale-x-100">
        <defs>
          <linearGradient id="legacy-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff1b8" />
            <stop offset="0.5" stopColor="#e2b44a" />
            <stop offset="1" stopColor="#8f5f12" />
          </linearGradient>
        </defs>
        <polygon points="100,4 192,57 192,173 100,226 8,173 8,57" stroke="url(#legacy-gold)" strokeWidth="2" />
        <polygon points="100,26 173,68 173,162 100,204 27,162 27,68" stroke="#e2b44a" strokeOpacity="0.35" strokeWidth="1" />
      </svg>

      <div aria-hidden className="absolute inset-0 flex flex-col justify-between px-[8%] py-[8%]">
        {/* caption */}
        <div className="flex items-center gap-4">
          <span className={`h-0.5 w-10 ${GOLD}`} />
          <span className="font-display text-[clamp(0.6rem,1.2vw,0.8rem)] font-bold uppercase tracking-[0.3em] text-[#f3d98a]">
            {caption}
          </span>
        </div>

        {/* metallic numeral */}
        <div className="relative z-10 -my-2 leading-none">
          <span
            className={`display block ${GOLD} bg-clip-text text-[clamp(6.5rem,22vw,15rem)] leading-[0.8] tracking-[-0.04em] text-transparent drop-shadow-[0_10px_28px_rgba(0,0,0,0.5)]`}
          >
            {years}
          </span>
        </div>

        {/* gold ruler */}
        <div className="max-w-[70%]">
          <div className="flex items-end justify-between">
            {Array.from({ length: years + 1 }, (_, i) => (
              <span
                key={i}
                className={`w-px ${i === years ? `h-6 w-0.5 ${GOLD}` : i % 5 === 0 ? "h-5 bg-[#e2b44a]" : "h-2.5 bg-white/35"}`}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between font-display text-[0.65rem] font-bold tracking-[0.12em] text-[#f3d98a]/80">
            <span>0</span>
            <span>{years}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
