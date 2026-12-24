import FaqList from "../FaqList";
import GuideList from "../GuideList";
import { guides } from "../../content/guides";
import { FAQ } from "../../utils/faq";

export default function Questions() {
	return (
		<section className="sec in grey" id="guides" aria-label="Common questions and guides">
			<div className="qa">
				<div id="faq">
					<h2>Common questions</h2>
					<FaqList items={FAQ} />
				</div>
				<div>
					<h2>Guides</h2>
					<GuideList guides={guides} />
				</div>
			</div>
		</section>
	);
}
