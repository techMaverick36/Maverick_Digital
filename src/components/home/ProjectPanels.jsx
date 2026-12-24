import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { panelProjects, placeLine, projects, shortTitle } from "../../utils/constants";

const FACTS = [
	{ value: `${projects.length} websites`, label: "Built for clients in Uganda and abroad, including Botswana and Burkina Faso" },
	{ value: "2 weeks", label: "Quickest project so far. Larger ones took up to 3 months." },
	{ value: "1 business day", label: "Reply time, from Martin" },
	{ value: "Free", label: "First 30-minute call, with no obligation" },
];

/* Five client projects, one open at a time, then four facts. */
export default function ProjectPanels() {
	const [on, setOn] = useState(0);
	const [live, setLive] = useState(false); /* true after the first click: panels never move on load */
	const list = useRef(null);

	useEffect(() => {
		if (live) list.current?.querySelector('[data-on="true"] a')?.focus({ preventScroll: true });
	}, [on, live]);

	return (
		<section className="reel dark" aria-labelledby="recent-title">
			<h2 id="recent-title" className="sr-only">
				Recent client websites
			</h2>
			<div className="floor" />
			<div className="in">
				<div ref={list} className={live ? "panels live" : "panels"}>
					{panelProjects.map((p, i) => (
						<article key={p.id} className="panel" data-on={i === on}>
							<img
								src={p.image}
								srcSet={`${p.thumb} 900w, ${p.image} 1600w`}
								sizes="(max-width: 640px) 300px, 880px"
								alt=""
								width="1600"
								height="857"
								loading={i ? "lazy" : undefined}
								style={p.slug === "jope-forwarders" ? { objectPosition: "62% 0" } : undefined}
							/>
							<button
								type="button"
								className="tab"
								aria-expanded={i === on}
								aria-controls={`panel-${p.slug}`}
								tabIndex={i === on ? -1 : 0}
								onClick={() => {
									setLive(true);
									setOn(i);
								}}
							>
								<span>{shortTitle(p)}</span>
							</button>
							<div id={`panel-${p.slug}`} className="cap" inert={i !== on}>
								<h3>{shortTitle(p)}</h3>
								<p className="place">{placeLine(p)}</p>
								<p>{p.summary}</p>
								<div className="links">
									<Link className="text-link" to={`/work/${p.slug}`}>
										Read case study
									</Link>
									<a className="text-link" href={p.link} target="_blank" rel="noopener noreferrer">
										Visit site
									</a>
								</div>
							</div>
						</article>
					))}
				</div>
				<dl className="stats">
					{FACTS.map((f) => (
						<div key={f.value}>
							<dt>{f.label}</dt>
							<dd>{f.value}</dd>
						</div>
					))}
				</dl>
			</div>
		</section>
	);
}
