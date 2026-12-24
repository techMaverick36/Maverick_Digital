import { useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import HashLink from "./HashLink";
import { servicePages } from "../content/services";
import { BUSINESS, mailHref, telHref, whatsappHref } from "../utils/business";

const HELLO = `Hello ${BUSINESS.founder.split(" ")[0]}, I would like to talk about a project.`;
const place = [BUSINESS.address?.street, BUSINESS.address?.area, BUSINESS.city, BUSINESS.country].filter(Boolean).join(", ");

/* The page starts with the year it was built, so it matches the saved HTML, then switches to today's year */
const never = () => () => {};
const thisYear = () => new Date().getFullYear();
const builtYear = () => __BUILD_YEAR__;

export default function Footer() {
	const year = useSyncExternalStore(never, thisYear, builtYear);
	return (
		<>
			<div className="contact-strip">
				<a className="num" href={telHref()}>
					{BUSINESS.phones[0].display}
				</a>
				<a href={mailHref()}>{BUSINESS.email}</a>
				<span>{BUSINESS.hours.map((h) => h.label).join(", ")}</span>
			</div>

			<footer className="site-foot dark">
				<div className="cols">
					<div>
						<Link to="/" className="inline-block" aria-label={`${BUSINESS.name}, home`}>
							<img src="/logo-stacked.svg" alt="" width="532" height="181" className="h-auto w-[176px]" />
						</Link>
						<p className="about-line">Website design, branding and IT support in {place}.</p>
					</div>
					<nav aria-label="Company">
						<h2>Company</h2>
						<ul>
							<li>
								<HashLink to="about">About</HashLink>
							</li>
							<li>
								<Link to="/portfolio">All projects</Link>
							</li>
							<li>
								<HashLink to="pricing">Pricing</HashLink>
							</li>
							<li>
								<Link to="/guides">Guides</Link>
							</li>
							<li>
								<HashLink to="faq">Common questions</HashLink>
							</li>
						</ul>
					</nav>
					<nav aria-label="Services">
						<h2>Services</h2>
						<ul>
							{servicePages.map((s) => (
								<li key={s.slug}>
									<Link to={`/services/${s.slug}`}>{s.footerName}</Link>
								</li>
							))}
						</ul>
					</nav>
					<div>
						<h2>Talk now</h2>
						<ul>
							<li>
								<HashLink to="book">Book a free call</HashLink>
							</li>
							<li>
								<a href={whatsappHref(HELLO)} target="_blank" rel="noopener noreferrer">
									WhatsApp
								</a>
							</li>
							{BUSINESS.phones.map((p) => (
								<li key={p.tel}>
									<a className="num" href={telHref(p.tel)}>
										Call {p.display}
									</a>
								</li>
							))}
							{BUSINESS.googleProfileUrl && (
								<li>
									<a href={BUSINESS.googleProfileUrl} target="_blank" rel="noopener noreferrer">
										Find us on Google
									</a>
								</li>
							)}
						</ul>
					</div>
				</div>
				<p className="legal">
					&copy; {year} {BUSINESS.name}
				</p>
			</footer>

			<nav className="dock" aria-label="Quick contact">
				<a href={telHref()}>Call</a>
				<a href={whatsappHref(HELLO)} target="_blank" rel="noopener noreferrer">
					WhatsApp
				</a>
				<HashLink to="book">Book free</HashLink>
			</nav>
		</>
	);
}
