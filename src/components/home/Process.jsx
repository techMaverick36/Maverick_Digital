import SketchSlider from "../SketchSlider";

const STEPS = [
	{ title: "Free call", text: "30 minutes on your business, goals and budget." },
	{ title: "Written quote", text: "Scope, timeline and fee. Work starts when you approve it." },
	{ title: "Design", text: "Your pages, shared for feedback." },
	{ title: "Build", text: "Tested on phones and computers." },
	{ title: "Launch", text: "Live, with the Google basics in place." },
	{ title: "Support", text: "Updates and improvements after launch." },
];

export default function Process() {
	return (
		<section className="sec in dark" id="process" aria-labelledby="process-title">
			<div className="make">
				<div>
					<h2 id="process-title">See your design before it’s built</h2>
					<p className="sub">
						Drag across the Kaleef Kreations homepage to compare a layout sketch with the finished site. Nothing gets built until you approve the design.
					</p>
				</div>
				<SketchSlider />
			</div>
			<ol className="steps">
				{STEPS.map((s, i) => (
					<li key={s.title}>
						<span aria-hidden="true">{i + 1}</span>
						<h3>{s.title}</h3>
						<p className="sub">{s.text}</p>
					</li>
				))}
			</ol>
		</section>
	);
}
