/*
 * Smoke test: renders every public page to HTML in Node and checks each one has a heading,
 * real text and no crash. Run with `npm run check:pages`.
 */
import { createServer } from "vite";

const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom", logLevel: "error" });
let failed = 0;

try {
	const { publicPages } = await vite.ssrLoadModule("/src/seo/pages.js");
	const { render } = await vite.ssrLoadModule("/src/entry-server.jsx");

	for (const page of [...publicPages(), { path: "/work/no-such-project", expect404: true }, { path: "/no-such-page", expect404: true }]) {
		try {
			const html = render(page.path);
			const plain = (s = "") => s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
			const h1 = plain(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]);
			const words = plain(html.match(/<main[\s\S]*<\/main>/)?.[0]).split(" ").length;
			const ok = page.expect404 ? /does not/.test(h1) : Boolean(h1) && words > 100;
			if (!ok) failed++;
			console.log(`${ok ? "ok  " : "FAIL"} ${page.path.padEnd(48)} ${String(words).padStart(5)} words  h1: ${h1.slice(0, 70)}`);
		} catch (err) {
			failed++;
			console.log(`FAIL ${page.path}: ${err.message}`);
		}
	}
} finally {
	await vite.close();
}
process.exit(failed ? 1 : 0);
