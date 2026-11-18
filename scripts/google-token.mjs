/*
 * Gets a Google refresh token for the booking system and saves it to .env.local.
 *
 *   node scripts/google-token.mjs
 *
 * Before the first run, in Google Cloud Console (same project as GOOGLE_CLIENT_ID):
 *   1. Google Auth Platform > Audience: publishing status "In production"
 *      (in "Testing", Google expires refresh tokens after 7 days).
 *   2. APIs & Services > Credentials > your OAuth client > Authorised redirect URIs:
 *      add  http://localhost:5555/oauth2callback
 *
 * The script opens Google's sign-in page. Sign in as the business account
 * (mavericktech750@gmail.com) and allow both permissions. The token is written to
 * .env.local and never printed; copy GOOGLE_REFRESH_TOKEN from there into Netlify.
 */
import fs from "node:fs";
import http from "node:http";
import crypto from "node:crypto";
import { exec } from "node:child_process";

const ENV_FILE = ".env.local";
const PORT = 5555;
const REDIRECT = `http://localhost:${PORT}/oauth2callback`;
const SCOPES = ["https://www.googleapis.com/auth/calendar", "https://www.googleapis.com/auth/gmail.send"];
const EXPECTED_ACCOUNT = "mavericktech750@gmail.com";

const env = Object.fromEntries(
	(fs.existsSync(ENV_FILE) ? fs.readFileSync(ENV_FILE, "utf8") : "")
		.split(/\r?\n/)
		.filter((l) => /^[A-Z_]+=/.test(l))
		.map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).trim()])
);
const clientId = env.GOOGLE_CLIENT_ID;
const clientSecret = env.GOOGLE_CLIENT_SECRET;
if (!clientId || !clientSecret) {
	console.error(`Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to ${ENV_FILE} first.`);
	process.exit(1);
}

const state = crypto.randomBytes(16).toString("hex");
const authUrl =
	"https://accounts.google.com/o/oauth2/v2/auth?" +
	new URLSearchParams({
		client_id: clientId,
		redirect_uri: REDIRECT,
		response_type: "code",
		scope: SCOPES.join(" "),
		access_type: "offline", // ask for a refresh token
		prompt: "consent", // always return a new refresh token
		login_hint: EXPECTED_ACCOUNT,
		state,
	});

function saveToken(token) {
	let text = fs.existsSync(ENV_FILE) ? fs.readFileSync(ENV_FILE, "utf8") : "";
	text = /^GOOGLE_REFRESH_TOKEN=.*$/m.test(text)
		? text.replace(/^GOOGLE_REFRESH_TOKEN=.*$/m, `GOOGLE_REFRESH_TOKEN=${token}`)
		: `${text.replace(/\s*$/, "")}\nGOOGLE_REFRESH_TOKEN=${token}\n`;
	fs.writeFileSync(ENV_FILE, text);
}

const page = (title, body) =>
	`<!doctype html><meta charset="utf-8"><title>${title}</title><body style="font:16px system-ui;background:#07090c;color:#fff;padding:48px"><h1 style="font-size:22px">${title}</h1><p style="color:#b6bfcc">${body}</p></body>`;

const server = http.createServer(async (req, res) => {
	const url = new URL(req.url, `http://localhost:${PORT}`);
	if (url.pathname !== "/oauth2callback") return res.writeHead(404).end();

	const finish = (ok, title, body, log) => {
		res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }).end(page(title, body));
		console.log(log);
		server.close();
		process.exitCode = ok ? 0 : 1;
	};

	if (url.searchParams.get("state") !== state) return finish(false, "Something went wrong", "Please run the script again.", "Stopped: the sign-in response did not match this run.");
	if (url.searchParams.get("error")) return finish(false, "Access was not granted", "Run the script again and allow both permissions.", `Google said: ${url.searchParams.get("error")}`);

	try {
		const r = await fetch("https://oauth2.googleapis.com/token", {
			method: "POST",
			headers: { "Content-Type": "application/x-www-form-urlencoded" },
			body: new URLSearchParams({ code: url.searchParams.get("code"), client_id: clientId, client_secret: clientSecret, redirect_uri: REDIRECT, grant_type: "authorization_code" }),
		});
		const t = await r.json();
		if (!r.ok) return finish(false, "Google refused the code", t.error_description ?? t.error, `Token exchange failed: ${t.error} ${t.error_description ?? ""}`);
		if (!t.refresh_token) return finish(false, "No refresh token returned", "Run the script again.", "Google returned no refresh token. Run again (the script always asks for consent).");

		const granted = (t.scope ?? "").split(" ");
		const missing = SCOPES.filter((s) => !granted.includes(s));
		const who = await (await fetch(`https://oauth2.googleapis.com/tokeninfo?access_token=${t.access_token}`)).json();

		saveToken(t.refresh_token);
		const warnings = [
			missing.length ? `Missing permission(s): ${missing.map((s) => s.split("/").pop()).join(", ")}. Run again and tick both boxes.` : null,
			who.email && who.email !== EXPECTED_ACCOUNT ? `Signed in as ${who.email}, not ${EXPECTED_ACCOUNT}. Run again with the business account.` : null,
		].filter(Boolean);

		finish(
			!warnings.length,
			warnings.length ? "Saved, but check the terminal" : "Done. You can close this tab.",
			warnings.length ? warnings.join(" ") : `A new refresh token for ${who.email ?? "your account"} was saved to ${ENV_FILE}.`,
			[
				`Saved a new GOOGLE_REFRESH_TOKEN to ${ENV_FILE} (account: ${who.email ?? "unknown"}).`,
				...warnings.map((w) => `WARNING: ${w}`),
				"Next: copy GOOGLE_REFRESH_TOKEN from .env.local into Netlify > Site configuration > Environment variables, then redeploy.",
			].join("\n")
		);
	} catch (err) {
		finish(false, "Something went wrong", err.message, `Error: ${err.message}`);
	}
});

server.on("error", (err) => {
	if (err.code === "EADDRINUSE") {
		console.error(`Port ${PORT} is busy: an earlier run of this script is probably still waiting.\nClose that terminal (or press Ctrl+C in it), then run this again.`);
	} else {
		console.error(`Could not start: ${err.message}`);
	}
	process.exit(1);
});

server.listen(PORT, () => {
	console.log(`Opening Google sign-in. If no browser opens, visit:\n\n${authUrl}\n`);
	const open = process.platform === "win32" ? `start "" "${authUrl}"` : process.platform === "darwin" ? `open "${authUrl}"` : `xdg-open "${authUrl}"`;
	exec(open);
});
