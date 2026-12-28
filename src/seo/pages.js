import { BUSINESS, formatUGX } from "../utils/business.js";
import { projects, shortTitle } from "../utils/constants.jsx";
import { FAQ } from "../utils/faq.js";
import { guides } from "../content/guides.js";
import { servicePages } from "../content/services.js";
import { caseNotes } from "../content/work.js";

/*
 * Titles, descriptions, preview images and structured data for every public page.
 * Read by the <Seo> component in the browser and by scripts/prerender.mjs at build
 * time (which writes them into each page's HTML, so Google and WhatsApp/Facebook/
 * LinkedIn link previews see them without running JavaScript).
 *
 * Keywords follow what Ugandan business owners search for: "web design company in
 * Kampala", "website developers in Kampala", "website design cost in Uganda".
 * Use them naturally; never stuff them.
 */

export const SITE_NAME = BUSINESS.name;
export const DEFAULT_IMAGE = "/og/default.jpg";

const crumbs = (site, items) => ({
	"@context": "https://schema.org",
	"@type": "BreadcrumbList",
	itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${site}${path}` })),
});

/* A page that lists other pages, in the order shown */
const itemList = (site, name, items) => ({
	"@context": "https://schema.org",
	"@type": "ItemList",
	name,
	itemListElement: items.map(([label, path], i) => ({ "@type": "ListItem", position: i + 1, name: label, url: `${site}${path}` })),
});

const upperFirst = (t) => t[0].toUpperCase() + t.slice(1);

export const homeMeta = {
	title: "Web Design Company in Kampala, Uganda",
	description: `Web design company in Kampala, Uganda, for businesses at home and abroad. Websites, online shops and branding, from ${formatUGX(BUSINESS.startingPrice)}. Book a free call.`,
	path: "/",
	faq: FAQ,
};

export const portfolioMeta = {
	title: "Website Design Portfolio, Uganda",
	description: `${projects.length} live websites designed and built in Kampala for safari companies, shops, a forwarder, a charity and more. See each project and what it took.`,
	path: "/portfolio",
	schema: (site) => [
		crumbs(site, [["Home", "/"], ["Work", "/portfolio"]]),
		itemList(site, "Client websites", projects.map((p) => [`${upperFirst(caseNotes(p.slug).kind)} for ${shortTitle(p)}`, `/work/${p.slug}`])),
	],
};

export const guidesMeta = {
	title: "Website Guides for Ugandan Businesses",
	description: "Plain-English guides for business owners in Uganda: website prices, build times, .ug or .com, Google Maps, Mobile Money and what to prepare first.",
	path: "/guides",
	schema: (site) => [crumbs(site, [["Home", "/"], ["Guides", "/guides"]]), itemList(site, "Guides", guides.map((g) => [g.title, `/guides/${g.slug}`]))],
};

export const caseStudyMeta = (p) => {
	const what = `${upperFirst(caseNotes(p.slug).kind)} for ${shortTitle(p)}`;
	const credit = `${p.description} Designed and built by ${SITE_NAME}.`;
	return {
		title: what,
		description: credit.length <= 160 ? credit : p.description, // search results cut off around 160 characters
		path: `/work/${p.slug}`,
		image: `/og/${p.slug}.jpg`,
		type: "article",
		schema: (site) => [
			crumbs(site, [["Home", "/"], ["Work", "/portfolio"], [shortTitle(p), `/work/${p.slug}`]]),
			{
				"@context": "https://schema.org",
				"@type": "CreativeWork",
				name: what,
				description: p.description,
				url: `${site}/work/${p.slug}`,
				image: `${site}/og/${p.slug}.jpg`,
				creator: { "@id": `${site}/#business` },
				about: { "@type": "Organization", name: p.title, url: p.link },
				keywords: [p.sector, ...p.tags].join(", "),
			},
		],
	};
};

export const guideMeta = (g) => ({
	title: g.title,
	description: g.description,
	path: `/guides/${g.slug}`,
	image: `/og/guide-${g.slug}.jpg`,
	type: "article",
	lastmod: g.updated ?? g.date,
	faq: g.faqs,
	schema: (site) => [
		crumbs(site, [["Home", "/"], ["Guides", "/guides"], [g.title, `/guides/${g.slug}`]]),
		{
			"@context": "https://schema.org",
			"@type": "Article",
			headline: g.title,
			description: g.description,
			datePublished: g.date,
			dateModified: g.updated ?? g.date,
			image: `${site}/og/guide-${g.slug}.jpg`,
			mainEntityOfPage: `${site}/guides/${g.slug}`,
			abstract: g.answer,
			author: { "@id": `${site}/#founder`, "@type": "Person", name: BUSINESS.founder, url: `${site}/#about` },
			publisher: { "@id": `${site}/#business` },
			...(g.sources ? { citation: g.sources.map((x) => x.url) } : {}),
		},
	],
});

/* Every page that should be in the sitemap and get its own prerendered HTML. */
export const serviceMeta = (s) => ({
	title: s.seoTitle,
	description: s.seoDescription,
	path: `/services/${s.slug}`,
	image: `/og/service-${s.slug}.jpg`,
	faq: s.faqs,
	schema: (site) => [
		crumbs(site, [["Home", "/"], [s.name, `/services/${s.slug}`]]),
		{
			"@context": "https://schema.org",
			"@type": "Service",
			name: s.seoTitle,
			serviceType: s.name,
			description: s.lede,
			url: `${site}/services/${s.slug}`,
			provider: { "@id": `${site}/#business` },
			areaServed: { "@type": "Country", name: BUSINESS.country },
			...(s.price
				? { offers: { "@type": "Offer", price: s.price.from, priceCurrency: BUSINESS.currency, description: "Starting price; final price in a written quote" } }
				: {}),
		},
	],
});

