import { BUSINESS, formatUGX } from "./business.js";

/* Plain-text answers: rendered on the home page and reused for Google's FAQ structured data. */
const FIRST = BUSINESS.founder.split(" ")[0];

export const FAQ = [
	{
		q: "How much does a website cost in Uganda?",
		a: `Maverick websites start from ${formatUGX(BUSINESS.startingPrice)}. The final fee depends on the number of pages, the features you need and whether you also need branding. You get a written quote before any work begins.`,
	},
	{
		q: "How long does it take?",
		a: "It depends on the scope. Past projects have taken between two weeks and three months. The timeline is agreed with you before work starts.",
	},
	{
		q: "What happens on the free call?",
		a: `A 30-minute call or meeting with ${FIRST} about your business, goals and budget, followed by a recommendation. There is no obligation.`,
	},
	{
		q: "Do I need my content and photos ready?",
		a: `No. ${FIRST} tells you exactly what to prepare and helps shape the text for your pages.`,
	},
	{
		q: "Can I update the website myself?",
		a: "Yes, where you need to. Your site can include a simple content editor, and you are shown how to use it.",
	},
	{
		q: `Do you work with businesses outside ${BUSINESS.city}?`,
		a: "Yes. Clients are across Uganda and beyond, over the phone, WhatsApp and Google Meet.",
	},
];
