/* Bundles the site into one HTML file for previews and sharing. */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const safe = (js) => js.replace(/<\/script/gi, "<\\/script");
const html = read("index.html")
  .replace('<link rel="stylesheet" href="css/styles.css">', () => `<style>\n${read("css/styles.css")}</style>`)
  .replace('<script src="js/data.js"></script>', () => `<script>window.GREATBOOKS_LINKS_ONLY = true;</script>\n<script>\n${safe(read("js/data.js"))}</script>`)
  .replace('<script src="js/course.js"></script>', () => `<script>\n${safe(read("js/course.js"))}</script>`)
  .replace('<script src="js/app.js"></script>', () => `<script>\n${safe(read("js/app.js"))}</script>`);
fs.writeFileSync(path.join(root, "GreatBooks_Standalone_Preview.html"), html);
console.log(`Wrote GreatBooks_Standalone_Preview.html (${Math.round(html.length / 1024)} KB)`);
