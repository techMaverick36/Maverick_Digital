import { BUSINESS, formatUGX } from "./business.js";

/* Plain-text answers: rendered on the home page and reused for Google's FAQ structured data. */

export const FAQ = [
	{
		q: "How much does a website cost?",
		a: `Maverick websites start from ${formatUGX(BUSINESS.startingPrice)}. The number of pages, the features and whether you need branding too all change the price. You get the exact figure in writing before any work begins.`,
	},
	{
		q: "How long does it take?",
		a: "The quickest so far took 2 weeks and the longest took 3 months. More pages take longer, and so does waiting for text and photos. Your dates are agreed before work starts.",
	},
	{
		q: "What happens on the free call?",
		a: "You talk about your business, what you want from the website, and your budget. After 30 minutes you have a recommendation and an idea of the cost. You can stop there if you like.",
	},
	{
		q: "Do I need my content and photos ready?",
		a: "No. Bring what you have, even rough notes. You get a list of what to prepare, and help with the wording.",
	},
	{
		q: "Can I update the website myself?",
		a: "Yes. Your site can include a simple editor for text, photos and prices, and you’re shown how to use it.",
	},
	{
		q: "Do you work with businesses in other countries?",
		a: "Yes. Clients so far are in Uganda, Botswana and Burkina Faso. The work happens over WhatsApp, phone and Google Meet.",
	},
];
