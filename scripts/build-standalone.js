/*
 * 1. Stamps index.html's own files with a short fingerprint (app.js?v=1a2b3c4d), so a browser
 *    never pairs a new page with an old saved script or stylesheet after an update.
 * 2. Bundles the site into one HTML file for previews and sharing.
 */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const safe = (js) => js.replace(/<\/script/gi, "<\\/script");
const crypto = require("crypto");
const files = /(href|src)="((?:css|js)\/[\w.-]+)(?:\?v=\w+)?"/g;
const print = (f) => crypto.createHash("sha256").update(read(f)).digest("hex").slice(0, 8);
fs.writeFileSync(path.join(root, "index.html"), read("index.html").replace(files, (_, a, f) => `${a}="${f}?v=${print(f)}"`));

const html = read("index.html").replace(files, '$1="$2"')
  .replace('<link rel="stylesheet" href="css/styles.css">', () => `<style>\n${read("css/styles.css")}</style>`)
  .replace('<script src="js/data.js"></script>', () => `<script>window.GREATBOOKS_LINKS_ONLY = true;</script>\n<script>\n${safe(read("js/data.js"))}</script>`)
  .replace('<script src="js/course.js"></script>', () => `<script>\n${safe(read("js/course.js"))}</script>`)
  .replace('<script src="js/app.js"></script>', () => `<script>\n${safe(read("js/app.js"))}</script>`);
fs.writeFileSync(path.join(root, "GreatBooks_Standalone_Preview.html"), html);
console.log(`Wrote GreatBooks_Standalone_Preview.html (${Math.round(html.length / 1024)} KB)`);
