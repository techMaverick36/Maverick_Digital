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
 * `work` lists case studies that fit the guide, `related` the guides to read next. Preview image: public/og/guide-<slug>.jpg.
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
		related: ["how-long-does-a-website-take", "before-you-hire-a-web-designer", "ug-or-com-domain-name"],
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
				link: { to: "/services/online-shops", label: "See what an online shop includes" },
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
				link: { to: "/guides/ug-or-com-domain-name", label: "How to choose between .ug, .co.ug and .com" },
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
		slug: "how-long-does-a-website-take",
		teaser: "Real build times from 6 client websites, and how to finish sooner.",
		title: "How long does it take to build a website?",
		description: "Real build times from 6 client websites: the quickest took 2 weeks, the longest 3 months. See what slows a website down and how to finish sooner.",
		date: "2026-12-24",
		updated: "2026-12-24",
		answer:
			"5 of 6 client websites timed by Maverick Digital Hub were finished in 2 to 4 weeks. The longest took 3 months. A company website with a few pages is the quickest to build. Shops, catalogues and large redesigns take longer. Late text, late photos and slow approval are common reasons for delay.",
		topic: "Website",
		work: ["jope-forwarders", "studyinchinanow"],
		related: ["website-cost-in-uganda", "before-you-hire-a-web-designer", "google-maps-for-your-business"],
		sections: [
			{
				heading: "Build times of 6 real websites",
				paragraphs: ["These are the Maverick projects with a recorded build time. All 6 are live."],
				table: {
					head: ["Website", "What was built", "Time"],
					rows: [
						["JOPE Forwarders", "Company website for a clearing and forwarding agent", "2\u00a0weeks"],
						["Acts of Love Empowerment Foundation", "Charity website with donation and partner pages", "2\u00a0weeks"],
						["Galaxy Pet Store", "Online shop with grooming and boarding bookings", "4\u00a0weeks"],
						["StudyInChinaNow", "Scholarship listings with an application guide", "4\u00a0weeks"],
						["High Flyer Trading", "Product catalogue with a content editor", "4\u00a0weeks"],
						["Kainiu Investments", "Redesign with a product gallery and dealer details", "3\u00a0months"],
					],
				},
				link: { to: "/portfolio", label: "See all client websites" },
			},
			{
				heading: "What happens between the first call and launch",
				ordered: true,
				list: [
					"A free 30-minute call about your business and what the website needs to do.",
					"A written quote with the scope, the timeline and the fee.",
					"The design. You see the pages and ask for changes before anything is built.",
					"The build, tested on phones and computers.",
					"Launch, with page titles, descriptions and a sitemap in place for Google.",
				],
			},
			{
				heading: "What slows a website down",
				table: {
					head: ["Delay", "How to avoid it"],
					rows: [
						["The text and photos arrive late", "Collect them before the design starts. Rough notes are enough."],
						["Several people approve the design", "Choose 1 person who decides, and tell the team."],
						["Nobody has the domain name login", "Find it in the first week. Old receipts and emails show who was paid."],
						["New features are added halfway", "Launch with the agreed list. Put new ideas in a second phase."],
						["A payment provider is still checking documents", "Apply early if you want Mobile Money or cards at launch."],
					],
				},
			},
			{
				heading: "If you have a fixed launch date",
				paragraphs: [
					"Count back from the date. With build times between 2 weeks and 3 months, a first call 2 months before an event, a new season or a shop opening leaves room for changes.",
					"If the date is closer, launch a smaller site first: home, services, about and contact. Add the rest afterwards.",
				],
				link: { to: "/guides/before-you-hire-a-web-designer", label: "See what to prepare before the first call" },
			},
		],
		faqs: [
			{
				q: "Can a website be built in 1 week?",
				a: "The quickest Maverick project took 2 weeks. If someone offers a site in a few days, ask what is left out: your own design, the text, testing on phones or the Google basics.",
			},
			{
				q: "Is a redesign quicker than a new website?",
				a: "Not always. The longest project in the table, 3 months, was a redesign. Old content has to be checked, moved and often rewritten.",
			},
			{
				q: "How soon will a new website appear on Google?",
				a: "Google says crawling can take from a few days to a few weeks, and it doesn’t promise to list every page. Adding the site to Google Search Console and sending the sitemap helps Google find it.",
			},
		],
		sources: [{ label: "Google Search Central: ask Google to recrawl your website", url: "https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl" }],
	},
	{
		slug: "google-maps-for-your-business",
		teaser: "Set up a free profile, verify it, and help customers find you.",
		title: "How to get your business on Google Maps in Uganda",
		description: "How to put your business on Google Maps in Uganda for free: what to prepare, 6 steps to set up a profile, how Google verifies you, and how to rank higher.",
		date: "2026-12-24",
		updated: "2026-12-24",
		answer:
			"Create a free Google Business Profile at google.com/business. Add your business name, category, phone number, opening hours, and your address or the areas you serve. Then verify it with the method Google gives you, such as a phone code or a short video. Google’s check takes up to 5 working days, sometimes longer.",
		topic: "Website",
		work: ["galaxy-pet-store", "jope-forwarders"],
		related: ["ug-or-com-domain-name", "signs-your-website-is-outdated", "website-cost-in-uganda"],
		sections: [
			{
				heading: "What to prepare",
				list: [
					"A Google account that belongs to the business. If an employee opens the profile with a personal account, you could lose access when they leave.",
					"Your business name, written exactly as it is on your signboard and documents.",
					"A phone number you can answer during the setup.",
					"Your address, or the towns you serve.",
					"Opening hours, including public holidays.",
					"Real photos: the entrance, the inside, your products or your work.",
				],
			},
			{
				heading: "Set it up in 6 steps",
				ordered: true,
				list: [
					"Search for your business on Google Maps. If it is already there, open it and claim it.",
					"If it is missing, go to google.com/business and add it.",
					"Choose the category that describes your main work.",
					"Add your address if customers visit you, or your service areas if you go to them.",
					"Add your phone number, website and opening hours.",
					"Verify the profile, then add photos and a short description.",
				],
			},
			{
				heading: "How Google checks that the business is yours",
				paragraphs: ["Google chooses the method for you, and you can’t change it."],
				table: {
					head: ["Method", "What to know"],
					rows: [
						["Phone or SMS", "Answer the phone yourself. An automatic answering system won’t receive the code."],
						["Video", "Record it on your phone, inside the profile, without cuts, for at least 30 seconds. Show where the business is, that it operates, and that you manage it."],
						["Postcard", "Most codes arrive within 14 days. Leave the name, address and category unchanged while you wait, or the code stops working."],
						["Email", "The code goes to an address Google shows you. Check that you can open it first."],
					],
				},
				after: ["Never share the code, even with someone who says they work for Google.", "A new profile can take up to 30 days to show up consistently in search results."],
			},
			{
				heading: "If you have no office or shop",
				paragraphs: [
					"Many businesses work from home or travel to customers. Google asks you to hide the address if customers don’t visit it, and to show your service areas. You can add up to 20, such as Kampala, Wakiso and Entebbe.",
					"To hide it, open the profile and choose Edit profile, then Location. Turn off “Show business address to customers”.",
				],
			},
			{
				heading: "How to appear higher on the map",
				paragraphs: ["Google says 3 things decide local results, and that nobody can pay for a better position."],
				table: {
					head: ["What Google looks at", "What you can do"],
					rows: [
						["Relevance: how well you match the search", "Choose the right category. List your services and products."],
						["Distance: how far you are from the person", "Keep the address or service areas correct. The rest is out of your hands."],
						["Prominence: how well known you are", "Ask happy customers for reviews, reply to each one, and get listed on other websites."],
					],
				},
				after: ["Asking for reviews is allowed. Paying for them, or giving a discount in return, is against Google’s rules."],
			},
			{
				heading: "Match it with your website",
				paragraphs: ["Use the same name, phone number and opening hours on the profile, your website and social media. Link the profile to the website, so people can read about your work before they call."],
				link: { to: "/services/web-design", label: "See what a website includes" },
			},
		],
		faqs: [
			{
				q: "Is a Google Business Profile free?",
				a: "Yes. Google doesn’t charge for the profile, the verification or the reviews. Be careful with callers who ask for money to put you on Google Maps.",
			},
			{
				q: "Do I need a website to be on Google Maps?",
				a: "No. The profile works on its own. A website adds room for your services, prices, past work and an enquiry form.",
			},
			{
				q: "Someone else already controls my business on Google Maps. What can I do?",
				a: "Open the listing and ask for access. Google contacts the person who manages it. Keep your business documents ready, in case Google asks you to prove the business is yours.",
			},
		],
		sources: [
			{ label: "Google: add or claim your Business Profile", url: "https://support.google.com/business/answer/2911778" },
			{ label: "Google: verify your business", url: "https://support.google.com/business/answer/7107242" },
			{ label: "Google: verify with a video recording", url: "https://support.google.com/business/answer/14271705" },
			{ label: "Google: manage your business address", url: "https://support.google.com/business/answer/2853879" },
			{ label: "Google: improve your local ranking", url: "https://support.google.com/business/answer/7091" },
			{ label: "Google: rules on reviews", url: "https://support.google.com/business/answer/7400114" },
		],
	},
	{
		slug: "ug-or-com-domain-name",
		teaser: "How to choose, what clients picked, and what to check before you pay.",
		title: "Should your business use .ug, .co.ug or .com?",
		description: "How to choose between .ug, .co.ug and .com for a business in Uganda: what each one tells customers and Google, what 10 clients chose, and what to check first.",
		date: "2026-12-24",
		updated: "2026-12-24",
		answer:
			"Choose .co.ug or .ug if nearly all your customers are in Uganda, because the ending shows people and Google which country you serve. Choose .com if you also sell abroad. Both can appear on Google. If the budget allows, register both, use one as your main address and forward the other to it.",
		topic: "Website",
		work: ["uganda-equator", "galaxy-pet-store"],
		related: ["website-cost-in-uganda", "before-you-hire-a-web-designer", "google-maps-for-your-business"],
		sections: [
			{
				heading: "The endings side by side",
				table: {
					head: ["Ending", "Good for", "Keep in mind"],
					rows: [
						[".co.ug", "Companies that sell mainly in Uganda", "Made for commercial businesses, and easy for Ugandans to recognise"],
						[".ug", "Companies that want a short Ugandan address", "Say it clearly on the phone: some people will add “.co” or “.com”"],
						[".com", "Tour companies, exporters and anyone with customers abroad", "Many short names are already taken"],
						[".org or .or.ug", "Charities and community organisations", "A familiar choice for a non-profit"],
					],
				},
			},
			{
				heading: "What 10 client websites use",
				paragraphs: [
					"Of 10 Maverick client websites with a permanent address, 9 use .com and 1, a charity, uses .org. None of them uses .ug or .co.ug.",
					"3 of the 9 put the country in the name: jopeforwardersug.com, galaxypetstoreug.com and ugandaequator.com. That helps when the short .com name is taken.",
				],
			},
			{
				heading: "What the ending changes on Google",
				paragraphs: [
					"Google says a country ending such as .ug is a strong sign that a website is meant for that country. A .com carries no country sign of its own.",
					"With a .com, give Google other signs that you are in Uganda: a local phone number and address on the website, prices in shillings, and a Google Business Profile.",
					"Words inside the ending give no advantage. An address such as .shop or .safari does not rank better because of the word.",
				],
				link: { to: "/guides/google-maps-for-your-business", label: "How to get your business on Google Maps" },
			},
			{
				heading: "How to choose the name in front",
				list: [
					"Use your business name, or the closest short version.",
					"Say it on the phone. If the other person can’t spell it, choose a simpler one.",
					"Leave out hyphens and numbers.",
					"Check that the same name is free on Facebook, Instagram and TikTok.",
					"Check the spelling twice before you pay. A typing mistake stays in the address.",
				],
			},
			{
				heading: "What to check before you pay",
				ordered: true,
				list: [
					"The domain name is registered in your company’s name, with your email address.",
					"You have the login, and more than 1 person in the business knows where it is.",
					"You know the price for the second year, as well as the first.",
					"Automatic renewal is on. If a name expires, someone else can buy it.",
				],
			},
		],
		faqs: [
			{
				q: "How much does a .ug or .co.ug domain cost?",
				a: "Each seller sets its own price, and prices change. The .UG Registry publishes its own list, so compare that with the quote you were given. Always ask for the renewal price.",
			},
			{
				q: "Can I change my domain name later?",
				a: "Yes, but it takes work. Signs, business cards, emails and links all have to change. Keep paying for the old address and forward it to the new one, so nobody gets lost.",
			},
			{
				q: "Can one website use two domain names?",
				a: "Yes. Choose one as the main address and forward the other. Customers who type either one reach the same website.",
			},
		],
		sources: [
			{ label: "Google Search Central: websites for more than one country", url: "https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites" },
			{ label: "Google Search Central: how Google treats new domain endings", url: "https://developers.google.com/search/blog/2015/07/googles-handling-of-new-top-level" },
			{ label: ".UG Registry", url: "https://www.registry.co.ug/" },
		],
	},
	{
		slug: "tour-company-website-checklist",
		teaser: "What 4 live travel websites include, and what each trip page needs.",
		title: "What does a tour company website need?",
		description: "A checklist for tour operators and safari companies, based on 4 live travel websites: trip pages, prices, request forms, and how to show you are licensed.",
		date: "2026-12-24",
		updated: "2026-12-24",
		answer:
			"A tour company website needs a page for each trip with the length, a starting price and what is included. It also needs your own photos, a request form that asks for travel dates, a WhatsApp or phone number, answers to common questions, and proof that the company is licensed.",
		topic: "Website",
		work: ["djamana-tours", "love-nature"],
		related: ["website-cost-in-uganda", "how-long-does-a-website-take", "google-maps-for-your-business"],
		sections: [
			{
				heading: "What 4 live travel websites include",
				paragraphs: ["Maverick built all 4. Open them to see how each part looks on a real site."],
				table: {
					head: ["Part of the website", "Who has it"],
					rows: [
						["A page for each safari or trip", "Love Nature Safari, Kalwizi Travel Agency"],
						["Trip length and starting price", "Djamana Tours & Travels"],
						["A request form with travel dates", "Kalwizi Travel Agency"],
						["A form to plan a custom trip", "Djamana Tours & Travels, Love Nature Safari"],
						["A page for each destination", "Djamana Tours & Travels, for 6 West African countries"],
						["Live time, daylight and weather", "Uganda Equator"],
						["Answers to common questions", "Love Nature Safari, Kalwizi Travel Agency"],
					],
				},
				link: { to: "/portfolio#travel", label: "See the 4 travel websites" },
			},
			{
				heading: "What to put on each trip page",
				list: [
					"The route, day by day.",
					"The length, and the best months to go.",
					"A starting price per person, and what changes it.",
					"What is included, and what is not: park fees, permits, meals, flights.",
					"Your own photos of that trip.",
					"A button that opens the request form with the trip already chosen.",
				],
			},
			{
				heading: "What to ask in the request form",
				paragraphs: ["Ask only for what you need to send a first answer."],
				list: ["Which trip, or an idea of one", "Travel dates, and whether they can move", "Number of adults and children", "Name, email and WhatsApp number with the country code", "Anything special, such as a honeymoon or a mobility need"],
			},
			{
				heading: "How to show travellers that you are real",
				list: [
					"Your Uganda Tourism Board licence number. The board publishes a list of licensed tour companies, so travellers can check it.",
					"The names and photos of the people they will meet.",
					"Your office address, or the town you work from.",
					"Links to your reviews on Google, TripAdvisor or SafariBookings.",
					"Photos from your own trips. Travellers recognise stock photos.",
				],
			},
			{
				heading: "Keep it quick on a slow connection",
				paragraphs: ["Travel websites carry many large photos, and people open them on phones, often on slow Wi-Fi. Ask your designer to make the photos smaller before they go on the page, and to load the ones further down only when they are needed."],
				check: "Test one trip page at pagespeed.web.dev and choose the mobile result.",
				link: { to: "/services/travel-websites", label: "See what a tour website includes" },
			},
		],
		faqs: [
			{
				q: "Do tour companies in Uganda need a licence?",
				a: "Yes. The Uganda Tourism Board registers and licenses tour companies, tour guides and travel agencies. Check the current requirements and any fees with the board before you apply.",
			},
			{
				q: "Should a tour company show prices on its website?",
				a: "A starting price helps travellers decide if a trip fits their budget before they write to you. Say what changes it, such as the season, the group size or the hotel.",
			},
			{
				q: "Do I need a website if I’m on SafariBookings or TripAdvisor?",
				a: "A listing shows you beside other companies. Your own website shows only your trips, with all the details and a direct way to contact you. Use both, and link the listing to your website.",
			},
		],
		sources: [
			{ label: "Uganda Tourism Board: registration and licensing", url: "https://utb.go.ug/registration-and-licensing-of-tourism-facilities-and-services-in-uganda/" },
			{ label: "Uganda Tourism Board: licensed tour companies", url: "https://utb.go.ug/licensed-tour-companies/" },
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
		related: ["website-cost-in-uganda", "google-maps-for-your-business", "how-long-does-a-website-take"],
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
		related: ["how-long-does-a-website-take", "ug-or-com-domain-name", "website-cost-in-uganda"],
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
		related: ["website-cost-in-uganda", "how-long-does-a-website-take", "signs-your-website-is-outdated"],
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
				link: { to: "/services/online-shops", label: "See what an online shop includes" },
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
