import SketchSlider from "./SketchSlider";
import { projectBySlug } from "../content/work";
import { BUSINESS, telHref } from "../utils/business";
import { shortTitle } from "../utils/constants";

/* Client homepages cut into the V of the logo. `x` is the part of the picture to show. */
const SCREENS = [
	["galaxy-pet-store", "72%"],
	["jope-forwarders", "38%"],
	["love-nature", "72%"],
	["kaleef-kreations", "93%"],
].map(([slug, x]) => ({ p: projectBySlug(slug), x }));

/* The picture beside each service title. Real work only: client sites, Maverick's own brand, or Martin. */
export default function ServiceVisual({ slug }) {
	if (slug === "web-design")
		return (
			<div className="v-screens" role="img" aria-label={`Parts of 4 client websites: ${SCREENS.map(({ p }) => shortTitle(p)).join(", ")}`}>
				{SCREENS.map(({ p, x }) => (
					<div key={p.id}>
						<img src={p.image} srcSet={`${p.thumb} 900w, ${p.image} 1600w`} sizes="(max-width: 1000px) 440px, 860px" alt="" style={{ objectPosition: `${x} 0` }} />
					</div>
				))}
			</div>
		);

	if (slug === "branding")
		return (
			<figure className="brand-board">
				<div className="board-logo">
					<img src="/logo-inline.svg" alt={`${BUSINESS.name} logo`} width="1170" height="121" />
				</div>
				<div className="board-mark">
					<img src="/favicon.svg" alt="App icon with the Maverick M" width="512" height="512" />
				</div>
				<div className="board-blue">
					Blue
					<span>#1A8CF0</span>
				</div>
				<div className="board-black">
					Black
					<span>#07090C</span>
				</div>
				<figcaption className="board-note">Maverick’s own brand. The left leg of the M is a mouse pointer.</figcaption>
			</figure>
		);

	if (slug === "ui-ux-design")
		return (
			<figure className="ux-slider">
				<SketchSlider />
				<figcaption className="sub">Drag to compare the layout sketch with the finished Kaleef Kreations homepage.</figcaption>
			</figure>
		);

	return (
		<div className="help">
			<img src="/martin-suit.webp" alt={BUSINESS.founder} width="720" height="950" />
			<p>
				Something not working?
				<a className="num" href={telHref()}>
					{BUSINESS.phones[0].display}
				</a>
				{BUSINESS.hours.map((h) => h.label).join(", ")}
			</p>
		</div>
	);
}
