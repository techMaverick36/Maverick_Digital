import { projects } from "../utils/constants.jsx";

/*
 * Case study extras (/work/<slug>) and the groups on /portfolio.
 *
 * kind:   what was built, used in the page heading and the Google title ("A <kind> for <client>")
 * closer: 2 crops of the homepage screenshot with a note on each. `at` is [x, y, width] in pixels of the
 *         1600px screenshot (or of `src`), always cut to 16:10. Only describe what can be seen in the crop.
 *         If a client changes their homepage, update the screenshot and these notes together.
 */
const notes = {
	"djamana-tours": {
		kind: "West Africa tours website",
		closer: [
			{ at: [515, 345, 560], title: "Two ways to start", text: "“Explore Our Tours” is for travellers who want a ready itinerary. “Plan a Custom Trip” is for everyone else." },
			{ at: [1190, 0, 410], title: "“Plan a Trip” in the header", text: "The green button comes after destinations, trips and festivals in the menu, so travellers can start planning from the top of the page." },
		],
	},
	"kaleef-kreations": {
		kind: "cleaning website with online booking",
		closer: [
			{ at: [190, 140, 760], title: "Who it is for, first", text: "The headline names homes and Airbnb rentals, so both kinds of customer know they are in the right place." },
			{ at: [950, 0, 550], title: "One yellow button", text: "“Book An Appointment” is in the header and again under the headline, both in the brand yellow." },
		],
	},
	"uganda-equator": {
		kind: "visitor guide",
		closer: [
			{ at: [178, 445, 600], title: "Live at the line", text: "The time at Kayabwe and today’s hours of daylight update on the page. The next zero-shadow day and the weather sit beside them." },
			{ at: [530, 60, 580], title: "The real stop", text: "The first screen shows the Equator monument itself, so travellers know what to look for from the road." },
		],
	},
	"love-nature": {
		kind: "safari website",
		closer: [
			{ at: [200, 200, 700], title: "Named places", text: "Chobe, Moremi, Savuti, Victoria Falls and the Okavango Delta are in the opening lines, so travellers see their destination straight away." },
			{ at: [850, 0, 560], title: "A form one tap away", text: "“Plan Your Safari” is in the header, and “Start Yours Now” is under the headline." },
		],
	},
	"kalwizi-travel": {
		kind: "Botswana safari website",
		closer: [
			{ at: [190, 270, 680], title: "Where the trip starts", text: "“Kasane, Botswana” sits above the headline, with “Plan Your Safari” just below the introduction." },
			{ at: [760, 0, 640], title: "Everything in one menu", text: "Services, common questions and contact details are all in the header, with “Get in Touch” at the end." },
		],
	},
	"jope-forwarders": {
		kind: "clearing and forwarding website",
		closer: [
			{ at: [480, 230, 660], title: "The service is the headline", text: "“Customs Clearing & Forwarding Agent” tells importers what JOPE does before anything else on the page." },
			{ at: [1070, 0, 520], title: "Two quote buttons", text: "The orange “Get Quote” button is in the header, and a second one is in the middle of the first screen." },
		],
	},
	"galaxy-pet-store": {
		kind: "online pet shop",
		closer: [
			{ at: [290, 190, 690], title: "Shop or book", text: "The 2 things customers come for each have a button: “Shop products” and “Book a service”. The shop’s address is just above." },
			{ src: "/galaxypet-shop.webp", at: [230, 60, 740], title: "Prices in shillings", text: "Every product shows its price and an “Add to cart” button, so customers can compare before they call." },
		],
	},
	"acts-of-love-foundation": {
		kind: "charity website",
		closer: [
			{ at: [250, 165, 700], title: "Donate or partner", text: "The first screen asks visitors for 1 of 2 things: a donation or a partnership." },
			{ at: [760, 0, 660], title: "A donation button that stands out", text: "“Donate Now” is the only red button in the header, after programmes and ways to get involved." },
		],
	},
	"rac-gadgets": {
		kind: "gadget and repair website",
		closer: [
			{ at: [636, 328, 650], title: "Repairs on video", text: "Screen replacements, data transfer and phone set-up each have their own video tile." },
			{ at: [300, 40, 655], title: "Straight from social media", text: "The section shows the shop’s own unboxing and repair clips, so customers can see the work before they visit." },
		],
	},
	studyinchinanow: {
		kind: "scholarship website",
		closer: [
			{ at: [310, 160, 680], title: "The offer in 3 words", text: "“Fully-funded scholarships” and the intake year come first, then one short paragraph on what the service does." },
			{ at: [786, 0, 520], title: "The menu follows the process", text: "Scholarships, requirements, how to apply, contact, then “Apply Now”: the order a student needs them in." },
		],
	},
	"high-flyer-trading": {
		kind: "home appliance shop website",
		closer: [
			{ at: [260, 290, 700], title: "Buy online or visit", text: "“Shop Now” and “Visit Showroom” sit side by side, for customers who want to see an appliance first." },
			{ at: [785, 0, 560], title: "Questions and cart together", text: "The WhatsApp button and the shopping cart are next to each other in the header." },
		],
	},
	"kainiu-investments": {
		kind: "tricycle dealer website",
		closer: [
			{ at: [225, 140, 570], title: "What it sells, in red", text: "“Tricycles & Parts” stands out in the headline, with a button straight to the product gallery." },
			{ at: [750, 100, 640], title: "The real product", text: "The main photo shows a row of the tricycles Kainiu sells." },
		],
	},
};

/* Groups on /portfolio. `more` is the heading over related projects; `ready` and `changes` are the advice under each case study in the group. */
export const workGroups = [
	{
		id: "travel",
		name: "Travel and tourism",
		more: "More travel websites",
		text: "People planning a trip keep a lot of tabs open. These sites let them compare trips and send a request without leaving the page.",
		slugs: ["uganda-equator", "love-nature", "djamana-tours", "kalwizi-travel"],
		ready: "Your trips, with the length, the price and what is included. Your own photos. The details you need from a traveller before you can confirm a booking.",
		changes: "The number of trip pages and the kind of booking form",
		service: { to: "/services/travel-websites", label: "See what a tour website includes" },
	},
	{
		id: "shops",
		name: "Shops and dealers",
		more: "More shops and dealers",
		text: "Buyers want a photo, the details and a way to ask. Each of these has a cart, a WhatsApp button or a phone number close by.",
		slugs: ["galaxy-pet-store", "high-flyer-trading", "rac-gadgets", "kainiu-investments"],
		ready: "Product names, prices and photos. How you deliver. The name of the person on your team who will keep the list up to date.",
		changes: "The number of products, online payments and a content editor for your team",
		service: { to: "/services/online-shops", label: "See what an online shop includes" },
	},
	{
		id: "services",
		name: "Services, education and non-profit",
		more: "More client websites",
		text: "A service is hard to show in a photo. These sites explain it in plain words, then take the quote request, booking, application or donation.",
		slugs: ["jope-forwarders", "kaleef-kreations", "studyinchinanow", "acts-of-love-foundation"],
		ready: "A short description of each service. The questions customers always ask. The name of the person who answers each enquiry.",
		changes: "The number of service pages, and forms for bookings, applications or donations",
		service: { to: "/services/web-design", label: "See what a website includes" },
	},
];

export const projectBySlug = (slug) => projects.find((p) => p.slug === slug);
export const groupOf = (slug) => workGroups.find((g) => g.slugs.includes(slug));
export const caseNotes = (slug) => notes[slug];
