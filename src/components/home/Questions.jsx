import { Link } from "react-router-dom";
import FaqList from "../FaqList";
import GuideList from "../GuideList";
import { guides } from "../../content/guides";
import { FAQ } from "../../utils/faq";

export default function Questions() {
	return (
		<section className="sec in grey" id="guides" aria-label="Common questions and guides">
			<div className="qa">
				<div id="faq">
					<h2>Questions before you book</h2>
					<FaqList items={FAQ} />
				</div>
				<div>
					<h2>Guides worth reading first</h2>
					<GuideList guides={guides.slice(0, 5)} />
					<Link className="text-link" to="/guides">
						See all {guides.length} guides
					</Link>
				</div>
			</div>
		</section>
	);
}
