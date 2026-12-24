import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Seo from "../components/Seo";

export default function NotFound() {
	return (
		<>
			<Seo title="Page not found" description="This page does not exist." path="/404" noindex />
			<Navbar />
			<main id="main">
				<div className="on-navy px-5 pb-24 pt-16 md:px-10 md:pb-32 md:pt-20" style={{ background: "var(--navy)" }}>
					<div className="mx-auto max-w-6xl">
						<p className="num text-lg font-semibold" style={{ color: "var(--azure)" }}>
							404
						</p>
						<h1 className="h-hero mt-4 max-w-3xl text-5xl text-white md:text-6xl">
							This page does not exist.
						</h1>
						<p className="lede mt-6">The link may be old, or the page may have moved.</p>
						<div className="mt-9 flex flex-wrap gap-3">
							<Link to="/" className="btn btn-primary">
								Back to home
							</Link>
							<Link to="/#book" className="btn btn-outline">
								Book a free call
							</Link>
						</div>
					</div>
				</div>
			</main>
			<Footer />
		</>
	);
}
