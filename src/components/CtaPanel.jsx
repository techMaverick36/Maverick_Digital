import { Link } from "react-router-dom";
import FounderM from "./FounderM";
import { BUSINESS, whatsappHref } from "../utils/business";
import { bookHref } from "../utils/bookingEvents";

const FIRST = BUSINESS.founder.split(" ")[0];

/* Last section of every inner page: book (with a topic preselected) or WhatsApp. The M stands on the blue contact strip. */
export default function CtaPanel({ title, text = `30 minutes with ${FIRST}. You leave with a clear recommendation and an idea of the cost.`, topic, message = `Hello ${FIRST}, I would like to talk about a project.` }) {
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
						WhatsApp {FIRST}
					</a>
				</div>
			</div>
			<div className="mini-m">
				<FounderM src="/martin-cutout-440.webp" width="440" height="550" loading="lazy" alt={`${BUSINESS.founder}, founder`} />
			</div>
		</section>
	);
}
