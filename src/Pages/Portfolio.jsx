import { Link } from "react-router-dom";
import CtaPanel from "../components/CtaPanel";
import Page from "../components/Page";
import ProjectTile from "../components/ProjectTile";
import { projectBySlug, workGroups } from "../content/work";
import { projects } from "../utils/constants";
import { portfolioMeta } from "../seo/pages";

export default function Portfolio() {
	return (
		<Page meta={portfolioMeta}>
			<section className="head in grey">
				<h1>
					{projects.length} websites <span>for businesses</span> in Uganda and beyond
				</h1>
				<div className="head-side">
					<p className="intro">
						Every website here was designed and built by Maverick Digital Hub, and every one is live. Clients are in Uganda, Botswana and Burkina Faso.
					</p>
					<ul className="jump" aria-label="Jump to a type of business">
						{workGroups.map((g) => (
							<li key={g.id}>
								<a className="text-link" href={`#${g.id}`}>
									{g.name}
								</a>
							</li>
						))}
					</ul>
				</div>
			</section>

			{workGroups.map((g, i) => (
				<section key={g.id} id={g.id} className={`sec in group${i % 2 ? " grey" : ""}`} aria-labelledby={`${g.id}-title`}>
					<div className="group-title">
						<h2 id={`${g.id}-title`}>{g.name}</h2>
						<p className="sub">{g.text}</p>
						<Link className="text-link mt-3 inline-block" to={g.service.to}>
							{g.service.label}
						</Link>
					</div>
					<ul className="projects large">
						{g.slugs.map(projectBySlug).map((p) => (
							<ProjectTile key={p.id} project={p} note={p.stats?.duration && `Finished in ${p.stats.duration}`} />
						))}
					</ul>
				</section>
			))}

			<CtaPanel title="Tell Martin what your business does" topic="Website" />
		</Page>
	);
}
