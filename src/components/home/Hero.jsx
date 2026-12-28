import FounderM from "../FounderM";
import { BUSINESS, whatsappHref } from "../../utils/business";

export default function Hero() {
	return (
		<section className="hero" aria-labelledby="hero-title">
			<div className="say">
				<h1 id="hero-title">
					<b>Stop losing </b> <span> enquiries to</span> a slow site
				</h1>
				<p>
					Your work is good. Your website should make that clear in the first minute. Maverick designs websites, brands and systems for businesses that
					care how they come across.
				</p>
				<div className="go">
					<a className="btn" href="#book">
						Book a free call
					</a>
					<a className="btn btn-white" href={whatsappHref("Hello, I would like to talk about a project.")} target="_blank" rel="noopener noreferrer">
						WhatsApp us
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
