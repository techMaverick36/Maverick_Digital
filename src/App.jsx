import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Portfolio from "./Pages/Portfolio";
import CaseStudy from "./Pages/CaseStudy";
import Guides from "./Pages/Guides";
import Guide from "./Pages/Guide";
import ServicePage from "./Pages/ServicePage";
import NotFound from "./Pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";

/* Loaded only when /admin is opened, so visitors never download the dashboard or Supabase. */
const Admin = lazy(() => import("./Pages/Admin"));

/* Every route. The router itself is added by main.jsx (browser) and entry-server.jsx (build). */
const App = () => {
	return (
		<>
			<ScrollToTop />
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/portfolio" element={<Portfolio />} />
				<Route path="/work/:slug" element={<CaseStudy />} />
				<Route path="/guides" element={<Guides />} />
				<Route path="/guides/:slug" element={<Guide />} />
				<Route path="/services/:slug" element={<ServicePage />} />
				<Route
					path="/admin"
					element={
						<Suspense fallback={null}>
							<Admin />
						</Suspense>
					}
				/>
				<Route path="*" element={<NotFound />} />
			</Routes>
		</>
	);
};

export default App;
