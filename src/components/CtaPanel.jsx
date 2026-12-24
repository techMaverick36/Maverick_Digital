import { Link } from "react-router-dom";
import { BUSINESS, telHref } from "../utils/business";
import { bookHref } from "../utils/bookingEvents";

/* Closing call to action for inner pages: book (with a topic preselected) or call. */
const CtaPanel = ({
	id = "next-title",
	title = "Want your business to be",
	highlight = "next?",
	lede = "Book a free 30-minute call. No obligation.",
	cta = "Book a free call",
	topic,
}) => (
	<section aria-labelledby={id} className="on-navy px-5 py-14 text-white md:px-10 md:py-20" style={{ background: "var(--navy)" }}>
		<div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
			<div>
				<h2 id={id} className="h-section text-4xl md:text-5xl">
					{title} {highlight}
				</h2>
				<p className="lede mt-3">{lede}</p>
			</div>
			<div className="flex shrink-0 flex-col gap-3 sm:flex-row">
				<Link to={bookHref(topic)} className="btn btn-primary">
					{cta}
				</Link>
				<a href={telHref()} className="btn btn-outline num">
					Call {BUSINESS.phones[0].display}
				</a>
			</div>
		</div>
	</section>
);

export default CtaPanel;
