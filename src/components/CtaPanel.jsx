import { Link } from "react-router-dom";
import FounderM from "./FounderM";
import { BUSINESS, whatsappHref } from "../utils/business";
import { bookHref } from "../utils/bookingEvents";

/* Last section of every inner page: book (with a topic preselected) or WhatsApp. The M stands on the blue contact strip. */
export default function CtaPanel({ title, text = "The first call is free and takes 30 minutes. You leave with a recommendation and an idea of the cost.", topic, message = "Hello, I would like to talk about a project." }) {
	return (
		<section className="cta dark in" aria-labelledby="cta-title">
			<div>
				<h2 id="cta-title">{title}</h2>
				<p className="sub">{text}</p>
				<div className="actions">
					<Link to={bookHref(topic)} className="btn">
						Book a free call
					</Link>
					<a href={whatsappHref(message)} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">
						WhatsApp us
					</a>
				</div>
			</div>
			<div className="mini-m">
				<FounderM src="/martin-cutout-440.webp" width="440" height="550" loading="lazy" alt={`${BUSINESS.founder}, founder`} />
			</div>
		</section>
	);
}
