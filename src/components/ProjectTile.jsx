import { Link } from "react-router-dom";
import { placeLine, shortTitle } from "../utils/constants";

/* One client website: thumbnail, name, business and what was built. Goes inside <ul className="projects">. */
export default function ProjectTile({ project: p, note }) {
	return (
		<li>
			<Link to={`/work/${p.slug}`}>
				<div className="pic">
					<img src={p.thumb} alt={`${shortTitle(p)} website homepage`} width="900" height="482" loading="lazy" />
				</div>
				<h3>{shortTitle(p)}</h3>
				<p className="sub">{placeLine(p)}</p>
				<p className="built">{p.summary}</p>
				{note && <p className="sub">{note}</p>}
			</Link>
		</li>
	);
}
