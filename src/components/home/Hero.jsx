import { BUSINESS, formatUGX, whatsappHref } from "../../utils/business";

const FIRST = BUSINESS.founder.split(" ")[0];

/* The blue M is the shape in the logo, drawn in two parts: the V sits behind Martin, the legs in front. */
export default function Hero() {
	return (
		<section className="hero" aria-labelledby="hero-title">
			<div className="say">
				<h1 id="hero-title">
					<b>Website design</b> <span>for businesses</span> in Uganda
				</h1>
				<p>
					Company websites and online shops, designed and built in {BUSINESS.city} by {BUSINESS.founder}. From{" "}
					{formatUGX(BUSINESS.startingPrice).replace(" ", "\u00a0")}, with a written quote before work starts.
				</p>
				<div className="go">
					<a className="btn" href="#book">
						Book a free call
					</a>
					<a className="btn btn-white" href={whatsappHref(`Hello ${FIRST}, I would like to talk about a project.`)} target="_blank" rel="noopener noreferrer">
						WhatsApp {FIRST}
					</a>
				</div>
			</div>
			<div className="stand">
				<svg viewBox="0 0 760 690" aria-hidden="true">
					<path d="M0 20 380 318 760 20V200L380 498 0 200Z" />
				</svg>
				<img src="/martin-cutout.webp" width="880" height="1100" fetchPriority="high" alt={`${BUSINESS.founder}, founder of ${BUSINESS.name}`} />
				<svg viewBox="0 0 760 690" aria-hidden="true">
					<path d="M0 20 150 138V690H0ZM760 20 610 138V690H760Z" />
				</svg>
				<p className="name-tag">
					<b>{BUSINESS.founder}</b> Founder
				</p>
			</div>
		</section>
	);
}
