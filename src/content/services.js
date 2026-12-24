import { BUSINESS, formatUGX } from "../utils/business.js";

/*
 * Service pages (/services/<slug>). One page per service so each can rank for its own
 * search ("web design Kampala", "logo design Uganda", ...).
 *
 * Rule for this file: only facts already confirmed elsewhere on the site (pricing
 * packages, service descriptions, FAQ, case studies). If a fact is not confirmed,
 * leave the field out: the page then hides that part instead of guessing.
 *
 * Fields
 *   slug, footerName (footer link text), name (short), topic (booking topic, must be in SERVICES in utils/booking.js)
 *   seoTitle, seoDescription: for Google and link previews
 *   title + place: the h1;  lede: the direct answer to "what is this service?"
 *   priceLine: one sentence on price (always shown);  price: { from } in UGX for Google, when confirmed
 *   facts: [{ value, label }]: the row under the header (optional)
 *   explainer: { q, a }: plain-English meaning (optional)
 *   includesTitle, includes: [{ title, text }]: what the client gets
 *   extras: [{ title, text, image, slug }]: quoted separately, each with a real project (optional)
 *   workTag: projects whose tags include this appear as related work (optional)
 *   faqs: [{ q, a }]: only questions with confirmed answers, and nothing already said above
 *   guides: slugs from content/guides.js that help with this service
 */

const FIRST = BUSINESS.founder.split(" ")[0];
const QUOTED = "Priced in a written quote after a free 30-minute call.";

