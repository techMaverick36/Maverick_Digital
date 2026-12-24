import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Seo from "../components/Seo";
import Hero from "../components/home/Hero";
import ProjectPanels from "../components/home/ProjectPanels";
import Services from "../components/home/Services";
import Work from "../components/home/Work";
import Process from "../components/home/Process";
import Pricing from "../components/home/Pricing";
import About from "../components/home/About";
import Questions from "../components/home/Questions";
import Booking from "../components/Booking";
import { homeMeta } from "../seo/pages";

export default function Home() {
	return (
		<>
			<Seo {...homeMeta} />
			<Navbar />
			<main id="main" className="site home">
				<Hero />
				<ProjectPanels />
				<Services />
				<Work />
				<Process />
				<Pricing />
				<About />
				<Questions />
				<Booking />
			</main>
			<Footer />
		</>
	);
}
