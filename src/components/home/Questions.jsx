import { Link } from "react-router-dom";
import { guides } from "../../content/guides";
import { FAQ } from "../../utils/faq";

export default function Questions() {
	return (
		<section className="sec in grey" id="guides" aria-label="Common questions and guides">
			<div className="qa">
				<div id="faq">
					<h2>Common questions</h2>
					{FAQ.map((item, i) => (
						<details key={item.q} open={i === 0}>
							<summary>{item.q}</summary>
							<p>{item.a}</p>
						</details>
					))}
				</div>
				<div>
					<h2>Guides</h2>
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
				</div>
			</div>
		</section>
	);
}
