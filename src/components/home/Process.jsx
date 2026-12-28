import SketchSlider from "../SketchSlider";

const STEPS = [
	{ title: "Free call", text: "30 minutes on your business and what the website has to do." },
	{ title: "Written quote", text: "What you get, when, and for how much. Work starts when you approve it." },
	{ title: "Design", text: "You see the pages and ask for changes." },
	{ title: "Build", text: "Made, then tested on phones and computers." },
	{ title: "Launch", text: "Your site goes live, set up so Google can list it." },
	{ title: "Support", text: "Someone to call for updates and changes." },
];

export default function Process() {
	return (
		<section className="sec in dark" id="process" aria-labelledby="process-title">
			<div className="make">
				<div>
					<h2 id="process-title">See your design before it’s built</h2>
					<p className="sub">
						This is the Kaleef Kreations homepage, as a sketch and as the finished site. Drag across it to compare. Yours gets built once you’ve approved the
						design.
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
