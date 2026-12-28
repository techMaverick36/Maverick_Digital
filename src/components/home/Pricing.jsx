import { Link } from "react-router-dom";
import { BUSINESS, formatUGX } from "../../utils/business";
import { requestBooking } from "../../utils/bookingEvents";

/* Only the starting price is confirmed. The other two are priced after the free call. */
const PACKAGES = [
	{
		name: "Business website",
		who: "For a business people look up before they call.",
		fee: `${formatUGX(BUSINESS.startingPrice)}+`,
		gets: "Custom design in your brand, pages that work on every phone, call and WhatsApp buttons, an enquiry form, and the setup Google needs to list it.",
		cta: "Get a website quote",
		topic: "Website",
		lead: true,
	},
	{
		name: "Brand and website",
		who: "For a new business, or one that has outgrown its logo.",
		gets: "Logo and brand identity, brand guidelines, and everything in the business website.",
		cta: "Get a branding quote",
		topic: "Branding",
	},
	{
		name: "Systems and support",
		who: "For selling online, running a customer portal, or getting help when something breaks.",
		gets: "Online shops and web apps, business IT setup and support, website maintenance.",
		cta: "Get a systems quote",
		topic: "Online shop or system",
	},
];

export default function Pricing() {
	return (
		<section className="grey pricing" id="pricing" aria-labelledby="pricing-title">
			<div className="band in">
				<div className="two">
					<h2 id="pricing-title">
						Know the price <span>before you start</span>
					</h2>
					<p>Your quote comes in writing after a free call. Plan for yearly costs too: a domain name, hosting and, if you want it, maintenance.</p>
				</div>
			</div>
			<div className="in">
				<ul className="cards">
					{PACKAGES.map((p) => (
						<li key={p.name} className={p.lead ? "dark" : undefined}>
							<h3>{p.name}</h3>
							<p className="for sub">{p.who}</p>
							<p className="fee">
								{p.fee ? (
									<>
										<span className="sr-only">From </span>
										{p.fee}
									</>
								) : (
									"Price after a free call"
								)}
							</p>
							<p className="gets">{p.gets}</p>
							<a className="btn" href="#book" onClick={() => requestBooking(p.topic)}>
								{p.cta}
							</a>
						</li>
					))}
				</ul>
				<p className="price-note">
					Comparing quotes?{" "}
					<Link className="link" to="/guides/website-cost-in-uganda">
						Read what changes the price of a website
					</Link>
					, and what you pay every year.
				</p>
			</div>
		</section>
	);
}
