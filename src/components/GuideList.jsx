import { Link } from "react-router-dom";

export default function GuideList({ guides }) {
	return (
		<ul className="guide-list">
			{guides.map((g) => (
				<li key={g.slug}>
					<h3>
						<Link to={`/guides/${g.slug}`}>{g.title}</Link>
					</h3>
					<p className="sub">{g.teaser}</p>
				</li>
			))}
		</ul>
	);
}
