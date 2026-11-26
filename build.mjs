// Test site for Akroven's Build Command override: the page says which npm script built it
// and shows VITE_GREETING, which proves a public variable reached the build.
import { mkdirSync, writeFileSync } from "node:fs";

const script = process.argv[2] ?? "unknown";
const greeting = (process.env.VITE_GREETING ?? "no-greeting").replace(/[<>&"]/g, "");
mkdirSync("dist", { recursive: true });
writeFileSync("dist/index.html", `<!doctype html>
<meta charset="utf-8">
<title>Akroven Build Command demo</title>
<h1>Akroven Build Command demo</h1>
<p id="script">built-by-${script}</p>
<p id="greeting">greeting-${greeting}</p>
`);
console.log("Built dist/index.html with " + script);
