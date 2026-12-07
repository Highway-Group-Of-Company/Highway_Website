# Content review checklist — HIGH WAY website

Source of truth: *HIGH WAY group of company Profile* (2026, 8 pages).
Nothing below has been invented; these are items that need the client's confirmation before launch.
While `showReviewFlags` is `true` in `src/content/site.ts`, unverified data shows a small **Verify** tag on the site. Set it to `false` once everything is confirmed.

## Branch details (brochure page 7 prints these as an image)
- [ ] The brochure says **7 outlets** but shows **6 branch cards + the "Contact Us" office**. The site treats Highway Electrical Equipment L.L.C. (Hamdan Street – Ziyani) as outlet 1 of 7. Confirm.
- [ ] Re-check every phone number, P.O. Box and address against originals (transcribed from an image).
- [ ] **Fusion Tech** street: "Wadi Al Mikhaylfah" vs "Wadi Al Mikhayifah" in different places.
- [ ] High Volt, Best Highway share P.O. Box 51935 with the head office. Confirm intentional.
- [ ] UAE landline numbers were converted to `tel:` format (02 → +971 2). Confirm.
- [ ] Google Maps links are *search links built from the printed address*, not verified pins. Provide exact locations or share links if available.
- [ ] Opening hours are not in the brochure — not shown. Supply if wanted.

## Contact
- [ ] All emails are Gmail addresses (`highwayelectricaleqp@gmail.com`, `fusiontechelectrical@gmail.com`). A company-domain address would look more credible.
- [ ] No website URL, WhatsApp, or social links in the brochure — none shown.
- [ ] **Enquiry form is not live** until email is configured (see README). Until then it tells the visitor honestly that nothing was sent and offers a pre-filled email.

## Wording changes (grammar only — claims unchanged)
- [ ] Positioning line printed as "Company powering project building the future...." — headlines use "Powering projects. Building the future."; the original is kept in the footer.
- [ ] **Vision** text ends "…building materials, paints and in GCC" (a word is missing). Presented as "…building materials and paints in the GCC". Confirm intended wording.
- [ ] "Shattaffs" → "Shattafs" in the plumbing product list.
- [ ] Company is called both *HIGH WAY Group of Company* and *Highway Electrical Equipment L.L.C.* Confirm how they relate (group vs. trading entity) and the correct legal footer text.

## Numbers shown
- 25 years — **changed from the brochure's "24" at the client's request** (the brochure and its artwork say 24). 7 outlets — from the brochure.
- 8 divisions — count of the brochure's core divisions.
- 42 brands — count of logos on brochure page 6 (derived, not printed). Confirm, and confirm "Brand portfolio" wording does not imply authorised-distributor status. Bosch added later from a logo supplied by the client (not in the brochure).

## Not in the brochure — deliberately omitted
- Company values, timeline/milestones, certifications, awards, project references, testimonials, product specifications, and any per-division brand mapping.
- Descriptions for **Hardware, Building Materials, Paint & Coating, Power Tools, Safety Products** are one-line and generic because the brochure gives only their names. Product lists exist in the brochure only for Electrical and Plumbing.

