import { Link } from "react-router-dom";
import { BUSINESS, formatUGX } from "../../utils/business";
import { requestBooking } from "../../utils/bookingEvents";

/* Only the starting price is confirmed. The other two are priced after the free call. */
const PACKAGES = [
	{
		name: "Business website",
		who: "For companies that need a credible, professional website.",
		fee: `${formatUGX(BUSINESS.startingPrice)}+`,
		gets: "Custom design in your brand, mobile-friendly pages, call and WhatsApp buttons, enquiry form, set up so Google can list it.",
		cta: "Get a website quote",
		topic: "Website",
		lead: true,
	},
	{
		name: "Brand and website",
		who: "For new businesses, or a business ready for a new look.",
		gets: "Logo and brand identity, brand guidelines, and everything in the business website.",
		cta: "Get a branding quote",
		topic: "Branding",
	},
	{
		name: "Systems and support",
		who: "For online shops, customer portals and ongoing care.",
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
					<p>You get a written quote after a free call. Plan for yearly costs too: your domain name, hosting and, if you want it, maintenance.</p>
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
						Read what a website costs in Uganda
					</Link>
					, including the yearly costs.
				</p>
			</div>
		</section>
	);
}