export const servicePages = [
	{
		slug: "web-design",
		footerName: "Web design in Kampala",
		name: "Web design",
		topic: "Website",
		seoTitle: "Website Design and Development in Kampala",
		seoDescription: `Website design and development in Kampala: company websites, online shops and web apps for Ugandan businesses, from ${formatUGX(BUSINESS.startingPrice)}. Book a free call.`,
		title: "Website design and development",
		place: "in Kampala",
		lede: "Company websites, online shops and web apps for businesses across Uganda. Every site works on phones, has call and WhatsApp buttons, and is set up so Google can list it.",
		priceLine: `From ${formatUGX(BUSINESS.startingPrice)}, with a written quote before work starts.`,
		price: { from: BUSINESS.startingPrice },
		facts: [
			{ value: `From ${formatUGX(BUSINESS.startingPrice)}`, label: "Starting price for a business website" },
			{ value: "2 weeks to 3 months", label: "How long past projects have taken" },
			{ value: "12 websites", label: "Built for clients in Uganda and abroad" },
		],
		includesTitle: "What a website includes",
		includes: [
			{ title: "Custom design in your brand", text: "Pages designed around your logo, colours and content." },
			{ title: "Works on every phone", text: "Tested on phones and computers before it goes live." },
			{ title: "Call and WhatsApp buttons", text: "Visitors can reach you with one tap from any page." },
			{ title: "Enquiry form", text: "For visitors who would rather write than call." },
			{ title: "Google search basics", text: "Page titles, descriptions and a sitemap, so Google can read and list your pages." },
			{ title: "Content editor, if you want one", text: "A simple editing tool, often called a CMS, so your team can update pages without a developer." },
		],
		extras: [
			{ title: "Online shops", text: "Product listings, prices and a cart, like the shop built for Galaxy Pet Store.", image: "/galaxypet-shop.webp", slug: "galaxy-pet-store" },
			{ title: "Online booking", text: "Customers choose a service and send their details, like the appointment form for Kaleef Kreations.", image: "/thumbs/kaleef.webp", slug: "kaleef-kreations" },
			{ title: "Catalogues your team manages", text: "High Flyer Trading updates its own products with a built-in content editor.", image: "/thumbs/highflyer.webp", slug: "high-flyer-trading" },
		],
		workTag: "Web Design",
		faqs: [
			{
				q: "How long does a website take?",
				a: "Past projects have taken between 2 weeks and 3 months, depending on the number of pages and features. The timeline is agreed with you in writing before work starts.",
			},
			{
				q: "Can I update the website myself?",
				a: "Yes, where you need to. Your site can include a simple content editor, and you are shown how to use it.",
			},
			{
				q: "What do you need from me?",
				a: `Your logo, the text and photos you already have, and one person who can approve the design. ${FIRST} tells you exactly what else to prepare and helps shape the text.`,
			},
		],
		guides: ["website-cost-in-uganda", "before-you-hire-a-web-designer", "signs-your-website-is-outdated"],
	},
	{
		slug: "branding",
		footerName: "Logo design and branding",
		name: "Branding",
		topic: "Branding",
		seoTitle: "Logo Design and Branding in Kampala, Uganda",
		seoDescription: "Logo design and branding in Kampala: your logo, colours and brand guidelines, so your business looks the same on your website, documents, signage and social media.",
		title: "Logo design and branding",
		place: "in Kampala",
		lede: "A logo, colours and brand guidelines, so your business looks the same everywhere: on your website, documents, signage and social media. For new businesses, and for businesses ready for a new look.",
		priceLine: QUOTED,
		/* TODO (owner): starting price, typical timeline, and the exact files a client receives. */
		includesTitle: "What branding includes",
		includes: [
			{ title: "Logo and brand identity", text: "Your logo and the colours that go with it, designed to suit your business." },
			{ title: "Brand guidelines", text: "A short guide to using your logo and colours, so anyone who designs for you gets it right." },
			{ title: "Your brand in daily use", text: "Your logo and colours on the things customers see, such as documents and signage." },
		],
		/* TODO (owner): add a "Branding" tag to projects where you designed the brand, then set workTag. */
		faqs: [
			{
				q: "Should I do branding before my website?",
				a: "If you do not have a logo yet, create it before the website or at the same time, so the two match.",
			},
			{
				q: "Can you do the branding and the website together?",
				a: "Yes. The Brand and website package covers your logo, brand guidelines and everything in a business website, quoted as one project.",
			},
		],
		guides: ["before-you-hire-a-web-designer", "website-cost-in-uganda"],
	},
	{
		slug: "ui-ux-design",
		footerName: "UI/UX design for apps",
		name: "UI/UX design",
		topic: "UI/UX design",
		seoTitle: "UI/UX Design for Apps and Customer Portals, Uganda",
		seoDescription: "UI/UX design in Kampala for apps, customer portals and websites: planned around how people use them, then designed as screens that are simple to use.",
		title: "UI/UX design for apps",
		place: "and customer portals",
		lede: "Screens for apps, portals and websites, planned around how people use them. You see a simple sketch of each screen first, then the finished design.",
		priceLine: QUOTED,
		explainer: {
			q: "What does UI/UX mean?",
			a: "UX (user experience) is how easy something is to use. UI (user interface) is what the screens look like. With good UI/UX, your customers and staff can do what they came to do without asking for help.",
		},
		includesTitle: "What UI/UX design includes",
		includes: [
			{ title: "Customer steps", text: "A map of what people do, for example from signing up to paying, and the points where they get stuck." },
			{ title: "Screen sketches", text: "Simple drawings of each screen, often called wireframes, so you can agree the layout first." },
			{ title: "Finished screens", text: "Every screen in your brand, with the same buttons, forms and colours across the product." },
			{ title: "Testing with real tasks", text: "The designs are checked against real tasks, and whatever slows people down gets fixed." },
		],
		/* TODO (owner): starting price and typical timeline. */
		workTag: "UI/UX",
		faqs: [
			{
				q: "Do you also build what you design?",
				a: "Yes, for websites and web apps. The live sites on this page show finished UI/UX work.",
			},
		],
		guides: ["before-you-hire-a-web-designer", "signs-your-website-is-outdated"],
	},
	{
		slug: "it-support",
		footerName: "Business IT support",
		name: "IT support",
		topic: "IT support",
		seoTitle: "Business IT Setup and Support in Kampala",
		seoDescription: "Business IT setup and support in Kampala: a review of how your team works, systems and software that fit, and someone to call when something stops working.",
		title: "Business IT setup and support",
		place: "in Kampala",
		lede: "A review of how your team works, systems and software that fit, and day-to-day support after setup.",
		priceLine: QUOTED,
		includesTitle: "What IT support includes",
		includes: [
			{ title: "A review of how you work", text: "A look at how your team works today, and where the right software could save time." },
			{ title: "System setup", text: "Systems and software set up to fit the way you work." },
			{ title: "Day-to-day support", text: "When something stops working, your team has someone to call." },
			{ title: "Advice before you buy", text: "Clear advice on software and services, so you only pay for what you need." },
		],
		/* TODO (owner): list the systems you actually set up (e.g. business email, office software,
		   networks), a starting price or monthly support fee, and any clients you support. */
		faqs: [
			{
				q: "Do you offer ongoing support?",
				a: "Yes. After setup, your team gets day-to-day support. What is covered, and the cost, is agreed in writing before work starts.",
			},
		],
		guides: ["website-cost-in-uganda", "signs-your-website-is-outdated"],
	},
];

export const findService = (slug) => servicePages.find((s) => s.slug === slug);
