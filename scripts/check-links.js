/*
 * Online check. Prints what every link really points to, beside what the site
 * says it is. A page that loads is not enough: an old Trojan Women link loaded
 * fine and was a Human Genome Project file. Read the output.
 */
const { curriculumData } = require("../js/data.js");
const strip = (s) => s.toLowerCase().normalize("NFD").replace(/[^a-z ]/g, "");
const words = (s) => strip(s).split(" ").filter((w) => w.length > 3);
async function get(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: { "User-Agent": "greatbooks-link-check" }, signal: AbortSignal.timeout(45000) });
      if (r.ok) return r;
      if (r.status === 404) return null;
    } catch (e) { /* retry */ }
    await new Promise((r) => setTimeout(r, 2000));
  }
  return null;
}
async function describe(url) {
  const ia = url.match(/archive\.org\/details\/([^/?#]+)/);
  if (ia) {
    const r = await get(`https://archive.org/metadata/${ia[1]}`), m = r && (await r.json()).metadata;
    return m ? `${m.title} / ${m.creator}` : null;
  }
  const r = await get(url);
  if (!r) return null;
  const t = (await r.text()).match(/<title[^>]*>([^<]*)/i);
  return t ? t[1].replace(/\s+/g, " ").trim() : "(no title)";
}
(async () => {
  const jobs = [];
  for (const [g, y] of Object.entries(curriculumData)) for (const b of y.books) for (const w of b.works) {
    const base = { g, want: `${w.title} ${b.author} ${b.title} ${w.translator || ""}`, name: w.title };
    if (w.textUrl) jobs.push({ ...base, kind: "text", url: w.textUrl });
    if (w.otherText) jobs.push({ ...base, kind: "other text", url: w.otherText.url });
    if (w.audio) {
      jobs.push({ ...base, kind: "recording", url: w.audio.url });
      jobs.push({ ...base, kind: "player", url: `https://archive.org/details/${w.audio.archiveId}` });
    }
  }
  const cache = new Map();
  let bad = 0, look = 0, next = 0;
  async function worker() {
    while (next < jobs.length) {
      const j = jobs[next++];
      if (!cache.has(j.url)) cache.set(j.url, describe(j.url));
      const got = await cache.get(j.url);
      const hit = got && words(j.want).some((w) => strip(got).includes(w));
      if (!got) bad++; else if (!hit) look++;
      console.log(`${!got ? "DEAD" : hit ? "ok  " : "LOOK"} ${j.g} ${j.name} (${j.kind}): ${got || j.url}`);
    }
  }
  await Promise.all([1, 2, 3, 4].map(worker));
  console.log(`\n${jobs.length} links. ${bad} dead, ${look} to look at by eye.`);
  process.exit(bad ? 1 : 0);
})();
