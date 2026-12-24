import { Link } from "react-router-dom";
import Page from "../components/Page";

export default function NotFound() {
	return (
		<Page meta={{ title: "Page not found", description: "This page does not exist.", path: "/404", noindex: true }}>
			<section className="head in grey lost">
				<h1>This page does not exist</h1>
				<p className="intro">The link may be old, or the page may have moved. Try one of these:</p>
				<ul className="big-links">
					<li>
						<Link to="/portfolio">Client websites</Link>
					</li>
					<li>
						<Link to="/services/web-design">Website design and prices</Link>
					</li>
					<li>
						<Link to="/guides">Guides for business owners</Link>
					</li>
					<li>
						<Link to="/#book">Book a free call</Link>
					</li>
				</ul>
			</section>
		</Page>
	);
}
