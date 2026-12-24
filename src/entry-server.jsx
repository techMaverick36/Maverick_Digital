import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";

/* Used at build time only (scripts/prerender.mjs and scripts/check-pages.mjs): one page as HTML. */
export const render = (path) =>
	renderToString(
		<StrictMode>
			<StaticRouter location={path}>
				<App />
			</StaticRouter>
		</StrictMode>
	);
