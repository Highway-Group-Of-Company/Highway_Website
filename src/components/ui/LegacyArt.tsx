import { site } from "@/content/site";

/**
 * "25 years" graphic. No panel or background: a large editorial numeral,
 * a hexagon outline (brand motif) and a year-by-year ruler, drawn directly
 * on the section. Brand palette only; mirrors in RTL; follows `site.facts`.
 */
export function LegacyArt({ label, caption }: { label: string; caption: string; sizes?: string }) {
  const years = site.facts.legacyYears;
  return (
    <div role="img" aria-label={label} className="relative aspect-[3/2] w-full">
      {/* hexagon outline */}
      <svg
        aria-hidden
        viewBox="0 0 200 230"
        className="absolute end-[-2%] top-1/2 h-[96%] -translate-y-1/2 rtl:-scale-x-100"
        fill="none"
      >
        <polygon points="100,4 192,57 192,173 100,226 8,173 8,57" stroke="#b51226" strokeWidth="1.5" />
        <polygon points="100,26 173,68 173,162 100,204 27,162 27,68" stroke="#111" strokeOpacity="0.14" strokeWidth="1" />
      </svg>

      <div aria-hidden className="absolute inset-0 flex flex-col justify-between">
        {/* caption */}
        <div className="flex items-center gap-4">
          <span className="h-0.5 w-10 bg-brand" />
          <span className="font-display text-[clamp(0.6rem,1.2vw,0.8rem)] font-bold uppercase tracking-[0.3em] text-ink">
            {caption}
          </span>
        </div>

        {/* numeral */}
        <div className="relative z-10 -my-2 pe-6 leading-none">
          <span className="display block text-[clamp(7rem,24vw,17rem)] leading-[0.8] tracking-[-0.04em] text-ink">
            {years}
          </span>
          <span className="absolute bottom-[8%] start-[1%] -z-10 h-[16%] w-[58%] bg-brand/90 [clip-path:polygon(0_0,100%_0,calc(100%-1.2rem)_100%,0_100%)]" />
        </div>

        {/* ruler: one tick per year, every fifth is longer */}
        <div>
          <div className="flex items-end justify-between">
            {Array.from({ length: years + 1 }, (_, i) => (
              <span
                key={i}
                className={`w-px ${i === years ? "h-6 w-0.5 bg-brand" : i % 5 === 0 ? "h-5 bg-ink" : "h-2.5 bg-ink/35"}`}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between font-display text-[0.65rem] font-bold tracking-[0.12em] text-steel">
            <span>0</span>
            <span className="text-brand">{years}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
