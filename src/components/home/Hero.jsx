import FounderM from "../FounderM";
import { BUSINESS, formatUGX, whatsappHref } from "../../utils/business";

const FIRST = BUSINESS.founder.split(" ")[0];

export default function Hero() {
	return (
		<section className="hero" aria-labelledby="hero-title">
			<div className="say">
				<h1 id="hero-title">
					<b>People look</b> <span>you up before</span> they call
				</h1>
				<p>
					<strong>Website design for businesses in {BUSINESS.country}.</strong> Company websites and online shops, built in {BUSINESS.city} by{" "}
					{BUSINESS.founder}. From{" "}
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
				<FounderM
					src="/martin-cutout.webp"
					srcSet="/martin-cutout-440.webp 440w, /martin-cutout.webp 880w"
					sizes="(max-width: 640px) 200px, 440px"
					width="880"
					height="1100"
					fetchPriority="high"
					alt={`${BUSINESS.founder}, founder of ${BUSINESS.name}`}
				>
					<p className="name-tag">
						<b>{BUSINESS.founder}</b> Founder
					</p>
				</FounderM>
			</div>
		</section>
	);
}
