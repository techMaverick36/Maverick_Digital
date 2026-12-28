# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Business owners and decision-makers at corporate and established businesses in Uganda (Kampala first), who need a website, brand identity, or digital support and are judging whether Maverick Digital Hub is a serious, trustworthy company to hire. They usually arrive from Google search or the Google Business Profile, often on a phone, and decide within seconds whether to get in touch.

## Product Purpose

The company website for Maverick Digital Hub, a Kampala-based digital studio (web design and development, branding and identity, UI/UX, business IT solutions). It must establish trust before the first conversation and turn visitors into booked consultations, calls, or WhatsApp enquiries in a few clicks. Success is a qualified client booking a consultation.

It is also the studio's portfolio: real shipped client work is the main proof.

## Positioning

A founder-led, partner-backed studio: Martin Ssemugabi (founder) leads every project and stays the single point of contact, bringing in trusted partner developers and designers on larger builds (owner confirmed, 2026-09-28). Real, live client websites across Ugandan businesses are the proof. Pricing is shown openly (projects start from UGX 1,000,000) to set expectations and filter out unserious enquiries.

## Operating Context

- Enquiries are handled over WhatsApp (+256 770 302 731), phone (+256 770 302 731, +256 745 496 783), and email (mavericktech750@gmail.com).
- Booking: an in-site request flow that hands off to WhatsApp with the details prefilled (chosen as the most effective option with no extra setup). A Google Calendar appointment schedule link can replace or supplement it later.
- A Google Business Profile exists but is new. Its public URL, listed hours, and category are not yet recorded here.
- The business is not yet formally registered; present it as a company without making registration or legal claims.

## Capabilities and Constraints

- Stack: React 19 + Vite + Tailwind v4 single-page app with React Router, hosted on Netlify (confirmed from response headers, 2026-10-08). Each public page gets prerendered <head> tags at build; the booking API in api/ runs as Netlify Functions (netlify/functions, routed by public/_redirects).
- Services: Web Design & Development, Business IT & Tech Solutions, Branding & Identity Design, UI/UX Design. Social Media Management and Data Analysis are hidden for now (still in constants.jsx).
- Pricing: starting price UGX 1,000,000 (confirmed). Package names, inclusions, and prices above the starting price are open decisions and must be confirmed by the owner.
- Theme: light, no toggle (owner decision 2026-12-24, replaces the dark-only choice of 2026-09-28): white and light grey sections, charcoal (#191c1f) for contrast, logo blue (#0b72e0) for brand shapes only. Main buttons are black on light and white on dark. Corners 2px. Headings Big Shoulders, body Commissioner. The owner does not want: dark blue pages, eyebrow pills, round buttons with arrows, large rounded corners, gradients, borders on cards, or hover effects for show.
- Open: Google Business Profile URL, business hours, star rating, typical turnaround, payment terms.

## Brand Commitments

- Name: Maverick Digital Hub. Brand colours are blue, white, and black (azure #1a8cf0). Logo (2026-12-24): the M of "Maverick" has a mouse pointer as its left leg; master files in `brand/`. Never set the M mark beside the full name, it reads as a double M.
- Voice: warm, confident, plain English that sells outcomes to business owners without jargon; no exclamation marks, no hype words. The site speaks as the company ("us", "Maverick"). The founder is named in the About section, on guides as author, and on the photo (owner, 2026-12-28).
- Audience of the copy: a business in any country (owner, 2026-12-28). Kampala and Uganda appear as the company's location, in Google titles, and in guides about Uganda. The starting price stays out of the hero and services section.
- Thread: the homepage title is "Look as good as the work you do" (owner chose this voice, 2026-12-28). Every section follows from it: what people see, 12 businesses shown properly, your design, the price, the person, the questions, "show us what you do".
- Copy checklist. A line that fails one of these gets rewritten:
  1. Swap: a competitor could not put their name on it.
  2. Reader first: it starts with the client or their customer.
  3. Thread: it follows from the title, or answers the next question in the reader's head.
  4. Picture: it names something you can see (a phone, a form, a sign).
  5. Proof: it can be checked on the site. Nothing invented.
  6. Open door: a business in any country feels addressed.
     Neutral tone: it starts from respect for the client's work. No scare lines and no lists of what is wrong with their business.
  7. Out loud: a person would say it.
  8. Next step: the reader knows what happens after the click.
  9. Short: no word can go without losing meaning.
- Standing direction (owner approved the homepage preview, version 5, on 2026-12-24): a company site that is also a portfolio and an information site, with the right information visible at a glance. The M and V shapes from the logo carry the layout, with the founder standing inside the M. Only the founder appears as a person; no stock people on the home page. Every page is written into its HTML at build time so search engines and AI tools can read it. The work, case study, guide and service pages use the same style (2026-12-24).
- Case study pages: only facts visible on the client's live site or confirmed by the owner. Notes and close-up crops are in `src/content/work.js`.
- Guides: each one opens with a direct answer of 40 to 60 words, because search engines and AI tools quote it. Prices from other companies stay out until the owner confirms them.
- Service pages for one kind of customer (online shops, tour companies) exist only where there are live client projects to show. No near-copies per town or industry: Google treats those as spam.
- Link preview images are in `public/og/` (1200x630): one per project, guide and service.

## Evidence on Hand

- Live client websites with screenshots in `public/` and `public/thumbs/`: Kainiu Investments, JOPE Forwarders, Byoreko Holdings, Galaxy Pet Store, Acts of Love Empowerment Foundation, RAC Gadgets, StudyInChinaNow, High Flyer Trading.
- Project facts in `src/utils/constants.jsx`: duration, tech, and a `delivered` line (what the site does). Result percentages were removed on 2026-09-28 because they were unsourced and repeated (four projects claimed ~95% satisfaction). Only reinstate a result with its source and timeframe.
- Three client testimonials in `src/utils/constants.jsx` (two attributed to the same name; owner to confirm).
- Original founder portraits: `public/Martin2.jpeg` and `public/martin.jpeg`.
- Stock photos, 3D cartoons and duplicate screenshots were removed on 2026-12-24 at the owner's request. They remain in the Git history.
- One Google review exists (text and rating not provided).
- Absent, must not be fabricated: client logos (several clients have none), photos of the founder at work, team photos, review counts or ratings, awards, registration details.

## Product Principles

1. Trust before the first conversation: every claim is real and checkable, and real work is shown, not described.
2. One clear next step everywhere: book a free consultation; call and WhatsApp are always one tap away.
3. Speak to the business owner's outcome (credibility, being found, getting enquiries), not to design process.
4. Open pricing to qualify leads, with a free consultation to lower the barrier.
5. Nothing invented: placeholders are marked and removed only when real assets arrive.
