import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

if (process.env.CF_PAGES === "1") {
  // Next embeds hydration data in inline scripts. Authorize this build's exact bytes.
  const hashes = new Set();
  for (const file of readdirSync("out", { recursive: true })) {
    if (!file.endsWith(".html")) continue;
    const html = readFileSync("out/" + file, "utf8");
    for (const [, body] of html.matchAll(/<script\b[^>]*>(.*?)<\/script>/gs)) {
      if (body) hashes.add("'sha256-" + createHash("sha256").update(body).digest("base64") + "'");
    }
  }
  const policy = "  Content-Security-Policy: default-src 'self'; script-src 'self' " + [...hashes].join(" ") +
    "; style-src 'self' 'unsafe-inline'; connect-src 'self' https://raw.githubusercontent.com; img-src 'self' data: blob: https://lh3.googleusercontent.com; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'";
  if (!hashes.size || policy.length >= 2000) throw Error("Check Cloudflare CSP hashes and header length");
  writeFileSync("out/_headers", [
    "/*", policy,
    "  Referrer-Policy: no-referrer",
    "  X-Content-Type-Options: nosniff",
    "  X-Frame-Options: DENY",
    "  Permissions-Policy: camera=(), microphone=(), geolocation=()",
    "  Strict-Transport-Security: max-age=31536000",
    "/_next/static/*",
    "  Cache-Control: public, max-age=31536000, immutable", ""
  ].join("\n"));
}
