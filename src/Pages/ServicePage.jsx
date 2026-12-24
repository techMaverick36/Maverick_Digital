import { Link, useParams } from "react-router-dom";
import CtaPanel from "../components/CtaPanel";
import FaqList from "../components/FaqList";
import GuideList from "../components/GuideList";
import Page, { Crumbs } from "../components/Page";
import ProjectTile from "../components/ProjectTile";
import ServiceVisual from "../components/ServiceVisual";
import NotFound from "./NotFound";
import { findService, servicePages } from "../content/services";
import { guides } from "../content/guides";
import { homeProjects } from "../utils/constants";
import { serviceMeta } from "../seo/pages";
import { BUSINESS } from "../utils/business";
import { bookHref } from "../utils/bookingEvents";

const FIRST = BUSINESS.founder.split(" ")[0];

/* How every service starts: it answers "what am I committing to?" */
const START_STEPS = [
	{ title: "Free call", text: `A 30-minute call or meeting with ${FIRST} about your business and what you need.` },
	{ title: "Written quote", text: "The scope, timeline and fee, in writing." },
	{ title: "Your approval", text: "Work starts after you agree the quote." },
];

export default function ServicePage() {
	const { slug } = useParams();
	const s = findService(slug);
	if (!s) return <NotFound />;

	/* Projects already shown under "extras" are not repeated */
	const shown = new Set(s.extras?.map((x) => x.slug));
	const work = s.workTag ? homeProjects.filter((p) => p.tags.includes(s.workTag) && !shown.has(p.slug)).slice(0, 4) : [];
	const reading = s.guides.map((g) => guides.find((x) => x.slug === g)).filter(Boolean);

	return (
		<Page meta={serviceMeta(s)} className={`service service-${slug}`}>
			<section className="head in grey">
				<div className="service-say">
					<Crumbs to="/#services" parent="Services" current={s.name} />
					<h1>
						{s.title} <span>{s.place}</span>
					</h1>
					<p className="intro">{s.lede}</p>
					<p className="price-line">{s.priceLine}</p>
					<Link to={bookHref(s.topic)} className="btn">
						Book a free call
					</Link>
				</div>
				<ServiceVisual slug={slug} />
			</section>

			{s.facts && (
				<dl className="stats in dark">
					{s.facts.map((f) => (
						<div key={f.value}>
							<dt>{f.label}</dt>
							<dd>{f.value}</dd>
						</div>
					))}
				</dl>
			)}

			<section className="sec in" aria-label={s.includesTitle}>
				{s.explainer && (
					<div className="row">
						<h2>{s.explainer.q}</h2>
						<p className="big-text">{s.explainer.a}</p>
					</div>
				)}
				<div className="row">
					<h2>{s.includesTitle}</h2>
					<ul className="includes">
						{s.includes.map((item) => (
							<li key={item.title}>
								<h3>{item.title}</h3>
								<p className="sub">{item.text}</p>
							</li>
						))}
					</ul>
				</div>
			</section>

			{s.extras && (
				<section className="sec in grey" aria-labelledby="extras-title">
					<div className="two">
						<h2 id="extras-title">Shops, bookings and catalogues</h2>
						<p className="sub">These add to the price of a standard website. The quote lists each one.</p>
					</div>
					<ul className="projects three">
						{s.extras.map((x) => (
							<li key={x.title}>
								<Link to={`/work/${x.slug}`}>
									<div className="pic">
										<img src={x.image} alt="" width="900" height="482" loading="lazy" />
									</div>
									<h3>{x.title}</h3>
									<p>{x.text}</p>
								</Link>
							</li>
						))}
					</ul>
				</section>
			)}

			<section className="sec in dark" aria-labelledby="start-title">
				<div className="row">
					<h2 id="start-title">How it starts</h2>
					<ol className="steps three">
						{START_STEPS.map((step, i) => (
							<li key={step.title}>
								<span aria-hidden="true">{i + 1}</span>
								<h3>{step.title}</h3>
								<p className="sub">{step.text}</p>
							</li>
						))}
					</ol>
				</div>
			</section>

			{work.length > 0 && (
				<section className="sec in" aria-labelledby="work-title">
					<div className="two">
						<h2 id="work-title">{slug === "web-design" ? "More client websites" : "Live sites with UI/UX work"}</h2>
						<p>
							<Link className="text-link" to="/portfolio">
								See all client websites
							</Link>
						</p>
					</div>
					<ul className="projects">
						{work.map((p) => (
							<ProjectTile key={p.id} project={p} />
						))}
					</ul>
				</section>
			)}

			<section className="sec in grey" aria-label="Questions and guides">
				<div className="qa">
					<div>
						<h2>Common questions</h2>
						<FaqList items={s.faqs} />
					</div>
					<div>
						<h2>Guides</h2>
						<GuideList guides={reading} />
					</div>
				</div>
			</section>

			<section className="in other" aria-labelledby="other-title">
				<h2 id="other-title">Other services</h2>
				<ul className="big-links">
					{servicePages
						.filter((o) => o.slug !== slug)
						.map((o) => (
							<li key={o.slug}>
								<Link to={`/services/${o.slug}`}>{o.footerName}</Link>
							</li>
						))}
				</ul>
			</section>

			<CtaPanel title="Tell Martin what you need" topic={s.topic} message={`Hello Martin, I would like to ask about ${s.name === "Web design" ? "a website" : s.name.replace(/^Branding/, "branding")}.`} />
		</Page>
	);
}