export const publicPages = () => [
	{ ...homeMeta, priority: "1.0" },
	{ ...portfolioMeta, priority: "0.8" },
	...projects.filter((p) => p.slug).map((p) => ({ ...caseStudyMeta(p), priority: "0.7" })),
	{ ...guidesMeta, priority: "0.8" },
	...guides.map((g) => ({ ...guideMeta(g), priority: "0.7" })),
	...servicePages.map((s) => ({ ...serviceMeta(s), priority: "0.9" })),
];

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const hhmm = (h) => `${String(h).padStart(2, "0")}:00`;

/* Matches the Google Business Profile: keep src/utils/business.js in sync with it (same name, phone, address). */
const organization = (site, image) => ({
	"@context": "https://schema.org",
	"@type": "ProfessionalService",
	"@id": `${site}/#business`,
	name: SITE_NAME,
	url: site,
	logo: `${site}/brand-mark.png`,
	image,
	description: "Web design company in Kampala, Uganda: websites, online shops, branding, app design and IT support for businesses at home and abroad.",
	email: BUSINESS.email,
	telephone: BUSINESS.phones[0].tel,
	priceRange: `From ${formatUGX(BUSINESS.startingPrice)}`,
	currenciesAccepted: BUSINESS.currency,
	founder: {
		"@type": "Person",
		"@id": `${site}/#founder`,
		name: BUSINESS.founder,
		jobTitle: "Founder and web designer",
		image: `${site}/Martin2.webp`,
		url: `${site}/#about`,
		worksFor: { "@id": `${site}/#business` },
	},
	contactPoint: BUSINESS.phones.map((p) => ({ "@type": "ContactPoint", contactType: "sales", telephone: p.tel, areaServed: BUSINESS.countryCode, availableLanguage: "English" })),
	hasOfferCatalog: {
		"@type": "OfferCatalog",
		name: "Services",
		itemListElement: servicePages.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, url: `${site}/services/${s.slug}` } })),
	},
	...(BUSINESS.googlePlaceId ? { hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE_NAME)}&query_place_id=${BUSINESS.googlePlaceId}` } : {}),
	address: {
		"@type": "PostalAddress",
		...(BUSINESS.address?.street ? { streetAddress: BUSINESS.address.street } : {}),
		addressLocality: BUSINESS.city,
		...(BUSINESS.address?.area ? { addressRegion: BUSINESS.address.area } : {}),
		addressCountry: BUSINESS.countryCode,
	},
	areaServed: [
		{ "@type": "City", name: BUSINESS.city },
		{ "@type": "Country", name: BUSINESS.country },
	],
	knowsAbout: ["Web design", "Website development", "E-commerce websites", "Branding", "UI/UX design", "IT support"],
	openingHoursSpecification: BUSINESS.hours.map((h) => ({
		"@type": "OpeningHoursSpecification",
		dayOfWeek: h.days.map((d) => DAY_NAMES[d]),
		opens: hhmm(h.open),
		closes: hhmm(h.close),
	})),
	sameAs: [BUSINESS.googleProfileUrl, ...(BUSINESS.profiles ?? [])].filter(Boolean),
});

/*
 * Everything that goes in <head> for one page, as plain data:
 * { title, meta: [{ name|property, content }], links: [{ rel, href }], jsonLd: [{ id, data }] }
 */
export function headFor(page, site) {
	const url = `${site}${page.path === "/" ? "/" : page.path}`;
	const image = `${site}${page.image ?? DEFAULT_IMAGE}`;
	const title = page.title ? `${page.title} | ${SITE_NAME}` : SITE_NAME;

	const jsonLd = [
		{ id: "organization-schema", data: organization(site, `${site}${DEFAULT_IMAGE}`) },
		{ id: "website-schema", data: { "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: site, inLanguage: "en", publisher: { "@id": `${site}/#business` } } },
	];
	if (page.faq?.length) {
		jsonLd.push({
			id: "faq-schema",
			data: {
				"@context": "https://schema.org",
				"@type": "FAQPage",
				mainEntity: page.faq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
			},
		});
	}
	(page.schema?.(site) ?? []).forEach((data, i) => jsonLd.push({ id: `page-schema-${i}`, data }));

	return {
		title,
		meta: [
			{ name: "description", content: page.description },
			{ name: "robots", content: page.noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large, max-snippet:-1" },
			{ property: "og:type", content: page.type ?? "website" },
			{ property: "og:site_name", content: SITE_NAME },
			{ property: "og:locale", content: "en_UG" },
			{ property: "og:title", content: title },
			{ property: "og:description", content: page.description },
			{ property: "og:url", content: url },
			{ property: "og:image", content: image },
			{ property: "og:image:width", content: "1200" },
			{ property: "og:image:height", content: "630" },
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:title", content: title },
			{ name: "twitter:description", content: page.description },
			{ name: "twitter:image", content: image },
		],
		links: [{ rel: "canonical", href: url }],
		jsonLd,
	};
}
