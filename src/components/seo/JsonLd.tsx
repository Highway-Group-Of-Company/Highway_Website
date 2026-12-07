import { site } from "@/content/site";

/**
 * Organization + WebSite structured data for the homepage only.
 *
 * - Identical in every language, so each entity has exactly one name and one URL.
 * - `url` is the canonical homepage (the same URL the homepage declares in <link rel="canonical">),
 *   as Google's site-name guidelines require.
 * - Built only from facts already published on the site; no social profiles, addresses or phone numbers.
 */
export function JsonLd() {
  const home = `${site.url}/en`;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        alternateName: "HIGH WAY Group",
        legalName: site.legalName,
        url: home,
        logo: `${site.url}/brand/highway-lockup.png`,
        email: site.hq.email,
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: site.name,
        alternateName: "HIGH WAY Group",
        url: home,
        inLanguage: ["en", "ar"],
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
