import { BUSINESS } from "../../utils/business";
import { testimonials } from "../../utils/constants";

const FIRST = BUSINESS.founder.split(" ")[0];
const quotes = testimonials.filter((t) => t.home && t.approved !== false).sort((a, b) => a.home - b.home);

export default function About() {
	return (
		<section className="sec in" id="about" aria-labelledby="about-title">
			<div className="about">
				<div className="photo">
					<img src="/martin-suit.webp" width="720" height="950" alt={`${BUSINESS.founder} in a dark suit`} loading="lazy" />
				</div>
				<div>
					<h2 id="about-title">You deal with {FIRST} directly</h2>
					<p>
						{BUSINESS.founder} founded {BUSINESS.name} to help Ugandan businesses show up online with the same quality they bring to their work.
					</p>
					{/* True for solo projects and for larger builds with partner developers (see PRODUCT.md, Positioning). */}
					<p>
						The person who answers your first call also leads your project to launch, and looks after it once it is live. Nothing gets lost between a
						salesperson and a developer.
					</p>
				</div>
			</div>
			<div className="quotes">
				{quotes.map((q) => (
					<figure key={q.name}>
						<blockquote>“{q.content}”</blockquote>
						<figcaption>
							<b>{q.name}</b>
							{q.source === "google" ? (
								<a className="sub underline" href={BUSINESS.googleProfileUrl} target="_blank" rel="noopener noreferrer">
									{q.rating}-star review on Google
								</a>
							) : (
								<span className="sub">{q.role}</span>
							)}
						</figcaption>
					</figure>
				))}
			</div>
		</section>
	);
}
