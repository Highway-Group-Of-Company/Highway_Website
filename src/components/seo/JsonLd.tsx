import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";

/**
 * Organization + WebSite structured data, built only from facts already published on the site.
 * Branch-level (LocalBusiness) markup is intentionally absent until the branch details are verified.
 */
export function JsonLd({ lang, name }: { lang: Locale; name: string }) {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name,
        legalName: site.legalName,
        url: `${site.url}/${lang}`,
        logo: `${site.url}/brand/highway-lockup.png`,
        email: site.hq.email,
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name,
        url: `${site.url}/${lang}`,
        inLanguage: lang,
        publisher: { "@id": `${site.url}/#organization` },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // "<" is escaped so the JSON can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
