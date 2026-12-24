/*
 * Runs after `vite build`. For every public page in src/seo/pages.js it writes an HTML file with
 * the page's full text already in it, plus its own <title>, description, canonical link, preview
 * image and structured data. Then it writes the sitemap.
 *
 * Why: many AI crawlers, and the link previews in WhatsApp, Facebook and LinkedIn, read the HTML
 * without running JavaScript. React takes over the same HTML in the browser (src/main.jsx).
 *
 * Output: dist/index.html for "/", dist/<path>.html for the rest (Netlify serves /<path> from
 * <path>.html), dist/404.html for unknown addresses, and dist/app.html, an empty shell for /admin.
 */
import fs from "node:fs";
import path from "node:path";
import { createServer, loadEnv } from "vite";

process.env.NODE_ENV = "production";
const root = process.cwd();
const dist = path.join(root, "dist");
const env = loadEnv("production", root, "");
const site = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || "https://maverickdigitalhub.com").trim().replace(/\/+$/, "");

const attr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const text = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const json = (data) => JSON.stringify(data).replace(/</g, "\\u003c");

const vite = await createServer({ root, server: { middlewareMode: true, hmr: false }, appType: "custom", logLevel: "error" });

try {
	const { publicPages, headFor } = await vite.ssrLoadModule("/src/seo/pages.js");
	const { render } = await vite.ssrLoadModule("/src/entry-server.jsx");
	const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
	const region = /<!-- seo:start[\s\S]*?<!-- seo:end -->/;
	if (!region.test(template)) throw new Error("index.html is missing the <!-- seo:start --> ... <!-- seo:end --> markers");

	const shell = '<div id="root"></div>';
	if (!template.includes(shell)) throw new Error(`index.html is missing ${shell}`);

	/* The two fonts every page starts with, so headings do not change shape after loading */
	const fonts = fs
		.readdirSync(path.join(dist, "assets"))
		.filter((f) => /^(big-shoulders|commissioner)-latin-wght-normal.*\.woff2$/.test(f))
		.map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`);
	if (fonts.length !== 2) throw new Error(`Expected 2 fonts to preload, found ${fonts.length}`);

	const headTags = (page) => {
		const head = headFor(page, site);
		return [
			`<title>${text(head.title)}</title>`,
			...head.meta.map((m) => (m.name ? `<meta name="${m.name}" content="${attr(m.content)}" />` : `<meta property="${m.property}" content="${attr(m.content)}" />`)),
			...head.links.map((l) => `<link rel="${l.rel}" href="${attr(l.href)}" />`),
			...head.jsonLd.map(({ id, data }) => `<script type="application/ld+json" id="${id}">${json(data)}</script>`),
			...fonts,
		].join("\n\t\t");
	};
	/* Replacement functions, so a "$" in the text is never read as a pattern */
	const write = (file, page, body) => {
		const html = template.replace(region, () => headTags(page)).replace(shell, () => body);
		fs.mkdirSync(path.dirname(path.join(dist, file)), { recursive: true });
		fs.writeFileSync(path.join(dist, file), html, "utf8");
	};

	const pages = publicPages();
	for (const page of pages) {
		const file = page.path === "/" ? "index.html" : `${page.path.replace(/^\//, "")}.html`;
		write(file, page, `<div id="root" data-page="${attr(page.path)}">${render(page.path)}</div>`);
	}
	write("404.html", { title: "Page not found", description: "This page does not exist.", path: "/404", noindex: true }, `<div id="root" data-page="*">${render("/404")}</div>`);
	write("app.html", { title: "Bookings", description: "Private page.", path: "/admin", noindex: true }, shell);

	/* A date only where the text has a real one: Google stops trusting dates that change on every build */
	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
	.filter((p) => !p.noindex)
	.map((p) => `  <url>\n    <loc>${site}${p.path === "/" ? "/" : p.path}</loc>\n${p.lastmod ? `    <lastmod>${p.lastmod}</lastmod>\n` : ""}    <priority>${p.priority ?? "0.5"}</priority>\n  </url>`)
	.join("\n")}
</urlset>
`;
	fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap, "utf8");
	fs.writeFileSync(path.join(root, "public", "sitemap.xml"), sitemap, "utf8");

	console.log(`Prerendered ${pages.length} pages and wrote sitemap.xml for ${site}`);
} finally {
	await vite.close();
}
