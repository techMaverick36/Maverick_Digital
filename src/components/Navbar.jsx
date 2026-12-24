import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import HashLink from "./HashLink";
import { BUSINESS, telHref } from "../utils/business";

const links = [
	{ label: "Services", hash: "services" },
	{ label: "Work", hash: "work" },
	{ label: "Pricing", hash: "pricing" },
	{ label: "About", hash: "about" },
];

export default function Navbar() {
	const [open, setOpen] = useState(false);
	const button = useRef(null);
	const { pathname } = useLocation();
	const close = () => setOpen(false);

	useEffect(() => {
		if (!open) return;
		const onKey = (e) => {
			if (e.key !== "Escape") return;
			setOpen(false);
			button.current?.focus();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open]);

	return (
		<>
			<a href="#main" className="skip-link">
				Skip to content
			</a>
			<header className="site-head">
				<Link to="/" className="brand" aria-label={`${BUSINESS.name}, home`} onClick={() => pathname === "/" && window.scrollTo({ top: 0 })}>
					<img src="/brand-mark-96.png" alt="" width="38" height="38" />
					{BUSINESS.name}
				</Link>
				<button ref={button} type="button" className="menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((o) => !o)}>
					{open ? "Close" : "Menu"}
				</button>
				<nav id="site-nav" className="site-nav" aria-label="Main" data-open={open}>
					{links.map((l) => (
						<HashLink key={l.hash} to={l.hash} onClick={close}>
							{l.label}
						</HashLink>
					))}
					<Link to="/guides" onClick={close} aria-current={pathname === "/guides" ? "page" : undefined}>
						Guides
					</Link>
					<a className="tel num" href={telHref()}>
						{BUSINESS.phones[0].display}
					</a>
				</nav>
				<HashLink to="book" className="bookbar">
					Book a free call
				</HashLink>
			</header>
		</>
	);
}