## Imagery
- Hero and page headers use the glass-tower photo from the brochure cover; the "25 years of excellence" panel is now a CSS/SVG panel: red/burgundy/black field with a metallic gold numeral, hexagon outline and year ruler (gold added at the client's request) (the brochure page 2 artwork said 24 and appeared AI-generated, so it was dropped).
- Product photos are cropped from the brochure's hexagon grids (≈240 px). Higher-resolution originals will look sharper on large screens.
- No photography exists for Hardware, Building Materials, Paint, Power Tools or Safety — they use the brochure's own line icons. Supply photos to upgrade these.
- Brand logos are small raster images from the brochure (shown on white at modest size). Vector/high-res logos from brand owners are recommended.
- The logo lockup is a cleaned crop of the brochure cover (≈1744 px wide). **Supply the original SVG/PNG logo** to replace `public/brand/highway-lockup.png`.

## Arabic (العربية) translation — needs native-speaker review
The brochure is English-only. **All Arabic text on the site is an AI-drafted translation** and has not been checked by a native Arabic speaker or by the client. Nothing was invented beyond the meaning of the English source, but wording, tone and terminology must be reviewed before the Arabic site is promoted.

- [ ] **Official Arabic company name.** The brochure gives none. The site uses "مجموعة شركات هاي واي" (HIGH WAY Group of Company) and "هاي واي للمعدات الكهربائية ذ.م.م" (Highway Electrical Equipment L.L.C.). Supply the registered Arabic trade names.
- [x] Branches are shown by **location and contact details only** (no separate trade names or logos), as requested — all 7 belong to Highway Electrical Equipment.
- [ ] **Addresses.** Well-known place names are translated (أبوظبي, الخالدية, مدينة زايد, مدينة محمد بن زايد, شارع المرور, شارع هزاع بن زايد, شارع حمدان, الزياني, المرفأ, منطقة الظفرة). Shop/landmark names and the "Wadi Al Mikhaylfah St. 14" street are left in Latin. Confirm the official Arabic spellings.
- [ ] **Positioning line.** Arabic: "شركة تُمكّن المشاريع وتبني المستقبل...." and headline "نُمكّن المشاريع. نبني المستقبل." — a translation of the English tagline, not an official Arabic slogan.
- [ ] **Inner-page SEO wording (Products, Branches, Brands, About, Contact).** New Arabic titles, descriptions and hero eyebrows were drafted for search, not translated word for word, and need native review. In particular: Hardware ("الأدوات والعدد") and Power Tools ("العدد الكهربائية") still have near-identical Arabic names and should be given distinct ones; "فروع" (branches) is used in titles while body copy says "منافذ" (outlets). English titles use "branches"; confirm that wording. Organization structured data uses only the legal name, site URL, logo and the published email; LocalBusiness data for the seven branches is deliberately not added until addresses, phones, hours and emails are verified.
- [ ] **Homepage brand-first wording (Arabic).** Arabic homepage title "مجموعة شركات هاي واي | مورد معدات كهربائية في أبوظبي", the description opening "مجموعة شركات هاي واي، مورد معدات كهربائية…", the hero line "مجموعة شركات هاي واي – مورد معدات كهربائية في أبوظبي، الإمارات" and the Branches intro sentence now start with the Arabic brand name. Confirm "مجموعة شركات هاي واي" is the official Arabic brand name.
- [ ] **Homepage SEO wording.** Arabic title "مورد معدات كهربائية في أبوظبي | مجموعة شركات هاي واي", the matching meta description, and the hero line "مورد معدات كهربائية في أبوظبي، الإمارات" were written around the search phrase "electrical equipment supplier Abu Dhabi". Confirm they read naturally and match how customers search in Arabic (e.g. مورد vs موردو / مستلزمات كهربائية vs معدات كهربائية).
- [ ] **Vision / Mission** are translations of the (already grammar-adjusted) English text.
- [ ] **Product terminology** (e.g. لوحات مفاتيح التوزيع for "Switch gears", الشطّافات for "Shattafs", فاصل عزل for "Isolator", مجاري الكابلات for "Trunking"). Trade vocabulary varies by region — confirm what customers in the UAE actually use.
- [ ] **Division names** (e.g. الإضاءة والتحكم الكهربائي, لوحات التحكم والأتمتة, الأدوات والعدد for "Hardware", العدد الكهربائية for "Power Tools"). Confirm.
- [ ] Brand logos, phone numbers, emails, P.O. Box and legal forms are shown unchanged in both languages (numbers/emails are always left-to-right).
- [ ] Contact-form messages, validation errors and the "Verify" review tags are translated; the **enquiry e-mail that staff receive stays in English** by design.
