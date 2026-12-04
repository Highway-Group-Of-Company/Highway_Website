import { site } from "@/content/site";

/**
 * "25 years" panel, drawn entirely with CSS in the brand palette:
 * burgundy/black field, hexagon texture, outlined + solid red numerals,
 * and one tick per year along the base. The number follows `site.facts`.
 */
export function LegacyArt({ label, caption }: { label: string; caption: string; sizes?: string }) {
  const years = site.facts.legacyYears;
  return (
    <div
      role="img"
      aria-label={label}
      className="on-dark absolute inset-0 isolate overflow-hidden bg-[linear-gradient(135deg,#4a0d12_0%,#2a070a_55%,#111_100%)]"
    >
      <div aria-hidden className="hex-bg absolute inset-0 -z-10 opacity-40" />

      {/* angled brand wedge */}
      <div
        aria-hidden
        className="absolute -bottom-px end-0 h-[46%] w-[46%] bg-brand rtl:-scale-x-100 [clip-path:polygon(100%_0,100%_100%,0_100%)]"
      />
      <div
        aria-hidden
        className="absolute -bottom-px end-0 h-[30%] w-[30%] bg-ink/55 rtl:-scale-x-100 [clip-path:polygon(100%_0,100%_100%,0_100%)]"
      />

      <div aria-hidden dir="ltr" className="absolute inset-0 grid place-content-center">
        <div className="relative leading-none">
          {/* solid red numerals, offset behind */}
          <span className="display absolute inset-0 translate-x-[3.5%] translate-y-[5%] text-[clamp(6rem,19vw,13rem)] leading-[0.85] text-brand">
            {years}
          </span>
          {/* outlined numerals in front */}
          <span
            className="display relative text-[clamp(6rem,19vw,13rem)] leading-[0.85] text-transparent"
            style={{ WebkitTextStroke: "2px #fff" }}
          >
            {years}
          </span>
        </div>
      </div>

      {/* caption */}
      <div className="absolute inset-x-[7%] top-[9%] flex items-center gap-4">
        <span aria-hidden className="h-0.5 w-10 bg-brand" />
        <span className="font-display text-[clamp(0.6rem,1.3vw,0.85rem)] font-bold uppercase tracking-[0.3em] text-white">
          {caption}
        </span>
      </div>

      {/* one tick per year */}
      <div aria-hidden dir="ltr" className="absolute bottom-[8%] start-[7%] flex h-10 items-end gap-[3px] sm:gap-1">
        {Array.from({ length: years }, (_, i) => (
          <span
            key={i}
            className={`w-[3px] sm:w-1 ${i === years - 1 ? "bg-brand" : "bg-white/55"}`}
            style={{ height: `${28 + (i / (years - 1)) * 72}%` }}
          />
        ))}
      </div>
    </div>
  );
}
