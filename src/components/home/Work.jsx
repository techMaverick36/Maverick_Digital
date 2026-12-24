import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { homeProjects, placeLine, shortTitle } from "../../utils/constants";

/* Every client website. Phones start with four; the button shows the rest. */
export default function Work() {
	const [all, setAll] = useState(false);
	const list = useRef(null);
	const showAll = () => {
		setAll(true);
		requestAnimationFrame(() => list.current?.querySelector("a")?.focus());
	};

	return (
		<section className="sec in grey" id="work" aria-labelledby="work-title">
			<div className="two">
				<h2 id="work-title">{homeProjects.length} client websites</h2>
				<p className="sub">Find a business like yours and see what was built for it.</p>
			</div>
			<ul className="projects" ref={list} data-all={all}>
				{homeProjects.map((p) => (
					<li key={p.id}>
						<Link to={`/work/${p.slug}`}>
							<div className="pic">
								<img src={p.thumb} alt={`${shortTitle(p)} website homepage`} width="900" height="482" loading="lazy" />
							</div>
							<h3>{shortTitle(p)}</h3>
							<p className="sub">{placeLine(p)}</p>
							<p className="built">{p.summary}</p>
						</Link>
					</li>
				))}
			</ul>
			{!all && (
				<button type="button" className="btn btn-white more" onClick={showAll}>
					Show all {homeProjects.length} websites
				</button>
			)}
		</section>
	);
}
