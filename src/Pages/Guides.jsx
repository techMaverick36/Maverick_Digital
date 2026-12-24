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
					Website guides <span>for business owners</span> in Uganda
				</h1>
				<div className="head-side">
					<p className="intro">What a website costs, when to replace yours, what to prepare, and how to take Mobile Money. Each guide starts with the short answer.</p>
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

			<CtaPanel title="Ask Martin your question" text="Book a free 30-minute call, or send it on WhatsApp." message="Hello Martin, I have a question about my website." />
		</Page>
	);
}
