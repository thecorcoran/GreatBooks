/* Offline checks on js/data.js: required fields, well-formed links, no work without a route to it. */
const { curriculumData } = require("../js/data.js");
const { course } = require("../js/course.js");
const problems = [], ids = new Set();
let readings = 0, works = 0, recordings = 0;
for (const [grade, year] of Object.entries(curriculumData)) {
  for (const b of year.books) {
    readings++;
    const at = `${grade} / ${b.title}`;
    for (const k of ["id", "week", "semester", "author", "title", "scope", "desc", "citationRef"]) if (!b[k]) problems.push(`${at}: missing ${k}`);
    if (ids.has(b.id)) problems.push(`${at}: duplicate id ${b.id}`);
    ids.add(b.id);
    if (!(b.socraticQuestions || []).length) problems.push(`${at}: no questions`);
    const g = course.guides[b.id], span = b.week.match(/(\d+)-(\d+)/), n = span ? span[2] - span[1] + 1 : b.week.match(/\d+/g).length;
    if (!g) problems.push(`${at}: no table guide`);
    else if (g.weeks.length !== n || !g.before || !g.open || g.follow.length !== 3 || !g.close) problems.push(`${at}: table guide is incomplete, or its weeks do not match "${b.week}"`);
    if (!(b.works || []).length) problems.push(`${at}: no works`);
    for (const w of b.works || []) {
      works++;
      const name = `${at} / ${w.title}`;
      if (!w.textUrl && !w.note) problems.push(`${name}: no text and no note saying why`);
      if (!w.audio && !w.note) problems.push(`${name}: no recording and no note saying why`);
      for (const u of [w.textUrl, w.audio && w.audio.url, w.otherText && w.otherText.url]) if (u && !/^https:\/\//.test(u)) problems.push(`${name}: bad link ${u}`);
      if (w.audio) { recordings++; if (!w.audio.archiveId) problems.push(`${name}: recording has no archiveId`); }
    }
  }
}
for (const [g, e] of Object.entries(course.essays)) if (e.list.length !== 4) problems.push(`${g}: needs four essays`);
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
for (const [, f, v] of fs.readFileSync(path.join(root, "index.html"), "utf8").matchAll(/(?:href|src)="((?:css|js)\/[\w.-]+)(?:\?v=(\w+))?"/g)) {
  const now = require("crypto").createHash("sha256").update(fs.readFileSync(path.join(root, f))).digest("hex").slice(0, 8);
  if (v !== now) problems.push(`index.html: ${f} has changed since the last build. Run npm run build.`);
}
console.log(`${readings} readings, ${works} works, ${recordings} recordings`);
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log("No problems found.");
