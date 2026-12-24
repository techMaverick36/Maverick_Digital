import { Link, useParams } from "react-router-dom";
import CtaPanel from "../components/CtaPanel";
import Page, { Crumbs } from "../components/Page";
import ProjectTile from "../components/ProjectTile";
import NotFound from "./NotFound";
import { caseNotes, groupOf, projectBySlug } from "../content/work";
import { caseStudyMeta } from "../seo/pages";
import { BUSINESS, formatUGX } from "../utils/business";
import { shortTitle, testimonials } from "../utils/constants";

const host = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
/* Client sites still on a temporary address: the address itself is not shown */
const isTemporary = (url) => url.includes("sg-host.com");
const article = (kind) => (/^[aeiou]/i.test(kind) ? "An" : "A");

/* A 16:10 cut of a screenshot. `at` is [x, y, width] in pixels of the source image. */
function Crop({ src, sourceWidth, at: [x, y, w], alt }) {
	const h = (w * 10) / 16;
	return (
		<div className="crop">
			<img src={src} alt={alt} loading="lazy" style={{ width: `${(sourceWidth / w) * 100}%`, left: `${(-x / w) * 100}%`, top: `${(-y / h) * 100}%` }} />
		</div>
	);
}

/* One project: what was built, the facts, what the client needed, two close looks, and advice for a similar site. */
export default function CaseStudy() {
	const { slug } = useParams();
	const p = projectBySlug(slug);
	if (!p) return <NotFound />;

	const name = shortTitle(p);
	const { kind, closer } = caseNotes(slug);
	const group = groupOf(slug);
	const quote = testimonials.find((t) => t.approved !== false && t.role?.includes(p.title));
	const others = group.slugs.filter((s) => s !== slug).map(projectBySlug);

	const facts = [
		["Business", p.sector],
		["Country", p.location],
		["Finished in", p.stats?.duration],
		["Work done", p.tags.includes("UI/UX") ? "Design, UI/UX, development" : "Design and development"],
		["Built with", p.stats?.tech],
	].filter(([, value]) => value);

	return (
		<Page meta={caseStudyMeta(p)} className="case">
			<section className="head in grey">
				<Crumbs to="/portfolio" parent="Work" current={name} />
				<h1>
					{article(kind)} {kind} for {name}
				</h1>
				<div className="head-side">
					<p className="intro">{p.description}</p>
					<a href={p.link} target="_blank" rel="noopener noreferrer" className="btn">
						{isTemporary(p.link) ? "Visit the website" : `Visit ${host(p.link)}`}
						<span className="sr-only"> (opens in a new tab)</span>
					</a>
				</div>
			</section>

			<section className="shot in dark" aria-label="Homepage and project facts">
				<img src={p.image} alt={`${p.title} homepage, designed and built by ${BUSINESS.name}`} width="1600" height="857" fetchPriority="high" />
				<dl className="case-facts">
					{facts.map(([label, value]) => (
						<div key={label}>
							<dt>{label}</dt>
							<dd>{value}</dd>
						</div>
					))}
				</dl>
			</section>

			<section className="sec in" aria-label="The project">
				<div className="row">
					<h2>What {name} needed</h2>
					<p className="big-text">{p.brief}</p>
				</div>
				<div className="row">
					<h2>What was built</h2>
					<ul className="big-list">
						{p.built.map((item) => (
							<li key={item}>{item}</li>
						))}
					</ul>
				</div>
			</section>

			<section className="sec in grey" aria-labelledby="closer-title">
				<h2 id="closer-title">A closer look</h2>
				<div className="closer">
					{closer.map((c) => (
						<figure key={c.title}>
							<Crop src={c.src ?? p.image} sourceWidth={c.src ? 1200 : 1600} at={c.at} alt={`Close view of the ${name} website: ${c.title.toLowerCase()}`} />
							<figcaption>
								<h3>{c.title}</h3>
								<p>{c.text}</p>
							</figcaption>
						</figure>
					))}
				</div>
			</section>

			{p.results?.length > 0 && (
				<section className="sec in dark" aria-labelledby="results-title">
					<h2 id="results-title">Results</h2>
					<dl className="stats">
						{p.results.map((r) => (
							<div key={r.label}>
								<dt>
									{r.label}. Source: {r.source}
								</dt>
								<dd>{r.value}</dd>
							</div>
						))}
					</dl>
				</section>
			)}

			{quote && (
				<section className="pull in" aria-label="What the client says">
					<figure>
						<blockquote>“{quote.content}”</blockquote>
						<figcaption>
							<b>{quote.name}</b>, {quote.role}
						</figcaption>
					</figure>
				</section>
			)}

			<section className="sec in" aria-labelledby="plan-title">
				<h2 id="plan-title">Planning a similar website?</h2>
				<div className="plan">
					<div>
						<h3>What to have ready</h3>
						<p>{group.ready}</p>
						<Link className="text-link" to="/guides/before-you-hire-a-web-designer">
							Read the full checklist
						</Link>
					</div>
					<div>
						<h3>What it costs</h3>
						<p>
							Websites start from {formatUGX(BUSINESS.startingPrice)}. {group.changes} change the price.
						</p>
						<Link className="text-link" to="/guides/website-cost-in-uganda">
							See what changes the price
						</Link>
					</div>
					<div>
						<h3>How long it takes</h3>
						<p>
							{p.stats?.duration ? `This project took ${p.stats.duration}. ` : ""}Past projects have taken between 2 weeks and 3 months. The timeline is agreed before
							work starts.
						</p>
						<Link className="text-link" to="/services/web-design">
							See what a website includes
						</Link>
					</div>
				</div>
			</section>

			<section className="sec in grey" aria-labelledby="more-title">
				<div className="two">
					<h2 id="more-title">{group.more}</h2>
					<p>
						<Link className="text-link" to="/portfolio">
							See all client websites
						</Link>
					</p>
				</div>
				<ul className="projects three">
					{others.map((o) => (
						<ProjectTile key={o.id} project={o} />
					))}
				</ul>
			</section>

			<CtaPanel title="Want a website like this for your business?" topic="Website" message={`Hello Martin, I saw the ${name} website and would like something similar.`} />
		</Page>
	);
}
