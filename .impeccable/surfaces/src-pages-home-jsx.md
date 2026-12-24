---
version: 1
slug: "src-pages-home-jsx"
primary_target: "src/Pages/Home.jsx"
related_targets: ["src/Pages/Portfolio.jsx"]
---

# Home (and /portfolio): company website

Scope: `/` home and `/portfolio` project list. Visitor mode: Persuade.
Audience: corporate and established business owners in Uganda checking whether Maverick is a serious company, often on a phone. Action: book a free consultation (or call / WhatsApp) in a few taps. Proof: live client sites, open pricing from UGX 1,000,000, the founder's face and words, client quotes. Constraints: light theme (owner decision 2026-12-24); blue, white, black brand; nothing invented.

## Direction contract

Approved by the owner on 2026-12-24 (homepage preview, version 5). It replaces the dark direction of 2026-09-28.

THESIS: A company-level site that states what Maverick does, for whom and from what price in the first screen. Business clarity, with the logo's M and V as the graphic idea.

LOOK: White, light grey (#e9ebec) and charcoal (#191c1f) sections; logo blue (#0b72e0) only for the M, the first service column, the price band and the contact strip. Black or white buttons. 2px corners, flat fills, no card borders, pills, arrow discs or gradients. Big Shoulders headings, Commissioner body.

ORDER: Founder inside the M with the promise and starting price; five client projects as panels, one open at a time; four facts; services as four columns that form the V; all 12 websites; sketch-to-site slider and six steps; prices; founder and reviews; questions and guides; booking.

MOTION: The M draws upward, the founder rises and the mouse pointer (left leg of the M) glides in, once on load. The service columns slide into the V once. The slider sweeps once. Project panels move only after a click. All of it is off when the visitor prefers reduced motion.

BUILD: Components in src/components/home/, the M in src/components/FounderM.jsx. Styles: src/home.css (home only), src/sections.css (shared), src/pages.css (inner pages), src/index.css (base, header, footer, buttons, forms).

## Open decisions

- Business hours (placeholder in src/utils/business.js) and the Google Business Profile URL.
- Package inclusions and fees above the UGX 1,000,000 starting fee.
- Real photos of the founder at work to replace the mood photography; client logos where they exist.
