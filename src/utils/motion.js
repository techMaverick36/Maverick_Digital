/* Runs `fn` the first time `el` scrolls into view. Does nothing when the visitor prefers
   reduced motion, so the page simply stays in its final state. Returns a stop function. */
export const onceVisible = (el, threshold, fn) => {
	if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
	const io = new IntersectionObserver(
		([entry]) => {
			if (!entry.isIntersecting) return;
			io.disconnect();
			fn();
		},
		{ threshold }
	);
	io.observe(el);
	return () => io.disconnect();
};
