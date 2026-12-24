import { useEffect, useRef } from "react";
import { onceVisible } from "../../utils/motion";

const STEPS = [
	{ title: "Free call", text: "30 minutes on your business, goals and budget." },
	{ title: "Written quote", text: "Scope, timeline and fee. Work starts when you approve it." },
	{ title: "Design", text: "Your pages, shared for feedback." },
	{ title: "Build", text: "Tested on phones and computers." },
	{ title: "Launch", text: "Live, with the Google basics in place." },
	{ title: "Support", text: "Updates and improvements after launch." },
];

/* Drag (or use the arrow keys) to compare a layout sketch with the finished Kaleef Kreations site.
   The sketch is an illustration of the live page, drawn over the same screenshot. */
function SketchSlider() {
	const box = useRef(null);
	const range = useRef(null);
	const touched = useRef(false);
	const show = (value) => box.current?.style.setProperty("--x", `${value}%`);

	/* One slow sweep when it first comes into view, to show that it moves */
	useEffect(() => {
		let frame;
		const stop = onceVisible(box.current, 0.5, () => {
			const start = performance.now();
			const tick = (now) => {
				if (touched.current) return;
				const progress = Math.min(1, (now - start) / 1800);
				const value = 50 + Math.sin(progress * Math.PI * 2) * 38;
				range.current.value = value;
				show(value);
				if (progress < 1) frame = requestAnimationFrame(tick);
			};
			frame = requestAnimationFrame(tick);
		});
		return () => {
			stop();
			cancelAnimationFrame(frame);
		};
	}, []);

	const take = () => {
		touched.current = true;
	};

	return (
		<div className="wipe" ref={box}>
			<img src="/kaleef.webp" width="1600" height="857" alt="Finished Kaleef Kreations homepage" loading="lazy" />
			<div className="clip">
				<svg viewBox="0 0 1600 857" role="img" aria-label="Layout sketch of the same homepage">
					<rect width="1600" height="857" fill="#f7f9fa"/>
					<g fill="none" stroke="#b9cfe6" strokeWidth="3">
						<path d="M0 0 1600 768M1600 0 0 768M0 768H1600"/>
					</g>
					<g fill="#f7f9fa" stroke="var(--blue)" strokeWidth="4">
						<rect x="212" y="15" width="1179" height="57"/>
						<circle cx="252" cy="43" r="15"/>
						<rect x="1183" y="25" width="194" height="38" fill="var(--blue)"/>
						<rect x="212" y="168" width="646" height="78"/>
						<rect x="212" y="268" width="654" height="78"/>
						<rect x="212" y="367" width="262" height="78"/>
						<rect x="212" y="560" width="193" height="39" fill="var(--blue)"/>
						<rect x="433" y="560" width="138" height="39"/>
					</g>
					<g stroke="var(--blue)" strokeWidth="10">
						<path d="M280 43H410M676 43H714M750 43H824M863 43H938M974 43H1008M212 495H736M212 518H530" />
					</g>
					<g fontFamily="Commissioner Variable, Arial, sans-serif" fontSize="30" fontWeight="600" fill="var(--char)">
						<text x="236" y="218">Main message, read first</text>
						<text x="600" y="590">Booking button</text>
						<text x="1080" y="300">Photo of the service</text>
					</g>
				</svg>
			</div>
			<input
				ref={range}
				type="range"
				min="0"
				max="100"
				defaultValue="50"
				aria-label="Compare the layout sketch with the finished site"
				onPointerDown={take}
				onKeyDown={take}
				onInput={(e) => show(e.target.value)}
			/>
			<div className="grip" />
		</div>
	);
}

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
