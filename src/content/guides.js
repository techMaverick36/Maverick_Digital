import { BUSINESS, formatUGX } from "../utils/business.js";

/*
 * Guides for business owners (/guides). Each answers a question Ugandan business
 * owners search for before they hire a web designer, then offers a free call.
 *
 * Writing rules: answer the question first (`answer`, about 50 words, true on its own, because
 * Google and AI tools quote it). Short sentences, everyday words, and explain any technical term
 * the first time it appears. Many readers use English as a second language. No invented
 * statistics or prices: anything from outside needs a link in `sources`.
 *
 * Plain data, so the pages, the sitemap and the link previews all read the same text.
 * Sections: { heading, paragraphs?, list?, ordered?, table?: { head, rows }, check?, after?, link?: { to, label } }.
 * `date` is the first publication, `updated` the last real change to the text.
 * `topic` preselects the booking form's topic (must be one of SERVICES in utils/booking.js).
 * `work` lists case studies that fit the guide. Preview image: public/og/guide-<slug>.jpg.
 */

const START = formatUGX(BUSINESS.startingPrice);
const FIRST = BUSINESS.founder.split(" ")[0];

export const guides = [
	{
		slug: "website-cost-in-uganda",
		teaser: "What changes the price, and the costs that come back every year.",
		title: "How much does a website cost in Uganda?",
		description: `A business website from Maverick Digital Hub starts from ${START}. See what changes the price, what you pay every year, and what to ask before a deposit.`,
		date: "2026-10-08",
		updated: "2026-12-24",
		answer: `A business website from Maverick Digital Hub starts from ${START}. Online shops, booking systems and larger sites cost more. The price depends on the number of pages, the features, and who prepares the text and photos. Plan for yearly costs too: the domain name, hosting and any maintenance.`,
		topic: "Website",
		work: ["jope-forwarders", "galaxy-pet-store"],
		service: "web-design",
		sections: [
			{
				heading: `What you get from ${START}`,
				list: [
					"A design in your brand, made for your business.",
					"Pages that work on phones and computers.",
					"Call and WhatsApp buttons, and an enquiry form.",
					"Page titles, descriptions and a sitemap, so Google can list the site.",
				],
				after: ["The final price is in a written quote. Work starts after you approve it."],
			},
			{
				heading: "What changes the price",
				paragraphs: ["Two quotes can be far apart because they cover different things. Compare them line by line."],
				table: {
					head: ["", "Costs less", "Costs more"],
					rows: [
						["Pages", "Home, services, about and contact", "A page for every service, product or branch"],
						["Features", "Call, WhatsApp and an enquiry form", "Online shop, bookings, Mobile Money payments, customer logins"],
						["Design", "A ready-made template with your logo", "A design made for your business"],
						["Text and photos", "You send them ready to use", "Someone writes the text and arranges the photos"],
						["Updates", "The designer makes each change", "Your team gets a content editor, often called a CMS"],
					],
				},
			},
			{
				heading: "What you pay once, and what you pay every year",
				table: {
					head: ["Cost", "When you pay", "What it is"],
					rows: [
						["Design and build", "Once", "Planning, designing and building the website"],
						["Domain name", "Every year", "Your address, such as yourcompany.co.ug"],
						["Hosting", "Every month or year", "The computer that keeps your website online"],
						["Business email", "Every month or year, if you want it", "Addresses such as info@yourcompany.co.ug"],
						["Maintenance", "Every month or year, if you want it", "Updates, backups and small fixes"],
					],
				},
				after: ["Ask for the second-year price in writing. Some offers are cheap in the first year and cost much more after that."],
			},
			{
				heading: "Warning signs in a cheap quote",
				list: [
					"The domain name will be in the designer’s name. If you stop working together, you could lose your address.",
					"There is no written list of pages and features.",
					"Nobody mentions what you will pay every year.",
					"Every small change needs a new payment.",
					"The designer can’t show you live websites they built.",
				],
			},
			{
				heading: "What to ask before you pay a deposit",
				ordered: true,
				list: [
					"What is included, page by page?",
					"Who will own the domain name, the hosting account and the content?",
					"How much will I pay every year after launch?",
					"How long will it take, and what do you need from me?",
					"Which live websites have you built?",
				],
			},
			{
				heading: "How Maverick prices a website",
				paragraphs: [
					`It starts with a free 30-minute call with ${FIRST} about your business and what the website needs to do. After the call you get a written quote with the scope, the timeline and the fee.`,
				],
				link: { to: "/services/web-design", label: "See what a website includes" },
			},
		],
		faqs: [
			{
				q: "How much does an online shop cost in Uganda?",
				a: "An online shop costs more than a standard business website, because it needs product pages, a cart, delivery details and often online payments. The price depends on the number of products and the ways customers can pay. Maverick gives a written quote after a free call.",
			},
			{
				q: "Do I have to pay for a website every year?",
				a: "Yes. The domain name and hosting are renewed, usually every year. Business email and maintenance are extra, and only if you want them.",
			},
			{
				q: "Is a cheap website a bad idea?",
				a: "A low price can be fine if the quote lists every page, the domain name is in your company’s name and you know the yearly costs. If one of those is missing, ask before you pay.",
			},
		],
	},
	{
		slug: "signs-your-website-is-outdated",
		teaser: "Check your current site before you pay for a new one.",
		title: "7 signs your company website is outdated",
		description: "7 signs your company website is losing you customers, a quick way to check each one on your phone, and how to tell if you need a fix or a new site.",
		date: "2026-10-08",
		updated: "2026-12-24",
		answer:
			"A company website is outdated if it is hard to use on a phone, slow on mobile data, shows a security warning, has old details, hides your phone number, can’t be updated by your team, or doesn’t appear on Google. 1 or 2 of these can often be fixed. If most apply, a new website usually makes more sense.",
		topic: "Website review",
		work: ["kainiu-investments", "high-flyer-trading"],
		service: "web-design",
		sections: [
			{
				heading: "1. It is hard to use on a phone",
				paragraphs: ["Small text, buttons that are hard to tap and pages that slide sideways all make people leave. Many of your visitors will only ever see the site on a phone."],
				check: "Open your website on your phone and count the seconds it takes to call your business from it.",
			},
			{
				heading: "2. It loads slowly on mobile data",
				paragraphs: ["Large photos and videos that play on their own use up data and make people wait. Google’s advice is to show the main content within 2.5 seconds."],
				check: "Turn off Wi-Fi and open the site. Then test the address at pagespeed.web.dev, a free tool from Google.",
			},
			{
				heading: "3. The browser shows a security warning",
				paragraphs: ["If your address starts with http, without the s, browsers warn visitors that the site is not secure. The fix is a security certificate (SSL). Many hosting companies include one."],
				check: "Tap the address bar. Your address should start with https.",
			},
			{
				heading: "4. The details are old",
				paragraphs: ["An old phone number, a service you stopped offering or a past year at the bottom of the page tells visitors that nobody looks after the site. Some will wonder if the business is still open."],
				check: "Read your contact page and the last line of your home page as if you were a new customer.",
			},
			{
				heading: "5. It is hard to contact you",
				paragraphs: ["Customers should be able to call or WhatsApp you with one tap, from any page. A form that sends messages to an inbox nobody opens loses customers without anyone noticing."],
				check: "Send yourself a message through the form. See who receives it, and how long that takes.",
			},
			{
				heading: "6. Your team can’t update it",
				paragraphs: ["When every small change needs a developer, the site stops being updated. A content editor lets your team change prices, add photos and post news in a few minutes."],
				check: "Ask who could change a price on the website today.",
			},
			{
				heading: "7. Customers can’t find it on Google",
				paragraphs: ["If competitors appear for your main service and you don’t, your website and your Google Business Profile both need work."],
				check: "Search your business name. Then search your service and town, such as “clearing and forwarding Kampala”.",
			},
			{
				heading: "Fix it or replace it?",
				table: {
					head: ["What you found", "What usually works"],
					rows: [
						["Old details, no WhatsApp button, no security certificate", "Fix the current website"],
						["Slow pages because of large photos", "Fix the current website"],
						["Hard to use on a phone, on every page", "Design a new website"],
						["Nobody can update it, or nobody has the login", "Often a new website, on accounts your company owns"],
					],
				},
				after: [`A free website review with ${FIRST} tells you which one you need and what it would cost.`],
			},
		],
		faqs: [
			{
				q: "How often should a company website be redesigned?",
				a: "There is no fixed number of years. Check it against these 7 signs once a year, and change prices, services and contact details as soon as they are out of date.",
			},
			{
				q: "Will a new website change my position on Google?",
				a: "It can. Keep the same page addresses where you can, and send visitors from old addresses to the new pages. Ask your designer how they will handle this before launch.",
			},
		],
		sources: [{ label: "Google Search Central: Core Web Vitals", url: "https://developers.google.com/search/docs/appearance/core-web-vitals" }],
	},
	{
		slug: "before-you-hire-a-web-designer",
		teaser: "What to gather first, and why it saves time.",
		title: "What to prepare before you hire a web designer",
		description: "A checklist for business owners in Uganda: the 7 things to decide and gather before you hire a web designer, so your website is ready sooner.",
		date: "2026-10-08",
		updated: "2026-12-24",
		answer:
			"Prepare 7 things: the main job of the website, your text and photos, your logo files, the logins for your domain name and hosting, 2 or 3 websites you like, your budget range, and 1 person who approves the work. Missing content and lost passwords are common reasons a website is late.",
		topic: "Website",
		work: ["kaleef-kreations", "studyinchinanow"],
		service: "web-design",
		sections: [
			{
				heading: "1. The main job of the website",
				paragraphs: [
					"Write down the one thing the website should bring you: calls and WhatsApp messages, online sales, bookings, or trust from partners and tender committees.",
					"One sentence is enough. It helps you and the designer decide what goes at the top of each page.",
				],
			},
			{
				heading: "2. Your text and photos",
				list: [
					"A short description of your business and your customers.",
					"Your services or products, with prices if you want to show them.",
					"Photos of your work, your team or your premises. Real photos build more trust than stock photos.",
					"Client names and reviews you have permission to use.",
					"Your phone number, email, location and working hours.",
				],
				after: ["Rough notes are fine. A good designer helps you shape them."],
			},
			{
				heading: "3. Your logo files",
				paragraphs: [
					"Ask whoever designed your logo for the original file: SVG, AI or PDF. These stay sharp at any size. A logo copied from a WhatsApp photo will look blurred.",
					"If you have brand colours and fonts, send those too.",
				],
				link: { to: "/services/branding", label: "No logo yet? See logo design and branding" },
			},
			{
				heading: "4. The logins for your domain name and hosting",
				paragraphs: [
					"If you already have a website address, find out who registered it and where. Make sure it is in your company’s name and that you can log in.",
					"Do the same for your hosting, business email and Google Business Profile.",
				],
			},
			{
				heading: "5. Websites you like",
				paragraphs: ["Save 2 or 3 links from any industry, with a line on what you like about each. Add 1 you dislike. This saves a round of design changes."],
			},
			{
				heading: "6. Your budget range",
				paragraphs: [`Share the range at the start, so the designer can tell you what fits. As a guide, Maverick websites start from ${START}.`],
				link: { to: "/guides/website-cost-in-uganda", label: "How much does a website cost in Uganda?" },
			},
			{
				heading: "7. One person who approves the work",
				paragraphs: ["Choose who has the final say on design and text, and how quickly they can reply. If you have a deadline, such as an event or a tender, say so on the first call."],
			},
			{
				heading: "If the website will collect customer details",
				paragraphs: ["Names, phone numbers and emails are personal data. Uganda has a data protection law, so check with the Personal Data Protection Office whether your business needs to register."],
			},
			{
				heading: "The checklist in one table",
				table: {
					head: ["Item", "Good enough to start"],
					rows: [
						["Main job", "1 sentence"],
						["Text", "Rough notes for each service"],
						["Photos", "The best ones on your phone"],
						["Logo", "The original file, or the designer’s contact"],
						["Logins", "Domain name, hosting, email"],
						["Examples", "2 or 3 links"],
						["Budget", "A range"],
						["Approval", "1 name"],
					],
				},
			},
		],
		faqs: [
			{
				q: "Do I need to write the website text myself?",
				a: `No. Send what you have, even rough notes. At Maverick, ${FIRST} tells you exactly what to prepare and helps shape the text for your pages.`,
			},
			{
				q: "What if I don’t have a logo?",
				a: "Create it before the website or at the same time, so the two match. Maverick can do both as one project.",
			},
			{
				q: "What if I lost the login for my domain name?",
				a: "Look through old receipts and emails to find the company you paid, then ask them to recover the account. Start early, because the new website can’t use that address without it.",
			},
		],
		sources: [{ label: "Personal Data Protection Office, Uganda", url: "https://pdpo.go.ug/" }],
	},
	{
		slug: "mobile-money-payments-on-your-website",
		teaser: "How it works, what you need and what to ask a payment provider.",
		title: "How to accept Mobile Money on your website",
		description: "How a website in Uganda takes MTN Mobile Money and Airtel Money: the steps a customer sees, what your business needs, and what to ask a payment provider.",
		date: "2026-10-08",
		updated: "2026-12-24",
		answer:
			"Your website connects to a payment provider that accepts MTN Mobile Money and Airtel Money. The customer enters a phone number and approves the payment with a PIN. The provider then sends the money to your business account, minus a fee. Your business needs its registration documents, an account to receive money, and a secure website.",
		topic: "Online shop or system",
		work: ["galaxy-pet-store", "high-flyer-trading"],
		service: "web-design",
		sections: [
			{
				heading: "What happens when a customer pays",
				ordered: true,
				list: [
					"The customer chooses Mobile Money on your website.",
					"They enter their phone number.",
					"A message appears on their phone, and they approve the payment with their PIN.",
					"The payment provider tells your website that the payment went through.",
					"The provider sends the money to your business account, minus its fee.",
				],
			},
			{
				heading: "3 ways to take Mobile Money",
				paragraphs: ["A full checkout is one option. If you take a few payments a week, start with a simpler one."],
				table: {
					head: ["Option", "Good for", "How it works"],
					rows: [
						["Your merchant number on the website", "A few payments a week", "Customers pay from their phone and send you the reference. You check each payment by hand."],
						["A payment link", "Deposits and invoices", "You send a link from your payment provider by WhatsApp or email."],
						["Checkout on the website", "Shop orders, bookings, tickets and donations", "The customer pays on the page, and the order is confirmed for you."],
					],
				},
			},
			{
				heading: "What to ask a payment provider",
				paragraphs: ["Pesapal and Flutterwave are 2 well-known providers that handle Mobile Money in Uganda. Ask any provider:"],
				list: [
					"Which payments do you accept: MTN, Airtel, Visa, Mastercard?",
					"What is the fee on each payment? Is there a setup or monthly fee?",
					"How often do you send the money to us, and to which account?",
					"Which documents do you need from our business?",
					"Who do we call when a payment goes wrong?",
				],
				after: ["Get the current fees in writing, because they change."],
			},
			{
				heading: "What your business needs",
				list: [
					"Business registration documents. Providers check who they are paying.",
					"A business bank account or Mobile Money account.",
					"Clear prices, terms and a refund policy on your website.",
					"A secure website, with an address that starts with https.",
				],
			},
			{
				heading: "How to help customers trust the payment page",
				list: [
					"Show the total before they pay.",
					"Tell them to expect a message on their phone.",
					"Send a confirmation by email or SMS.",
					"Keep your phone number and WhatsApp on the page, in case something goes wrong.",
				],
			},
		],
		faqs: [
			{
				q: "How much do payment providers charge?",
				a: "Each provider sets its own fees, usually a percentage of each payment. Mobile Money and card fees can differ. Ask for the current rates in writing, and decide whether you or the customer pays the fee.",
			},
			{
				q: "Can customers outside Uganda pay on my website?",
				a: "Yes, if your payment provider also accepts bank cards. Ask which cards and currencies it takes.",
			},
			{
				q: "Do I need online payments from the first day?",
				a: "No. If you sell a few large services, an invoice and your merchant number may be enough. A checkout can be added when you have many smaller payments.",
			},
		],
		sources: [
			{ label: "Pesapal Uganda: online payments", url: "https://www.pesapal.com/ug/business/online" },
			{ label: "Flutterwave: Uganda Mobile Money", url: "https://developer.flutterwave.com/docs/uganda" },
		],
	},
];

const words = (g) =>
	[
		g.answer,
		...g.sections.flatMap((s) => [s.heading, s.check ?? "", ...(s.paragraphs ?? []), ...(s.list ?? []), ...(s.after ?? []), ...(s.table?.rows.flat() ?? [])]),
		...(g.faqs ?? []).flatMap((f) => [f.q, f.a]),
	]
		.join(" ")
		.split(/\s+/).length;

export const readMinutes = (g) => Math.max(2, Math.round(words(g) / 220));

export const formatGuideDate = (iso) =>
	new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
