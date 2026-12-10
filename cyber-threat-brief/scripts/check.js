// Build/test check: confirms required files exist and local links resolve.
const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "public");
const files = ["index.html", "poster.html", "styles.css"];
let ok = true;
for (const f of files) {
  if (!fs.existsSync(path.join(dir, f))) { console.error("Missing: " + f); ok = false; }
}
for (const f of ["index.html", "poster.html"]) {
  const html = fs.readFileSync(path.join(dir, f), "utf8");
  for (const m of html.matchAll(/(?:href|src)="([^"#:]+)"/g)) {
    if (!fs.existsSync(path.join(dir, m[1]))) { console.error(f + " has broken link: " + m[1]); ok = false; }
  }
}
if (!ok) process.exit(1);
console.log("Check passed: all pages and local links are valid.");
