import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { BUSINESS } from "../../utils/business";
import { requestBooking } from "../../utils/bookingEvents";
import { onceVisible } from "../../utils/motion";

const SERVICES = [
	{
		slug: "web-design",
		title: "Website design and development",
		text: "The place people check before they call. It should look and sound like you.",
		gets: ["custom design in your brand", "works on every phone", "call and WhatsApp buttons", "set up so Google can list it"],
		more: "What a website includes",
	},
	{
		slug: "branding",
		title: "Branding and identity",
		text: "One logo and one set of colours, on your website, your documents and your sign.",
		gets: ["logo design", "colours", "brand guidelines"],
		more: "What branding includes",
		ask: { label: "Ask about branding", topic: "Branding" },
	},
	{
		slug: "ui-ux-design",
		title: "UI/UX design for apps",
		text: "Screens people can use the first time they open your app.",
		gets: ["the steps customers take", "simple screen sketches", "finished screens"],
		more: "What app design includes",
		ask: { label: "Ask about an app", topic: "UI/UX design" },
	},
	{
		slug: "it-support",
		title: "Business IT support",
		text: "Systems that fit the way your team works, and someone to call when you need help.",
		gets: ["a review of how you work now", "system setup", "day-to-day support"],
		more: "What IT support includes",
		ask: { label: "Ask about IT support", topic: "IT support" },
	},
];

export default function Services() {
	const bars = useRef(null);

	/* The columns slide up into the V, once */
	useEffect(() => {
		const stops = [...bars.current.children].map((bar, i) =>
			onceVisible(bar, 0.05, () =>
				bar.animate([{ transform: "translateY(90px)" }, { transform: "none" }], {
					duration: 700,
					delay: [0, 120, 120, 0][i],
					fill: "backwards",
					easing: "cubic-bezier(.2,.7,.2,1)",
				})
			)
		);
		return () => stops.forEach((stop) => stop());
	}, []);

	return (
		<section className="sec in" id="services" aria-labelledby="services-title">
			<div className="two">
				<h2 id="services-title">What people see, and what keeps it running</h2>
				<p className="sub">
					{BUSINESS.name} is a web design company in {BUSINESS.city}, {BUSINESS.country}. It also handles branding, app design and IT support, for
					businesses in any country.
				</p>
			</div>
			<ul className="bars" ref={bars}>
				{SERVICES.map((s) => (
					<li key={s.slug}>
						<h3>{s.title}</h3>
						<p>{s.text}</p>
						<ul>
							{s.gets.map((g, i) => (
								<li key={g}>{i === 0 ? g[0].toUpperCase() + g.slice(1) : g}</li>
							))}
						</ul>
						<div className="links">
							<Link className="text-link" to={`/services/${s.slug}`}>
								{s.more}
							</Link>
							{s.ask ? (
								<a className="text-link" href="#book" onClick={() => requestBooking(s.ask.topic)}>
									{s.ask.label}
								</a>
							) : (
								<a className="text-link" href="#pricing">
									See prices
								</a>
							)}
						</div>
					</li>
				))}
			</ul>
		</section>
	);
}
