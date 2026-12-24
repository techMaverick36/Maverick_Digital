/* The M from the logo, with Martin standing inside it: the V sits behind him, the right leg and
   the mouse pointer (the left leg) in front. The parent sets the size; aspect ratio 100 / 92. */
export default function FounderM({ children, ...img }) {
	return (
		<>
			<svg viewBox="0 0 100 92" aria-hidden="true">
				<path d="M0 0 50 46 100 0V25L50 71 0 25Z" />
			</svg>
			<img {...img} />
			<svg className="front" viewBox="0 0 100 92" aria-hidden="true">
				<path d="M100 0V92H77V21.2Z" />
				<path className="pointer" d="M0 36V92L17 74H41Z" />
			</svg>
			{children}
		</>
	);
}
