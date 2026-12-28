import { Link } from "react-router-dom";
import CtaPanel from "../components/CtaPanel";
import Page from "../components/Page";
import { formatGuideDate, guides, readMinutes } from "../content/guides";
import { guidesMeta } from "../seo/pages";

export default function Guides() {
	return (
		<Page meta={guidesMeta}>
			<section className="head in">
				<h1>
					Read these before <span>you pay for</span> a website
				</h1>
				<div className="head-side">
					<p className="intro">{guides.length} short guides on prices, build times, domain names, Google Maps and Mobile Money. Each one opens with the answer, so you can stop after a paragraph.</p>
				</div>
			</section>

			<section className="in guide-rows" aria-label="Guides">
				<ul>
					{guides.map((g) => (
						<li key={g.slug}>
							<div>
								<h2>
									<Link to={`/guides/${g.slug}`}>{g.title}</Link>
								</h2>
								<p className="when">
									{readMinutes(g)} min read, updated {formatGuideDate(g.updated ?? g.date)}
								</p>
							</div>
							<div>
								<p>{g.answer}</p>
								<Link className="text-link" to={`/guides/${g.slug}`} aria-label={`Read the full guide: ${g.title}`}>
									Read the full guide
								</Link>
							</div>
						</li>
					))}
				</ul>
			</section>

			<CtaPanel title="Ask us your question" text="Book a free 30-minute call, or send it on WhatsApp." message="Hello, I have a question about my website." />
		</Page>
	);
}
