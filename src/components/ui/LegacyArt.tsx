import Image from "next/image";
import { site } from "@/content/site";

/**
 * "25 years of excellence" panel. Built from a clean brochure-style red
 * background plus live text, so the number always matches `site.facts`.
 */
export function LegacyArt({ label, caption, sizes }: { label: string; caption: string; sizes: string }) {
  return (
    <div role="img" aria-label={label} className="absolute inset-0">
      <Image src="/images/legacy-bg.jpg" alt="" fill sizes={sizes} className="object-cover" />
      <div aria-hidden className="absolute inset-0 grid place-content-center text-center">
        <span className="display bg-gradient-to-b from-[#f6e3a1] via-[#d9ae4f] to-[#9a6f1f] bg-clip-text text-[clamp(5rem,16vw,11rem)] leading-[0.9] text-transparent drop-shadow-[0_4px_18px_rgba(0,0,0,0.35)]">
          {site.facts.legacyYears}
        </span>
        <span className="mt-3 font-display text-[clamp(0.7rem,1.6vw,1.05rem)] font-bold uppercase tracking-[0.28em] text-[#ecd08a]">
          {caption}
        </span>
      </div>
    </div>
  );
}
