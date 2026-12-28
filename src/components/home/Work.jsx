import { useRef, useState } from "react";
import ProjectTile from "../ProjectTile";
import { homeProjects } from "../../utils/constants";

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
				<h2 id="work-title">{homeProjects.length} businesses, shown properly</h2>
				<p className="sub">
					Safari companies, shops, a forwarder, a charity. Each site is built around what its customers come for. Find the one closest to yours.
				</p>
			</div>
			<ul className="projects" ref={list} data-all={all}>
				{homeProjects.map((p) => (
					<ProjectTile key={p.id} project={p} />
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
