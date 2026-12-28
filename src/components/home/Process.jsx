import SketchSlider from "../SketchSlider";

const STEPS = [
	{ title: "Free call", text: "30 minutes about your business and the work you do." },
	{ title: "Written quote", text: "What you get, when, and for how much. Work starts when you approve it." },
	{ title: "Design", text: "Your pages, ready for you to comment on." },
	{ title: "Build", text: "Made, then tested on phones and computers." },
	{ title: "Launch", text: "Your site goes live, set up so Google can list it." },
	{ title: "Support", text: "Updates and improvements after launch." },
];

export default function Process() {
	return (
		<section className="sec in dark" id="process" aria-labelledby="process-title">
			<div className="make">
				<div>
					<h2 id="process-title">See your design before it’s built</h2>
					<p className="sub">
						Drag across the Kaleef Kreations homepage to go from a layout sketch to the finished site. You see your own design before anything is built, and
						you can ask for changes.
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
