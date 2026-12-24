import { Link, useParams } from "react-router-dom";
import CtaPanel from "../components/CtaPanel";
import FaqList from "../components/FaqList";
import GuideList from "../components/GuideList";
import Page, { Crumbs } from "../components/Page";
import ProjectTile from "../components/ProjectTile";
import NotFound from "./NotFound";
import { formatGuideDate, guides, readMinutes } from "../content/guides";
import { projectBySlug } from "../content/work";
import { guideMeta } from "../seo/pages";
import { BUSINESS } from "../utils/business";

const headingId = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const Paragraphs = ({ items = [] }) => items.map((t) => <p key={t}>{t}</p>);

/* On phones each row becomes a small block, with the column names repeated beside the values */
function Table({ caption, head, rows }) {
	return (
		<div className="data-table" tabIndex={0} role="region" aria-label={caption}>
			<table>
				<thead>
					<tr>
						{head.map((h, i) => (h ? <th key={h} scope="col">{h}</th> : <td key={i} />))}
					</tr>
				</thead>
				<tbody>
					{rows.map(([first, ...rest]) => (
						<tr key={first}>
							<th scope="row">{first}</th>
							{rest.map((cell, i) => (
								<td key={cell} data-label={head[i + 1]}>
									{cell}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

function Section({ s }) {
	const id = headingId(s.heading);
	const List = s.ordered ? "ol" : "ul";
	return (
		<section aria-labelledby={id}>
			<h2 id={id}>{s.heading}</h2>
			<Paragraphs items={s.paragraphs} />
			{s.list && (
				<List>
					{s.list.map((item) => (
						<li key={item}>{item}</li>
					))}
				</List>
			)}
			{s.table && <Table caption={s.heading} {...s.table} />}
			{s.check && (
				<p className="check">
					<b>Check it:</b> {s.check}
				</p>
			)}
			<Paragraphs items={s.after} />
			{s.link && (
				<p>
					<Link className="link" to={s.link.to}>
						{s.link.label}
					</Link>
				</p>
			)}
		</section>
	);
}

export default function Guide() {
	const { slug } = useParams();
	const g = guides.find((x) => x.slug === slug);
	if (!g) return <NotFound />;

	return (
		<Page meta={guideMeta(g)}>
			<article>
				<header className="head in">
					<Crumbs to="/guides" parent="Guides" current={g.title} />
					<h1>{g.title}</h1>
					<div className="byline">
						<img src="/Martin2.webp" alt="" width="52" height="52" />
						<p>
							By <b>{BUSINESS.founder}</b>, founder of {BUSINESS.name}
							<br />
							<span className="sub">
								Updated <time dateTime={g.updated ?? g.date}>{formatGuideDate(g.updated ?? g.date)}</time>, {readMinutes(g)} min read
							</span>
						</p>
					</div>
				</header>

				<div className="in answer-band">
					<div className="answer">
						<h2>The short answer</h2>
						<p>{g.answer}</p>
					</div>
				</div>

				<div className="in guide-body">
					<nav className="toc" aria-label="In this guide">
						<h2>In this guide</h2>
						<ul>
							{g.sections.map((s) => (
								<li key={s.heading}>
									<a href={`#${headingId(s.heading)}`}>{s.heading}</a>
								</li>
							))}
							{g.faqs && (
								<li>
									<a href="#questions">Common questions</a>
								</li>
							)}
						</ul>
					</nav>
					<div className="prose">
						{g.sections.map((s) => (
							<Section key={s.heading} s={s} />
						))}
						{g.faqs && (
							<section className="on-white" aria-labelledby="questions">
								<h2 id="questions">Common questions</h2>
								<FaqList items={g.faqs} />
							</section>
						)}
						{g.sources && (
							<section aria-labelledby="sources">
								<h2 id="sources">Sources</h2>
								<ul>
									{g.sources.map((s) => (
										<li key={s.url}>
											<a className="link" href={s.url} target="_blank" rel="noopener noreferrer">
												{s.label}
											</a>
										</li>
									))}
								</ul>
							</section>
						)}
					</div>
				</div>
			</article>

			<section className="sec in" aria-label="Related work and guides">
				<div className="qa">
					<div>
						<h2>See it in real work</h2>
						<ul className="projects two-up">
							{g.work.map(projectBySlug).map((p) => (
								<ProjectTile key={p.id} project={p} />
							))}
						</ul>
					</div>
					<div>
						<h2>Read next</h2>
						<GuideList guides={g.related.map((r) => guides.find((x) => x.slug === r))} />
					</div>
				</div>
			</section>

			<CtaPanel title={g.topic === "Website review" ? "Get a free website review" : "Talk it through with Martin"} topic={g.topic} message={`Hello Martin, I read your guide “${g.title}” and have a question.`} />
		</Page>
	);
}
