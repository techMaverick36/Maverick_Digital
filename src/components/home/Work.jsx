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
				<h2 id="work-title">Find a business like yours</h2>
				<p className="sub">
					{homeProjects.length} client websites, all live. Open one on your phone and see how easily you find what you need.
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
