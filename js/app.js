/* Great Books at Home: weekly plan, shelf, reading list, essays and record. */
(function () {
  "use strict";

  const YEARS = {
    9: "9th grade: Greeks",
    10: "10th grade: Rome and the early Church",
    11: "11th grade: Middle Ages and Renaissance",
    12: "12th grade: Enlightenment to modern"
  };
  const CLOTH = ["#8a2332", "#27497a", "#6d5a1c", "#3d5f49", "#5b2f55", "#9a4a1d", "#2f3b45"];
  const HEIGHTS = [226, 250, 212, 238, 262, 220, 244];
  const KEY = "greatbooks_family";
  // The single-file preview sets this, because its host blocks embeds and printing.
  const LINKS_ONLY = Boolean(window.GREATBOOKS_LINKS_ONLY);

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const plain = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  const fresh = (name) => ({ name, grade: "9", week: {}, ticks: {}, done: [], essays: {}, credit: {} });
  function load() {
    try {
      const f = JSON.parse(localStorage.getItem(KEY));
      if (f && Array.isArray(f.students) && f.students.length) return tidy(f);
    } catch (e) { /* none saved, or blocked */ }
    return { now: 0, students: [fresh("")] };
  }
  function tidy(f) {
    f.students = f.students.map((s) => Object.assign(fresh(""), s));
    if (!f.students[f.now]) f.now = 0;
    return f;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(family)); } catch (e) { /* private browsing */ }
  }

  let family = load();
  const me = () => family.students[family.now];
  const isDone = (id) => me().done.includes(id);
  function setDone(id, on) { me().done = me().done.filter((x) => x !== id).concat(on ? [id] : []); }

  // Which reading falls in which week. A number no reading claims is an open week.
  const weekNumbers = (s) => {
    const m = s.match(/(\d+)-(\d+)/);
    return m ? Array.from({ length: m[2] - m[1] + 1 }, (_, i) => Number(m[1]) + i) : s.match(/\d+/g).map(Number);
  };
  const calendar = {};
  Object.keys(YEARS).forEach((g) => {
    const weeks = {};
    curriculumData[g].books.forEach((b) => weekNumbers(b.week).forEach((n, i) => { weeks[n] = { book: b, part: i }; }));
    calendar[g] = { weeks, last: Math.max(...Object.keys(weeks).map(Number)) };
  });

  const all = [];
  Object.keys(YEARS).forEach((g) => curriculumData[g].books.forEach((b) => {
    const parts = [b.title, b.author, b.desc, b.citationRef, b.scope, b.modernRecommendation && b.modernRecommendation.recommendedText]
      .concat(b.socraticQuestions || [], b.works.flatMap((w) => [w.title, w.translator, w.audio && w.audio.readers]));
    all.push({ grade: g, book: b, hay: plain(parts.filter(Boolean).join(" ")) });
  }));

  const params = new URLSearchParams(location.search);
  let grade = YEARS[params.get("grade")] ? params.get("grade") : me().grade;
  let query = params.get("q") || "";

  function syncUrl() {
    try {
      const u = new URL(location.href);
      u.searchParams.set("grade", grade);
      query ? u.searchParams.set("q", query) : u.searchParams.delete("q");
      history.replaceState(null, "", u);
    } catch (e) { /* file:// or sandboxed preview */ }
  }

  function time(min) {
    if (!min) return "";
    if (min < 60) return min + " min";
    const h = Math.floor(min / 60), m = min % 60;
    return h + " hr" + (m ? " " + m + " min" : "");
  }

  function drawYears() {
    $("years").innerHTML = Object.entries(YEARS).map(([g, label]) =>
      `<button type="button" data-grade="${g}" aria-pressed="${g === grade}">${esc(label)}</button>`).join("");
  }

  function drawShelf() {
    const now = calendar[grade].weeks[weekNow()];
    $("shelf").innerHTML = curriculumData[grade].books.map((b, i) => {
      const short = b.title.replace(/\s*\(.*\)/, "");
      const read = isDone(b.id);
      return `<button type="button" class="spine${read ? " done" : ""}${now && now.book === b ? " now" : ""}" data-go="${b.id}"
        style="--cloth:${CLOTH[(i * 3 + Number(grade)) % CLOTH.length]};height:${HEIGHTS[(i * 5) % HEIGHTS.length]}px"
        aria-label="${esc(b.week)}: ${esc(b.title)}${read ? ", read" : ""}"><span>${esc(short)}</span><i></i></button>`;
    }).join("");
  }

  function workRow(w) {
    const by = w.translator ? (/^(edited|from|translator)/.test(w.translator) ? w.translator[0].toUpperCase() + w.translator.slice(1) : "Translated by " + w.translator) : "";
    const a = w.audio;
    const heard = a ? `Read by ${a.readers === "Volunteer readers" ? "volunteers" : a.readers}${a.minutes ? ", " + time(a.minutes) : ""}` : "";
    return `<li>
      <div class="work"><b>${esc(w.title)}</b>
        ${by ? `<span>${esc(by)}</span>` : ""}
        ${heard ? `<span>${esc(heard)}</span>` : ""}
        ${w.note ? `<span>${esc(w.note)}</span>` : ""}
        ${w.otherText ? `<span>Another text: <a href="${esc(w.otherText.url)}" target="_blank" rel="noopener">${esc(w.otherText.label)}</a></span>` : ""}
      </div>
      <div class="go">
        ${a ? (LINKS_ONLY
          ? `<a class="btn main" href="${esc(a.url)}" target="_blank" rel="noopener" aria-label="Listen to ${esc(w.title)}">Listen</a>`
          : `<button type="button" class="btn main" data-play="${esc(a.archiveId)}" data-url="${esc(a.url)}" data-title="${esc(w.title)}" aria-expanded="false" aria-label="Listen to ${esc(w.title)}">Listen</button>`) : ""}
        ${w.textUrl ? `<a class="btn" href="${esc(w.textUrl)}" target="_blank" rel="noopener" aria-label="Read ${esc(w.title)}">Read</a>` : ""}
      </div></li>`;
  }

  function readingRow({ book: b, grade: g }, showGrade) {
    const m = b.modernRecommendation;
    return `<li class="reading" id="${b.id}">
      <p class="when"><b>${esc(b.week)}</b>${esc(showGrade ? g + "th grade, " + b.semester : b.semester)}</p>
      <div>
        <h3>${esc(b.title)}</h3>
        <p class="author">${esc(b.author)}</p>
        <p class="desc">${esc(b.desc)}</p>
        <p class="scope">Assigned: ${esc(b.scope)}</p>
        <ul class="works">${b.works.map(workRow).join("")}</ul>
        <details class="more"><summary>Table guide, questions and editions</summary>
          ${guideHtml(b)}<h4>Two more questions, for writing</h4>
          <ol>${b.socraticQuestions.map((q) => `<li>${esc(q)}</li>`).join("")}</ol>
          <h4>Key passages</h4><p>${esc(b.citationRef)}</p>
          ${m ? `<h4>A modern edition to buy or borrow</h4><p>${esc(m.recommendedText)}</p><p>${esc(m.rationale)}</p>
          ${m.recommendedAudio ? `<p>Audiobook to look for: ${esc(m.recommendedAudio)}. We have not confirmed this one, so check that it uses your translation before you buy.</p>` : ""}` : ""}
          ${b.translationNotes ? `<h4>About the free translation</h4><p>${esc(b.translationNotes)}</p>` : ""}
        </details>
        <div class="foot">
          <label class="check"><input type="checkbox" data-done="${b.id}" ${isDone(b.id) ? "checked" : ""}>We have read this</label>
          ${LINKS_ONLY ? "" : `<button type="button" class="text-btn" data-print="${b.id}">Print the question sheet</button>`}
        </div>
      </div></li>`;
  }

  function drawList() {
    const words = plain(query).split(/\s+/).filter(Boolean);
    const searching = words.length > 0;
    const rows = searching ? all.filter((r) => words.every((w) => r.hay.includes(w))) : all.filter((r) => r.grade === grade);
    const year = curriculumData[grade];
    $("year-title").textContent = searching ? "Search results" : year.title.replace(/\s*\(Semesters.*\)/, "");
    $("year-desc").textContent = searching ? "" : year.desc;
    const n = rows.filter((r) => isDone(r.book.id)).length;
    $("status").textContent = searching
      ? (rows.length ? `${rows.length} reading${rows.length === 1 ? "" : "s"} across all four years` : "Nothing matches. Try an author's last name, or one word from the title.")
      : (n ? `${n} of ${rows.length} read` : `${rows.length} readings`);
    $("list").innerHTML = rows.map((r) => readingRow(r, searching)).join("");
  }

  /* ---------- This week ---------- */
  function weekNow() { return Math.min(me().week[grade] || 1, calendar[grade].last); }
  function ticks(n) { const k = grade + "-" + n; return me().ticks[k] || (me().ticks[k] = {}); }
  function essayFor(n) { return course.essays[grade].list.findIndex((e) => n <= e.due && n > e.due - 3); }

  function guideHtml(b) {
    const g = course.guides[b.id];
    return `<h4>Before you begin</h4><p>${esc(g.before)}</p>
      ${g.headsUp ? `<p class="heads"><b>Parents, read ahead.</b> ${esc(g.headsUp)}</p>` : ""}
      <h4>Open with this, and wait</h4><p class="ask">${esc(g.open)}</p>
      <h4>Then look closer</h4><ol>${g.follow.map((q) => `<li>${esc(q)}</li>`).join("")}</ol>
      <h4>End here</h4><p>${esc(g.close)}</p>`;
  }

  function drawWeek() {
    const n = weekNow(), last = calendar[grade].last, w = calendar[grade].weeks[n], t = ticks(n), ei = essayFor(n);
    const tick = (k, label) => `<li><label class="check"><input type="checkbox" id="tick-${k}" data-tick="${k}" ${t[k] ? "checked" : ""}>${label}</label></li>`;
    const who = family.students.length > 1
      ? `<select id="who" aria-label="Student">${family.students.map((s, i) => `<option value="${i}" ${i === family.now ? "selected" : ""}>${esc(s.name || "Student " + (i + 1))}</option>`).join("")}</select>` : "";
    let essay = "";
    if (ei >= 0) {
      const e = course.essays[grade].list[ei], left = e.due - n;
      const doing = left === 2 ? "Choose a question and copy out every passage that bears on it."
        : left === 1 ? "Say your answer aloud to someone in one sentence. Then write a draft."
        : "Read the draft aloud, fix what you trip over, and hand it in this week.";
      essay = `<div class="due"><p><b>Essay ${ei + 1} is due ${left ? "in week " + e.due : "this week"}.</b> ${doing} <a href="#essays">See the questions</a></p></div>`;
    }
    const options = Array.from({ length: last }, (_, i) => i + 1).map((k) => {
      const x = calendar[grade].weeks[k];
      return `<option value="${k}" ${k === n ? "selected" : ""}>Week ${k}: ${esc(x ? x.book.title.replace(/\s*\(.*\)/, "") : "open week")}</option>`;
    }).join("");
    const head = `<div class="weekbar"><h2>Week ${n} of ${last}</h2><div class="step">${who}
      <button type="button" class="btn" data-week="${n - 1}" ${n === 1 ? "disabled" : ""}>Back</button>
      <button type="button" class="btn main" data-week="${n + 1}" ${n === last ? "disabled" : ""}>Next week</button></div></div>
      <p style="margin-top:12px"><select id="jump" aria-label="Go to a week">${options}</select></p>`;
    if (!w) {
      $("view-week").innerHTML = head + `<p class="thisbook">An open week</p>
        <p class="assign">No new reading. Finish the book you are in, write, or take the week off.</p>${essay}`;
      return;
    }
    const b = w.book, g = course.guides[b.id], parts = g.weeks.length;
    $("view-week").innerHTML = head + `
      <p class="thisbook">${esc(b.title)}</p><p class="author">${esc(b.author)}${parts > 1 ? `, week ${w.part + 1} of ${parts}` : ""}</p>
      <div class="columns"><div>
        <h3>Read</h3><p class="assign" style="margin-top:6px">${esc(g.weeks[w.part])}</p>
        <ul class="works">${b.works.map(workRow).join("")}</ul>
        ${essay}
      </div><div>
        <h3>Keep up with</h3>
        <ul class="ticks">${tick("read", "Read this week's pages")}${tick("note", "Wrote in the notebook each day")}${tick("talk", "Talked it over at the table")}</ul>
        <p>In the notebook each day: one sentence copied by hand, one question, one line on what happened.</p>
        ${LINKS_ONLY ? "" : `<div class="actions"><button type="button" class="btn" data-print-guide="${b.id}">Print the table guide</button><button type="button" class="btn" data-print="${b.id}">Print a question sheet</button></div>`}
      </div></div>
      <div class="guide"><h3>At the table</h3>${guideHtml(b)}<h4>Passages to have ready</h4><p>${esc(b.citationRef)}</p></div>`;
  }

  /* ---------- Essays ---------- */
  function mark(i) { const k = grade + "-" + i; return me().essays[k] || (me().essays[k] = { marks: [] }); }
  function total(m) { return course.marking.every((_, i) => m.marks[i]) ? m.marks.slice(0, course.marking.length).reduce((a, b) => a + Number(b), 0) : 0; }
  function letter(n) { return n >= 18 ? "A" : n >= 15 ? "B" : n >= 11 ? "C" : "Not ready yet. Send it back for another draft"; }
  const scoreLine = (m) => { const n = total(m); return n ? `${n} of 20: ${letter(n)}` : "Choose a line for all five to see the mark."; };

  function drawEssays() {
    const E = course.essays[grade];
    $("view-essays").innerHTML = `<h2>Four essays for ${grade}th grade</h2>
      <p class="assign">Each one runs ${E.length} unless it says otherwise. Allow three weeks: gather passages, draft, then revise and read it aloud.</p>` +
      E.list.map((e, i) => {
        const m = mark(i);
        return `<article class="essay"><h3>Essay ${i + 1}: ${esc(e.on)}</h3><p class="meta">Due in week ${e.due}. Choose one.</p>
          ${e.prompts.map((p, k) => `<label class="choice"><input type="radio" name="essay-${i}" id="essay-${i}-${k}" data-essay="${i}" data-choice="${k}" ${m.choice === k ? "checked" : ""}><span>${esc(p)}</span></label>`).join("")}
          <details><summary>Mark this essay</summary><div class="marks">
            ${course.marking.map((r, k) => `<div><label for="mark-${i}-${k}">${esc(r.name)}</label><select id="mark-${i}-${k}" data-essay="${i}" data-mark="${k}"><option value="">Not marked</option>${r.levels.map((l, v) => `<option value="${v + 1}" ${Number(m.marks[k]) === v + 1 ? "selected" : ""}>${v + 1}. ${esc(l)}</option>`).join("")}</select></div>`).join("")}
            <div><label for="note-${i}">One thing done well, and one thing to fix</label><textarea id="note-${i}" rows="3" data-essay="${i}" data-note>${esc(m.note || "")}</textarea></div>
            <p class="total" id="total-${i}" role="status">${scoreLine(m)}</p></div></details>
          ${LINKS_ONLY ? "" : `<button type="button" class="text-btn" data-print-essay="${i}">Print the assignment and marking sheet</button>`}
        </article>`;
      }).join("");
  }

  /* ---------- Record ---------- */
  function recordHtml() {
    const s = me(), year = curriculumData[grade];
    const read = year.books.filter((b) => s.done.includes(b.id));
    const talks = Object.keys(s.ticks).filter((k) => k.startsWith(grade + "-") && s.ticks[k].talk).length;
    const essays = course.essays[grade].list.map((e, i) => ({ e, i, m: s.essays[grade + "-" + i] })).filter((x) => x.m && total(x.m));
    return `<h3>${esc(s.name || "Student")}</h3>
      <p>Great Books, ${esc(year.title.replace(/\s*\(Semesters.*\)/, ""))}${s.credit[grade] ? `. Credit awarded: ${esc(s.credit[grade])}` : ""}</p>
      <h4>Works read (${read.length} of ${year.books.length})</h4>
      ${read.length ? `<ul>${read.map((b) => `<li>${esc(b.author)}, ${esc(b.title)}</li>`).join("")}</ul>` : "<p>None marked yet. A reading is added when you tick every week of it, or tick it on the Books page.</p>"}
      <h4>Discussions held</h4><p>${talks}</p>
      <h4>Essays</h4>
      ${essays.length ? `<ul>${essays.map(({ e, i, m }) => `<li>${m.choice != null ? esc(e.prompts[m.choice]) : "Essay " + (i + 1) + ", " + esc(e.on)} <b>${esc(scoreLine(m))}</b></li>`).join("")}</ul>` : "<p>None marked yet.</p>"}
      <h4>Course description</h4>
      <p>A year of primary texts read whole or in substantial part, with weekly discussion and four analytical essays marked for claim, evidence, reasoning, order and style. ${esc(year.desc)}</p>`;
  }
  function drawRecord() {
    const s = me();
    $("view-record").innerHTML = `<h2>The record</h2>
      <div class="fields">
        <div class="field"><label for="student">Student's name</label><input id="student" value="${esc(s.name)}" autocomplete="off"></div>
        <div class="field"><label for="credit">Credit you are awarding</label><input id="credit" value="${esc(s.credit[grade] || "")}" placeholder="1.0 English, 0.5 history" autocomplete="off"></div>
        ${family.students.length > 1 ? `<div class="field"><label for="who2">Showing</label><select id="who2">${family.students.map((x, i) => `<option value="${i}" ${i === family.now ? "selected" : ""}>${esc(x.name || "Student " + (i + 1))}</option>`).join("")}</select></div>` : ""}
      </div>
      <div class="actions">
        ${LINKS_ONLY ? "" : '<button type="button" class="btn main" data-do="print-record">Print this record</button>'}
        <button type="button" class="btn" data-do="add">Add another student</button>
        ${LINKS_ONLY ? "" : '<button type="button" class="btn" data-do="backup">Save a backup file</button><label class="btn">Restore a backup<input type="file" id="restore" accept=".json" class="skip"></label>'}
      </div>
      <p id="record-status" role="status"></p>
      <div class="paper" id="paper">${recordHtml()}</div>
      <p>This is kept only in this browser. ${LINKS_ONLY ? "" : "Save a backup file now and then, and use it to move to another computer."}</p>`;
  }

  /* ---------- Views ---------- */
  const DRAW = { week: drawWeek, books: drawList, essays: drawEssays, record: drawRecord, parents: () => {} };
  let view = "week";
  function draw() { drawYears(); drawShelf(); DRAW[view](); }
  function route(jump) {
    const h = decodeURIComponent(location.hash.slice(1));
    const reading = all.find((r) => r.book.id === h);
    view = reading ? "books" : DRAW[h] ? h : query ? "books" : "week";
    if (reading) { grade = reading.grade; query = ""; $("q").value = ""; }
    Object.keys(DRAW).forEach((v) => { $("view-" + v).hidden = v !== view; });
    $("views").querySelectorAll("a").forEach((a) => a.hash === "#" + view ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    draw();
    if (reading) $(h).scrollIntoView(); else if (jump) $("main").scrollIntoView();
  }
  window.addEventListener("hashchange", () => route(true));

  $("samples").innerHTML = `<div><h4>A paragraph that is not there yet</h4><p class="text">${esc(course.sample.weak)}</p><p class="note">${esc(course.sample.weakNote)}</p></div>
    <div><h4>A paragraph that is</h4><p class="text">${esc(course.sample.strong)}</p><p class="note">${esc(course.sample.strongNote)}</p></div>`;
  $("copy-invite").addEventListener("click", (e) => {
    const b = e.currentTarget, say = (t) => { b.textContent = t; setTimeout(() => { b.textContent = "Copy the invitation"; }, 2500); };
    try { navigator.clipboard.writeText($("invite").textContent).then(() => say("Copied"), () => say("Select the text to copy it")); } catch (err) { say("Select the text to copy it"); }
  });

  function printOut(html) {
    $("sheet").innerHTML = html;
    document.body.classList.add("sheet-only");
    window.print();
  }
  function printSheet(id) {
    const b = all.find((r) => r.book.id === id).book, lines = '<div class="rule"></div>'.repeat(9);
    printOut(`<h1>${esc(b.title)}</h1><p>${esc(b.author)}</p><div class="names"><span>Name</span><span>Date</span></div>
      <p><b>Key passages:</b> ${esc(b.citationRef)}</p>
      ${b.socraticQuestions.map((q, i) => `<div class="q"><p><b>${i + 1}.</b> ${esc(q)}</p>${lines}</div>`).join("")}`);
  }
  function printGuide(id) {
    const b = all.find((r) => r.book.id === id).book, g = course.guides[id];
    printOut(`<h1>${esc(b.title)}</h1><p>${esc(b.author)}. ${esc(b.week)}.</p>
      <h2>This reading</h2>${g.weeks.map((w, i) => `<p>${g.weeks.length > 1 ? `<b>Week ${i + 1}.</b> ` : ""}${esc(w)}</p>`).join("")}
      ${guideHtml(b).replace(/h4>/g, "h3>")}<h3>Passages to have ready</h3><p>${esc(b.citationRef)}</p>`);
  }
  function printEssay(i) {
    const E = course.essays[grade], e = E.list[i], m = mark(i);
    printOut(`<h1>Essay ${i + 1}: ${esc(e.on)}</h1><p>Due in week ${e.due}. ${esc(E.length)[0].toUpperCase() + esc(E.length).slice(1)}, unless it says otherwise. Choose one question.</p>
      <div class="names"><span>Name</span><span>Date</span></div>
      <ol>${e.prompts.map((p, k) => `<li>${esc(p)}${m.choice === k ? " <b>(chosen)</b>" : ""}</li>`).join("")}</ol>
      <h2>Marking</h2><p>Circle one box in each row and add up the numbers. 18 to 20 is an A, 15 to 17 a B, 11 to 14 a C. Below that, it goes back for another draft.</p>
      <table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr>${course.marking.map((r) => `<tr><th>${esc(r.name)}</th>${r.levels.map((l) => `<td>${esc(l)}</td>`).join("")}</tr>`).join("")}</table>
      <h3>One thing done well</h3><div class="rule"></div><div class="rule"></div><h3>One thing to fix</h3><div class="rule"></div><div class="rule"></div>`);
  }
  window.addEventListener("afterprint", () => document.body.classList.remove("sheet-only"));

  $("years").addEventListener("click", (e) => {
    const b = e.target.closest("[data-grade]");
    if (!b) return;
    grade = b.dataset.grade; me().grade = grade; save(); query = ""; $("q").value = "";
    syncUrl(); draw();
    $("shelf").scrollLeft = 0;
    $("years").querySelector(`[data-grade="${grade}"]`).focus({ preventScroll: true });
  });

  $("shelf").addEventListener("click", (e) => {
    const s = e.target.closest("[data-go]");
    if (!s) return;
    if (location.hash === "#" + s.dataset.go) route(); else location.hash = s.dataset.go;
  });

  document.addEventListener("click", (e) => {
    const play = e.target.closest("[data-play]");
    if (play) {
      const row = play.closest("li"), open = row.querySelector(".player");
      if (open) { open.remove(); play.textContent = "Listen"; play.setAttribute("aria-expanded", "false"); return; }
      const box = document.createElement("div");
      box.className = "player";
      box.innerHTML = `<iframe src="https://archive.org/embed/${encodeURIComponent(play.dataset.play)}?playlist=1&list_height=150" title="Recording of ${esc(play.dataset.title)}" allow="autoplay; fullscreen"></iframe>
        <a href="${esc(play.dataset.url)}" target="_blank" rel="noopener">Download it, or see the recording's own page</a>`;
      row.appendChild(box);
      play.textContent = "Close player"; play.setAttribute("aria-expanded", "true");
      return;
    }
    const b = e.target.closest("button");
    if (!b) return;
    const d = b.dataset;
    if (d.print) printSheet(d.print);
    if (d.printGuide) printGuide(d.printGuide);
    if (d.printEssay) printEssay(Number(d.printEssay));
    if (d.week) goWeek(Number(d.week));
    if (d.do === "print-record") printOut(`<h1>Record of work</h1>${recordHtml().replace(/h4>/g, "h3>").replace(/<(\/?)h3>/, "<$1h2>")}`);
    if (d.do === "add") { family.students.push(fresh("")); family.now = family.students.length - 1; me().grade = grade; save(); draw(); $("student").focus(); }
    if (d.do === "backup") {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(family, null, 2)], { type: "application/json" }));
      a.download = "great-books-record.json"; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }
  });

  function goWeek(n) {
    me().week[grade] = n; me().grade = grade; save(); drawShelf(); drawWeek();
    $("main").focus({ preventScroll: true }); $("main").scrollIntoView();
  }
  function switchTo(i) { family.now = i; grade = me().grade; save(); syncUrl(); draw(); }

  document.addEventListener("change", (e) => {
    const t = e.target, d = t.dataset;
    if (d.done) {
      setDone(d.done, t.checked); save(); drawShelf();
      if (!query) { const total = curriculumData[grade].books, n = total.filter((b) => isDone(b.id)).length; $("status").textContent = `${n} of ${total.length} read`; }
    }
    if (d.tick) {
      const n = weekNow(), w = calendar[grade].weeks[n];
      ticks(n)[d.tick] = t.checked;
      if (d.tick === "read" && w) setDone(w.book.id, weekNumbers(w.book.week).every((k) => ticks(k).read));
      save(); drawShelf();
    }
    if (d.choice) { mark(Number(d.essay)).choice = Number(d.choice); save(); }
    if (d.mark) { const m = mark(Number(d.essay)); m.marks[Number(d.mark)] = t.value; save(); $("total-" + d.essay).textContent = scoreLine(m); }
    if (t.id === "jump") goWeek(Number(t.value));
    if (t.id === "who" || t.id === "who2") switchTo(Number(t.value));
    if (t.id === "restore" && t.files[0]) {
      t.files[0].text().then((x) => {
        const f = JSON.parse(x);
        if (!Array.isArray(f.students) || !f.students.length) throw new Error("not a backup");
        family = tidy(f); grade = me().grade; save(); draw(); $("record-status").textContent = "Backup restored.";
      }).catch(() => { $("record-status").textContent = "That file is not a backup from this site. Choose the file named great-books-record.json."; });
    }
  });
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "student") { me().name = t.value; save(); $("paper").innerHTML = recordHtml(); }
    if (t.id === "credit") { me().credit[grade] = t.value; save(); $("paper").innerHTML = recordHtml(); }
    if ("note" in t.dataset) { mark(Number(t.dataset.essay)).note = t.value; save(); }
  });

  let timer;
  $("q").value = query;
  $("q").addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => { query = $("q").value.trim(); syncUrl(); drawList(); }, 150);
  });

  route();
})();
