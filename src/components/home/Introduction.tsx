import { LegacyArt } from "@/components/ui/LegacyArt";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { brands } from "@/content/brands";
import { site } from "@/content/site";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";

export function Introduction({ lang, t }: { lang: Locale; t: Dictionary }) {
  const i = t.home.intro;
  return (
    <section className="py-24 sm:py-32 lg:py-40">
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="eyebrow">{i.eyebrow}</p>
            <h2 className="display display-lg mt-5">
              {i.titleA}<span className="text-brand">{i.titleB}</span>{i.titleC}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 max-w-xl space-y-5 text-[#3d3d3d]">
              <p>
                {i.p1}
              </p>
              <p>
                {i.p2}
              </p>
            </div>
            <LinkButton href={href(lang, "/about")} variant="dark" className="mt-10">
              {i.cta}
            </LinkButton>
          </Reveal>
        </div>

        <Reveal from="wipe" delay={0.15} className="lg:col-span-6">
          <div className="relative">
            <LegacyArt
              label={i.imgAlt}
              caption={i.imgCaption}
              stats={[
                { value: site.facts.outlets, label: t.common.outlets },
                { value: site.facts.divisions, label: t.common.divisions },
                { value: brands.length, label: t.common.brandsInPortfolio },
              ]}
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
