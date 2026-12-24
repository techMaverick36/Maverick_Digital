import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Seo from "./Seo";

/* Frame for every inner page: head tags, header, main and footer. */
export default function Page({ meta, className = "", children }) {
	return (
		<>
			<Seo {...meta} />
			<Navbar />
			<main id="main" className={`site page ${className}`.trim()}>
				{children}
			</main>
			<Footer />
		</>
	);
}

/* "Work / Galaxy Pet Store" above a page title */
export function Crumbs({ to, parent, current }) {
	return (
		<nav aria-label="Breadcrumb">
			<ol className="crumbs">
				<li>
					<Link to={to}>{parent}</Link>
				</li>
				<li aria-current="page">{current}</li>
			</ol>
		</nav>
	);
}
