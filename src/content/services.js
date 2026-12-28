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
 *   extrasTitle, extrasNote, extras: [{ title, text, image, to }]: details with a picture and a link (optional)
 *   workTag (projects with this tag appear as related work) and workTitle, its heading (optional)
 *   ask: how the WhatsApp message names this service ("I would like to ask about ...")
 *   faqs: [{ q, a }]: only questions with confirmed answers, and nothing already said above
 *   guides: slugs from content/guides.js that help with this service
 */

const QUOTED = "Priced in a written quote after a free 30-minute call.";

export const servicePages = [
	{
		slug: "web-design",
		footerName: "Web design in Kampala",
		name: "Web design",
		topic: "Website",
		ask: "a website",
		seoTitle: "Website Design and Development in Kampala",
		seoDescription: `Website design and development in Kampala: company websites, online shops and web apps for Ugandan businesses, from ${formatUGX(BUSINESS.startingPrice)}. Book a free call.`,
		title: "Website design and development",
		place: "in Kampala",
		lede: "Company websites, online shops and web apps, designed around what your business does well. People can call or WhatsApp you from any page, and the site is set up so Google can list it.",
		priceLine: `From ${formatUGX(BUSINESS.startingPrice)}, with a written quote before work starts.`,
		price: { from: BUSINESS.startingPrice },
		facts: [
			{ value: `From ${formatUGX(BUSINESS.startingPrice)}`, label: "Starting price for a business website" },
			{ value: "2 weeks to 3 months", label: "How long past projects have taken" },
			{ value: "12 websites", label: "Live now, for clients in 3 countries" },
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
		extrasTitle: "Shops, tours and bookings",
		extrasNote: "These add to the price of a standard website. The quote lists each one.",
		extras: [
			{ title: "Online shops", text: "Product pages, prices and a cart, like the shop built for Galaxy Pet Store.", image: "/galaxypet-shop.webp", to: "/services/online-shops" },
			{ title: "Tour company websites", text: "A page for each trip and a request form, like the site built for Love Nature Safari.", image: "/thumbs/lovenature.webp", to: "/services/travel-websites" },
			{ title: "Online booking", text: "Customers choose a service and send their details, like the appointment form for Kaleef Kreations.", image: "/thumbs/kaleef.webp", to: "/work/kaleef-kreations" },
		],
		workTag: "Web Design",
		workTitle: "More client websites",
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
				a: "Your logo, the text and photos you already have, and one person who can approve the design. Maverick tells you exactly what else to prepare and helps shape the text.",
			},
		],
		guides: ["website-cost-in-uganda", "how-long-does-a-website-take", "before-you-hire-a-web-designer"],
	},
	{
		slug: "online-shops",
		footerName: "Online shop websites",
		name: "Online shops",
		topic: "Online shop or system",
		ask: "an online shop",
		seoTitle: "Online Shop and E-Commerce Websites in Uganda",
		seoDescription: "Online shop websites for businesses in Uganda: product pages with prices, a cart, WhatsApp orders and an editor for your team. See 4 live examples.",
		title: "Online shop websites",
		place: "your team can run",
		lede: "Customers browse on a phone, fill a cart and ask questions on WhatsApp. Your team adds products and changes prices without calling a developer.",
		priceLine: `Websites start from ${formatUGX(BUSINESS.startingPrice)}. The number of products and the ways to pay change the price.`,
		facts: [
			{ value: "4 live sites", label: "Shops, dealers and a repair business" },
			{ value: "4 weeks", label: "To build the Galaxy Pet Store shop and the High Flyer Trading catalogue" },
			{ value: "Your team", label: "Can change products and prices in a content editor" },
		],
		includesTitle: "What an online shop includes",
		includes: [
			{ title: "Product pages", text: "Photos, prices and details for each product, sorted so customers can find things." },
			{ title: "Cart and orders", text: "Customers choose several products and send 1 order." },
			{ title: "WhatsApp and call buttons", text: "For customers who want to ask before they buy." },
			{ title: "An editor for your team", text: "Add products, change prices and remove what is sold out." },
			{ title: "Delivery details", text: "Where you deliver, what it costs and how long it takes, shown before the customer orders." },
			{ title: "Mobile Money and cards, if you want them", text: "Added through a payment provider once your business account with them is approved." },
		],
		extrasTitle: "How 3 clients sell online",
		extrasNote: "Each one sells in a different way. Your shop can start simple and grow.",
		extras: [
			{ title: "A shop with a cart", text: "Galaxy Pet Store shows prices in shillings, and also takes bookings for grooming and boarding.", image: "/galaxypet-shop.webp", to: "/work/galaxy-pet-store" },
			{ title: "A catalogue the team runs", text: "High Flyer Trading adds and updates its own home appliances with a content editor.", image: "/thumbs/highflyer.webp", to: "/work/high-flyer-trading" },
			{ title: "Videos and WhatsApp", text: "RAC Gadgets shows its unboxing and repair videos, and customers ask on WhatsApp.", image: "/thumbs/racgadgets.webp", to: "/work/rac-gadgets" },
		],
		faqs: [
			{
				q: "How much does an online shop cost?",
				a: `Websites start from ${formatUGX(BUSINESS.startingPrice)}, and a shop costs more than a standard business website. The number of products, online payments and a content editor change the price. You get a written quote after a free call.`,
			},
			{
				q: "Do I need online payments from the first day?",
				a: "No. A shop can open with orders by cart, WhatsApp or phone, and you agree payment with the customer. Mobile Money and card payments can be added later.",
			},
			{
				q: "What do I need to have ready?",
				a: "Product names, prices and photos, how you deliver, and the name of the person on your team who will keep the list up to date.",
			},
			{
				q: "Can I sell on Instagram or Facebook and have a website too?",
				a: "Yes. Social media brings people in, and the website holds your full list with current prices. Put the link to the shop in your profile.",
			},
		],
		guides: ["mobile-money-payments-on-your-website", "website-cost-in-uganda", "how-long-does-a-website-take"],
	},
	{
		slug: "travel-websites",
		footerName: "Tour company websites",
		name: "Tour company websites",
		topic: "Website",
		ask: "a website for a tour company",
		seoTitle: "Websites for Tour Operators and Safari Companies",
		seoDescription: "Website design for tour operators and safari companies, from Kampala. A page for each trip, prices and booking requests. See 4 live travel websites.",
		title: "Websites for tour operators",
		place: "and safari companies",
		lede: "Show each trip the way you’d describe it in person: the route, the days, what’s included and your own photos. Travellers send a request with their dates from the same page. 4 travel websites are already live, in Uganda, Botswana and Burkina Faso.",
		priceLine: `Websites start from ${formatUGX(BUSINESS.startingPrice)}. The number of trip pages and the kind of booking form change the price.`,
		facts: [
			{ value: "4 live sites", label: "Safari companies, a tour operator and a visitor guide" },
			{ value: "3 countries", label: "Uganda, Botswana and Burkina Faso" },
			{ value: "1 request", label: "Trip, dates and contact details arrive together" },
		],
		includesTitle: "What a tour website includes",
		includes: [
			{ title: "A page for each trip", text: "The route, the length, what is included and your own photos." },
			{ title: "Prices travellers can compare", text: "A starting price on each trip, if you choose to show one." },
			{ title: "A request form with dates", text: "Travellers pick a trip, add their dates and send it in 1 go." },
			{ title: "Destination pages", text: "Parks, countries or towns, for people who search by place." },
			{ title: "WhatsApp and call buttons", text: "For travellers who want to talk before they plan." },
			{ title: "Common questions", text: "Visas, seasons, packing and payment, answered before they write to you." },
		],
		extrasTitle: "What 3 travel clients added",
		extrasNote: "Each site is built around how the company sells its trips.",
		extras: [
			{ title: "Itineraries with prices", text: "Djamana Tours & Travels shows the length and starting price of each tour across 6 West African countries.", image: "/thumbs/djamana.webp", to: "/work/djamana-tours" },
			{ title: "Bookings for each safari", text: "Love Nature Safari has a planning form, and a booking form on each experience.", image: "/thumbs/lovenature.webp", to: "/work/love-nature" },
			{ title: "Live details from the place", text: "Uganda Equator shows the time, daylight and weather at the line.", image: "/thumbs/ugandaequator.webp", to: "/work/uganda-equator" },
		],
		faqs: [
			{
				q: "Do you work with tour companies outside Uganda?",
				a: "Yes. 3 of the 4 travel websites are for companies in Botswana and Burkina Faso. The work happens over WhatsApp, phone and Google Meet.",
			},
			{
				q: "Can travellers pay on the website?",
				a: "Yes, if you add a payment provider that takes cards. Many trips need a check on dates and group size first, so a request form is a good place to start.",
			},
			{
				q: "What do I need to have ready?",
				a: "Your trips, with the length, the price and what is included. Your own photos. The details you need from a traveller before you can confirm a booking.",
			},
		],
		guides: ["tour-company-website-checklist", "website-cost-in-uganda", "google-maps-for-your-business"],
	},
	{
		slug: "branding",
		footerName: "Logo design and branding",
		name: "Branding",
		topic: "Branding",
		ask: "branding",
		seoTitle: "Logo Design and Branding in Kampala, Uganda",
		seoDescription: "Logo design and branding in Kampala: your logo, colours and brand guidelines, so your business looks the same on your website, documents and signs.",
		title: "Logo design and branding",
		place: "in Kampala",
		lede: "One logo and one set of colours, used the same way on your website, documents, signs and social pages. You also get a short guide, so anyone who designs for you gets it right.",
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
		ask: "UI/UX design",
		seoTitle: "UI/UX Design for Apps and Customer Portals, Uganda",
		seoDescription: "UI/UX design in Kampala for apps, customer portals and websites: planned around how people use them, then designed as screens that are simple to use.",
		title: "UI/UX design for apps",
		place: "and customer portals",
		lede: "Screens people can use the first time they open your app. You see a simple sketch of each one and ask for changes, then get the finished design in your brand.",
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
		workTitle: "Live sites with UI/UX work",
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
		ask: "IT support",
		seoTitle: "Business IT Setup and Support in Kampala",
		seoDescription: "Business IT setup and support in Kampala: a review of how your team works, systems and software that fit, and someone to call when something stops working.",
		title: "Business IT setup and support",
		place: "in Kampala",
		lede: "Systems and software that fit the way your team works, and someone to call when you need help. It starts with a look at how you work today.",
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
