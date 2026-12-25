/* ================= SecLadder v2 — practice-first UI ================= */
"use strict";

/* ---------- state ---------- */
const SKEY = "secladder-v2";
const LKEY = "secladder-labs-v1";
let S = load();
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(SKEY));
    if (s && typeof s === "object") return Object.assign(defaults(), s);
  } catch (e) {}
  return defaults();
}
function defaults() {
  return { done: {}, challenges: {}, finalExams: [], projects: {}, last: "", badges: [], streak: { last: "", count: 0 } };
}
function save() {
  try { localStorage.setItem(SKEY, JSON.stringify(S)); } catch (e) {}
}
function loadLabsState() {
  try {
    const raw = JSON.parse(localStorage.getItem(LKEY));
    if (raw && typeof raw === "object" && raw.completed) return raw;
  } catch (e) {}
  return { completed: {} };
}
function completedLabsCount() {
  return Object.keys(loadLabsState().completed || {}).length;
}

/* ---------- index ---------- */
const FLAT = {};
let TOTAL_SUBS = 0, TOTAL_UNITS = 0;
(function flatten() {
  SEC_LEVELS.forEach((lv) =>
    lv.modules.forEach((m) => {
      m.subs.forEach((s) => { FLAT[m.id + "/" + s.id] = { lv, m, s }; });
      TOTAL_SUBS += m.subs.length;
      TOTAL_UNITS += m.subs.length + 1;
    })
  );
})();

/* ---------- helpers ---------- */
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function findMod(mid) {
  for (const lv of SEC_LEVELS) for (const m of lv.modules) if (m.id === mid) return { lv, m };
  return null;
}
function doneCount() { return Object.keys(S.done).length; }
function modProgress(m) {
  const total = m.subs.length + 1;
  const done = m.subs.filter((s) => S.done[m.id + "/" + s.id]).length + (S.challenges[m.id]?.passed ? 1 : 0);
  return { done, total, pct: Math.round((done / total) * 100) };
}
function levelProgress(lv) {
  const total = lv.modules.reduce((a, m) => a + m.subs.length + 1, 0);
  const done = lv.modules.reduce((a, m) => a + modProgress(m).done, 0);
  return { done, total };
}
function shuffle(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i]; copy[i] = copy[j]; copy[j] = tmp;
  }
  return copy;
}
function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
}

/* ---------- streak (kept quiet, progress tab only) ---------- */
function touchStreak() {
  const today = new Date().toISOString().slice(0, 10);
  if (S.streak.last === today) return;
  const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  S.streak.count = S.streak.last === y ? S.streak.count + 1 : 1;
  S.streak.last = today;
  save();
}

/* ---------- badges (progress tab) ---------- */
const BADGE_DEFS = [
  ["first-lesson", "First artifact read", "baseline", "Complete one lesson"],
  ["ten-lessons", "Ten down", "10 lessons", "Complete 10 lessons"],
  ["forty-lessons", "Deep practice", "40 lessons", "Complete 40 lessons"],
  ["all-lessons", "Full curriculum", "every lesson", "Complete every lesson"],
  ["first-mod", "Module closed", "challenge 01", "Pass a module assessment"],
  ["six-mods", "Six closed", "challenge 06", "Pass 6 module assessments"],
  ["all-mods", "All modules closed", "challenge all", "Pass every module assessment"],
  ["secplus", "Security+ ready", "sy0-701", "Close every Security+ module"],
  ["secplus-exam", "Final exam passed", "sy0-701 75%+", "Pass the 50-question Security+ final assessment"],
  ["perfectionist", "Clean sweeps", "10 perfect", "Ace 10 checks with perfect scores"],
  ["streak7", "Consistent", "7 days", "Practice 7 days in a row"],
];
function award(id) {
  if (S.badges.includes(id)) return;
  S.badges.push(id); save();
  const b = BADGE_DEFS.find((x) => x[0] === id);
  if (b) toast("Milestone: " + b[1]);
}
function checkBadges() {
  const n = doneCount();
  const mods = Object.values(S.challenges).filter((c) => c.passed).length;
  if (n >= 1) award("first-lesson");
  if (n >= 10) award("ten-lessons");
  if (n >= 40) award("forty-lessons");
  if (n >= TOTAL_SUBS) award("all-lessons");
  if (mods >= 1) award("first-mod");
  if (mods >= 6) award("six-mods");
  if (mods >= SEC_LEVELS.reduce((a, lv) => a + lv.modules.length, 0)) award("all-mods");
  const sp = SEC_LEVELS.find((lv) => lv.id === "secplus");
  if (sp && sp.modules.every((m) => S.challenges[m.id]?.passed)) award("secplus");
  if ((S.finalExams || []).some((e) => e.passed)) award("secplus-exam");
  const perfects = Object.values(S.done).filter((v) => v.total && v.score === v.total).length
    + Object.values(S.challenges).filter((v) => v.total && v.score === v.total).length;
  if (perfects >= 10) award("perfectionist");
  if (S.streak.count >= 7) award("streak7");
}

/* ---------- fx ---------- */
function toast(msg, ms = 2400) {
  const box = document.getElementById("toast-box");
  const t = document.createElement("div");
  t.className = "toast"; t.textContent = msg;
  box.appendChild(t);
  setTimeout(() => t.remove(), ms);
}

/* ---------- hud ---------- */
function renderHUD() {
  document.getElementById("done-label").textContent = doneCount() + " / " + TOTAL_SUBS + " completed";
  document.getElementById("done-fill").style.width = Math.round((doneCount() / TOTAL_SUBS) * 100) + "%";
}

/* ---------- artifact renderer (interactive terminal / highlights) ---------- */
function splitArtifactLines(html) {
  const rawLines = String(html || "").replace(/\r\n/g, "\n").split("\n");
  const openStack = [];
  return rawLines.map((line) => {
    const prefix = openStack.join("");
    const tagRe = /<\/?span\b[^>]*>/gi;
    let m;
    while ((m = tagRe.exec(line)) !== null) {
      if (m[0].toLowerCase().startsWith("</")) openStack.pop();
      else openStack.push(m[0]);
    }
    const suffix = "</span>".repeat(openStack.length);
    return prefix + line + suffix;
  });
}

function artifactHTML(a) {
  if (!a) return "";
  const lines = splitArtifactLines(a.body);
  let keyIdx = 0;
  const rows = lines.map((lineHtml, idx) => {
    const isErr = /class="[^"]*\berr\b/.test(lineHtml);
    const isHl = /class="[^"]*\bhl\b/.test(lineHtml);
    const isKw = /class="[^"]*\bkw\b/.test(lineHtml);
    const isKey = isErr || isHl || isKw;
    const kAttr = isKey ? ` data-key="${++keyIdx}"` : "";
    const kCls = isKey ? ` has-key ${isErr ? "k-err" : isHl ? "k-hl" : "k-kw"}` : "";
    const ln = String(idx + 1).padStart(2, "0");
    return `<div class="art-line${kCls}" data-ln="${idx + 1}"${kAttr}><span class="ln">${ln}</span><span class="lc">${lineHtml || " "}</span></div>`;
  }).join("");

  const hasKeys = keyIdx > 0;
  return `<figure class="artifact" data-keys="${keyIdx}">
    <div class="art-bar">
      <div class="art-meta">
        <span class="art-title">${esc(a.caption || "artifact")}</span>
        ${a.type ? `<span class="art-lang">${esc(a.type)}</span>` : ""}
      </div>
      <div class="art-tools">
        ${hasKeys ? `
          <button type="button" class="art-btn" data-act="hunt" title="Mask highlights and click to spot key lines">Hunt</button>
          <button type="button" class="art-btn" data-act="focus" title="Dim surrounding lines to focus on indicators">Focus</button>
          <span class="art-step">
            <button type="button" class="art-btn icon" data-act="prev" title="Previous highlighted line">&lt;</button>
            <span class="art-counter" data-role="counter">0/${keyIdx}</span>
            <button type="button" class="art-btn icon" data-act="next" title="Next highlighted line">&gt;</button>
          </span>
        ` : ""}
        <button type="button" class="art-btn" data-act="copy" title="Copy raw artifact text">Copy</button>
      </div>
    </div>
    ${hasKeys ? `<div class="art-hunt-bar" hidden>
      <span class="hunt-msg" data-role="hunt-msg">Click the ${keyIdx} key ${keyIdx === 1 ? "line" : "lines"} in this artifact.</span>
      <div class="hunt-right">
        <span class="hunt-score" data-role="hunt-score">0/${keyIdx} spotted</span>
        <button type="button" class="art-btn" data-act="reveal">Reveal</button>
      </div>
    </div>` : ""}
    <pre class="art-code">${rows}</pre>
    ${a.notes ? `<figcaption class="art-notes">${a.notes}</figcaption>` : ""}
  </figure>`;
}

function initArtifacts(root) {
  root.querySelectorAll(".artifact").forEach((fig) => {
    const totalKeys = +(fig.dataset.keys || 0);
    const lines = Array.from(fig.querySelectorAll(".art-line"));
    const keyLines = lines.filter((el) => el.dataset.key);
    const huntBar = fig.querySelector(".art-hunt-bar");
    const huntMsg = fig.querySelector('[data-role="hunt-msg"]');
    const huntScore = fig.querySelector('[data-role="hunt-score"]');
    const counter = fig.querySelector('[data-role="counter"]');
    const notes = fig.querySelector(".art-notes");
    const btnHunt = fig.querySelector('[data-act="hunt"]');
    const btnFocus = fig.querySelector('[data-act="focus"]');
    const btnCopy = fig.querySelector('[data-act="copy"]');
    const btnPrev = fig.querySelector('[data-act="prev"]');
    const btnNext = fig.querySelector('[data-act="next"]');
    const btnReveal = fig.querySelector('[data-act="reveal"]');

    let stepPos = -1;
    let huntActive = false;
    const foundKeys = new Set();

    function setActiveKey(idx) {
      keyLines.forEach((el) => el.classList.remove("active-key"));
      if (idx < 0 || idx >= keyLines.length) {
        stepPos = -1;
        if (counter) counter.textContent = "0/" + totalKeys;
        return;
      }
      stepPos = idx;
      const target = keyLines[idx];
      target.classList.add("active-key");
      target.scrollIntoView({ behavior: "smooth", block: "nearest" });
      if (counter) counter.textContent = (idx + 1) + "/" + totalKeys;
    }

    function updateHuntUI(msg) {
      if (huntScore) huntScore.textContent = foundKeys.size + "/" + totalKeys + " spotted";
      if (huntMsg && msg) huntMsg.textContent = msg;
      if (foundKeys.size === totalKeys && totalKeys > 0) {
        fig.classList.add("hunt-done");
        if (notes) notes.classList.remove("masked");
        if (huntMsg) huntMsg.textContent = "All indicators spotted. Analyst notes unlocked.";
      }
    }

    function toggleHunt(on) {
      huntActive = typeof on === "boolean" ? on : !huntActive;
      fig.classList.toggle("hunt-mode", huntActive);
      fig.classList.remove("hunt-done");
      if (btnHunt) btnHunt.classList.toggle("active", huntActive);
      if (huntBar) huntBar.hidden = !huntActive;
      foundKeys.clear();
      lines.forEach((el) => el.classList.remove("found", "miss", "active-key"));
      if (huntActive) {
        fig.classList.remove("focus-mode");
        if (btnFocus) btnFocus.classList.remove("active");
        if (notes) notes.classList.add("masked");
        setActiveKey(-1);
        updateHuntUI("Click the " + totalKeys + " key " + (totalKeys === 1 ? "line" : "lines") + " in this artifact.");
      } else {
        if (notes) notes.classList.remove("masked");
      }
    }

    lines.forEach((line) => {
      line.addEventListener("click", () => {
        if (huntActive) {
          if (line.dataset.key) {
            line.classList.add("found");
            line.classList.remove("miss");
            foundKeys.add(line.dataset.key);
            updateHuntUI("Line " + line.dataset.ln.padStart(2, "0") + " is a key indicator.");
          } else {
            line.classList.remove("miss");
            void line.offsetWidth;
            line.classList.add("miss");
            updateHuntUI("Line " + line.dataset.ln.padStart(2, "0") + " is surrounding context. Keep scanning.");
          }
          return;
        }
        line.classList.toggle("pinned");
        if (line.dataset.key) {
          const idx = keyLines.indexOf(line);
          if (idx >= 0) setActiveKey(idx);
        }
      });
    });

    if (btnHunt) btnHunt.addEventListener("click", () => toggleHunt());
    if (btnFocus) {
      btnFocus.addEventListener("click", () => {
        if (huntActive) toggleHunt(false);
        const on = fig.classList.toggle("focus-mode");
        btnFocus.classList.toggle("active", on);
      });
    }
    if (btnPrev) {
      btnPrev.addEventListener("click", () => {
        if (huntActive) toggleHunt(false);
        const nextIdx = stepPos <= 0 ? keyLines.length - 1 : stepPos - 1;
        setActiveKey(nextIdx);
      });
    }
    if (btnNext) {
      btnNext.addEventListener("click", () => {
        if (huntActive) toggleHunt(false);
        const nextIdx = (stepPos + 1) % keyLines.length;
        setActiveKey(nextIdx);
      });
    }
    if (btnReveal) {
      btnReveal.addEventListener("click", () => {
        keyLines.forEach((el) => {
          el.classList.add("found");
          foundKeys.add(el.dataset.key);
        });
        updateHuntUI("All indicators revealed.");
      });
    }
    if (btnCopy) {
      btnCopy.addEventListener("click", () => {
        const plain = lines.map((el) => (el.querySelector(".lc")?.textContent || "")).join("\n");
        const done = () => {
          btnCopy.textContent = "Copied";
          btnCopy.classList.add("active");
          setTimeout(() => { btnCopy.textContent = "Copy"; btnCopy.classList.remove("active"); }, 1400);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(plain).then(done).catch(() => {});
        } else {
          const ta = document.createElement("textarea");
          ta.value = plain; document.body.appendChild(ta); ta.select();
          try { document.execCommand("copy"); done(); } catch (e) {}
          ta.remove();
        }
      });
    }
  });
}
function diagramHTML(d) {
  if (!d) return "";
  return `<figure class="diagram">
    ${d.title ? `<div class="dg-title">${esc(d.title)}</div>` : ""}
    ${d.svg}
  </figure>`;
}
function simpleHTML(d) {
  if (!d) return "";
  return `<figure class="diagram simple">
    ${d.title ? `<div class="dg-title">${esc(d.title)}</div>` : ""}
    ${d.svg}
  </figure>`;
}
function puzzleHTML(p) {
  if (!p) return "";
  return `<div class="puzzle">
    <span class="blk-k">Try this first</span>
    <p>${p.q}</p>
    <details><summary>Commit to a guess, then reveal</summary>${p.hint ? `<p class="ph">${p.hint}</p>` : ""}<p>${p.answer}</p></details>
  </div>`;
}
function analogyHTML(a) {
  if (!a) return "";
  return `<div class="analogy">
    <span class="blk-k">Mental model</span>
    <p>${a.model}</p>
    <span class="blk-k warn">Where it breaks</span>
    <p>${a.breaks}</p>
  </div>`;
}
function practiceHTML(p) {
  if (!p) return "";
  return `<div class="practice">
    <span class="blk-k">Practice ramp</span>
    <ol>
      <li><b>Worked example.</b> ${p.worked}</li>
      <li><b>Finish the last step.</b> ${p.step2}${p.step2sol ? `<details><summary>Show solution</summary><p>${p.step2sol}</p></details>` : ""}</li>
      <li><b>Half done, finish it.</b> ${p.step3}${p.step3sol ? `<details><summary>Show solution</summary><p>${p.step3sol}</p></details>` : ""}</li>
      <li><b>On your own.</b> ${p.blank}</li>
    </ol>
  </div>`;
}
function critiqueHTML(c) {
  if (!c) return "";
  return `<div class="critique">
    <span class="blk-k">You are the reviewer</span>
    <p>${c.brief}</p>
    ${c.code ? `<pre class="cr-code">${c.code}</pre>` : ""}
    <details><summary>Reveal the flaw and the fix</summary><p>${c.fix}</p></details>
  </div>`;
}

/* ---------- router ---------- */
const app = document.getElementById("app");
let examTimerId = null;
function clearExamTimer() {
  if (examTimerId) { clearInterval(examTimerId); examTimerId = null; }
}
window.addEventListener("hashchange", route);
function animateView(el) {
  if (!el) return;
  el.classList.remove("view-enter");
  void el.offsetWidth;
  el.classList.add("view-enter");
}
function route() {
  clearExamTimer();
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const navKey = parts[0] === "exam" ? "exam" : parts[0] === "progress" ? "progress" : "home";
  window.scrollTo(0, 0);
  document.querySelectorAll(".topnav a, .mob-nav a").forEach((a) => {
    if (a.dataset.nav) a.classList.toggle("active", a.dataset.nav === navKey);
  });
  if (!parts[0]) renderHome();
  else if (parts[0] === "exam") renderFinalExam();
  else if (parts[0] === "progress") renderProgress();
  else if (parts[0] === "m" && FLAT[parts.slice(1).join("/")]) renderLesson(parts.slice(1).join("/"));
  else if (parts[0] === "m") renderModule(parts[1]);
  else renderHome();
  animateView(app);
}

/* ---------- home ---------- */
function renderHome(initialFilter = "") {
  let contHTML = "";
  if (S.last && FLAT[S.last]) {
    const { m, s } = FLAT[S.last];
    contHTML = `<a class="btn ghost" href="#/m/${m.id}/${s.id}">Resume: ${esc(m.title)} / ${esc(s.title)}</a>`;
  }
  const totalMods = SEC_LEVELS.reduce((a, lv) => a + lv.modules.length, 0);

  app.innerHTML = `
  <section class="hero">
    <div class="kicker">Interactive Cybersecurity Curriculum</div>
    <h1>Learn cybersecurity by reading real logs, configs, and attacks.</h1>
    <p>Move step by step from core fundamentals to CompTIA Security+ (SY0-701) and advanced defense. Each lesson pairs a short, plain-English walkthrough with an interactive real-world artifact and a quick knowledge check. ${totalMods} modules · ${TOTAL_SUBS} lessons · free, local, no account required.</p>
    <div class="hero-actions">
      <button class="btn" onclick="startNext()">Start or resume</button>
      <a class="btn ghost" href="labs.html">Hands-On Labs (${totalMods})</a>
      <a class="btn ghost" href="#/exam">Security+ Final Exam (50 Qs)</a>
      ${contHTML}
    </div>
  </section>
  <div class="controls">
    <input id="search" class="search" type="search" autocomplete="off" placeholder="Search lessons: try firewall, phishing, SQL injection, TLS, IAM, malware" value="${esc(initialFilter)}">
  </div>
  <div id="curriculum"></div>`;

  const searchInput = document.getElementById("search");
  renderCurriculum(initialFilter);
  searchInput.addEventListener("input", (e) => renderCurriculum(e.target.value));
}

function renderCurriculum(filter = "") {
  const cur = document.getElementById("curriculum");
  if (!cur) return;
  const raw = filter.trim();
  const tokens = raw.toLowerCase().split(/\s+/).filter(Boolean);

  if (tokens.length) {
    const hits = [];
    SEC_LEVELS.forEach((lv) => lv.modules.forEach((m) => m.subs.forEach((s) => {
      const hay = (m.title + " " + s.title + " " + (s.tag || "") + " " + (m.skill || "") + " " + (m.blurb || "") + " " + (m.tags || "") + " " + lv.name).toLowerCase();
      if (tokens.every((t) => hay.includes(t))) {
        hits.push(`<div class="sub-row" onclick="location.hash='#/m/${m.id}/${s.id}'">
          <div class="n mono">${esc(m.code || m.title.slice(0, 3).toUpperCase())}</div>
          <div class="t"><b>${hl(s.title, tokens)}</b><span>${hl(m.title, tokens)} · ${esc(lv.name)}</span></div>
          <span class="st">${S.done[m.id + "/" + s.id] ? "done" : s.mins + " min"}</span></div>`);
      }
    })));
    cur.innerHTML = hits.length
      ? `<div class="sub-list">${hits.join("")}</div>`
      : `<div class="no-results">No matches for "${esc(raw)}". Try: firewall, phishing, SQL injection, TLS, IAM, malware</div>`;
    return;
  }

  const bestExam = (S.finalExams || []).reduce((b, e) => (!b || e.pct > b.pct ? e : b), null);
  cur.innerHTML = SEC_LEVELS.map((lv) => {
    const lp = levelProgress(lv);
    const examBanner = lv.id === "secplus" && typeof SEC_FINAL_EXAM !== "undefined"
      ? `<div class="challenge-card exam-cta">
          <div class="cc-main">
            <span class="tag accent">SY0-701 Final Assessment</span>
            <b>CompTIA Security+ Practice Exam (50 Randomized Questions)</b>
            <p class="cc-sub">Draws 50 weighted questions from a ${SEC_FINAL_EXAM.questions.length}-question bank matching official SY0-701 domain percentages (12% / 22% / 18% / 28% / 20%).${bestExam ? ` Best score: ${bestExam.score}/${bestExam.total} (${bestExam.pct}%).` : ""}</p>
          </div>
          <a class="btn" href="#/exam">${bestExam ? "Take new exam" : "Launch final exam"}</a>
        </div>`
      : "";
    return `<section class="level-block">
      <div class="level-head">
        <h2>${esc(lv.name)}</h2>
        <span class="tag">${esc(lv.tag)}</span>
        <span class="level-meta" style="margin-left:auto">${lp.done} / ${lp.total}</span>
      </div>
      <div class="modules">${lv.modules.map((m) => {
        const mp = modProgress(m);
        return `<div class="mod-card" onclick="location.hash='#/m/${m.id}'">
          <div class="mod-top"><span class="mod-code">${esc(m.code || "")}</span>${mp.pct === 100 ? '<span class="done-flag" style="margin-left:auto">complete</span>' : ""}</div>
          <h3>${esc(m.title)}</h3>
          <p>${esc(m.skill || m.blurb || "")}</p>
          <div class="mod-prog"><div class="prog-mini"><i style="width:${mp.pct}%"></i></div><span>${mp.done}/${mp.total}</span></div>
        </div>`;
      }).join("")}</div>
      ${examBanner}
    </section>`;
  }).join("");
}

function hl(text, tokens) {
  const safe = esc(text);
  if (!tokens || !tokens.length) return safe;
  const escaped = tokens
    .filter(Boolean)
    .map((t) => esc(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!escaped.length) return safe;
  const re = new RegExp("(" + escaped.join("|") + ")", "gi");
  return safe.replace(re, "<mark>$1</mark>");
}

function startNext() {
  for (const lv of SEC_LEVELS)
    for (const m of lv.modules) {
      for (const s of m.subs) if (!S.done[m.id + "/" + s.id]) { location.hash = "#/m/" + m.id + "/" + s.id; return; }
      if (!S.challenges[m.id]?.passed) { location.hash = "#/m/" + m.id; return; }
    }
  location.hash = "#/progress";
}

/* ---------- module page ---------- */
function renderModule(mid) {
  const found = findMod(mid);
  if (!found) return renderHome();
  const { lv, m } = found;
  const ch = S.challenges[m.id];
  const labDone = !!loadLabsState().completed[m.id];
  app.innerHTML = `
  <div class="crumbs"><a href="#/">Curriculum</a> / ${esc(lv.name)} / ${esc(m.title)}</div>
  <div class="mod-head">
    <div class="mod-top"><span class="mod-code">${esc(m.code || "")}</span><span class="tag">${esc(lv.tag)}</span></div>
    <h1>${esc(m.title)}</h1>
    <p class="mod-blurb">${esc(m.blurb || "")}</p>
    <div class="skill-line"><span class="sk">Skill practiced</span>${esc(m.skill)}</div>
  </div>
  <div class="sub-list">
    ${m.subs.map((s, i) => {
      const done = !!S.done[m.id + "/" + s.id];
      return `<div class="sub-row ${done ? "ok" : ""}" onclick="location.hash='#/m/${m.id}/${s.id}'">
        <div class="n">${done ? "x" : String(i + 1).padStart(2, "0")}</div>
        <div class="t"><b>${esc(s.title)}</b><span>${esc(s.tag || "")}</span></div>
        <span class="st">${done ? "done" : s.mins + " min"}</span>
      </div>`;
    }).join("")}
  </div>
  <div class="challenge-card lab-cta">
    <div class="cc-main">
      <span class="tag ${labDone ? "accent" : ""}">${labDone ? "Technical lab · completed" : "Hands-on technical lab"}</span>
      <b>${esc(m.title)} interactive terminal lab</b>
      <p class="cc-sub">Practice this topic in a separate interactive terminal workbench with real logs, configs, and 3 guided technical investigation tasks.</p>
    </div>
    <a class="btn ${labDone ? "ghost" : ""}" href="labs.html?mod=${encodeURIComponent(m.id)}">${labDone ? "Re-open lab" : "Launch lab"}</a>
  </div>
  <div class="challenge-card">
    <div class="cc-main">
      <span class="tag accent">Module check</span>
      <b>${esc(m.title)} assessment</b>
      <p class="cc-sub">5 mixed questions from this module. Score 4/5 to close it out. ${ch && !ch.passed ? `Last attempt: ${ch.score}/${ch.total}.` : ""}</p>
    </div>
    <button class="btn ${ch?.passed ? "ghost" : ""}" onclick="startChallenge('${m.id}')">${ch?.passed ? "Re-run" : "Run assessment"}</button>
  </div>`;
}

/* ---------- lesson ---------- */
function renderLesson(key) {
  const { lv, m, s } = FLAT[key];
  S.last = key; save(); touchStreak();
  const done = S.done[key];
  app.innerHTML = `
  <div class="crumbs"><a href="#/">Curriculum</a> / <a href="#/m/${m.id}">${esc(m.title)}</a> / ${esc(s.title)}</div>
  <article class="lesson">
    <h1>${esc(s.title)}</h1>
    <div class="lesson-meta-bar">
      <p class="lede" style="margin:0">${esc(m.title)} · ${s.mins} min${done ? ` · completed ${done.score}/${done.total}` : ""}</p>
      <a class="lab-inline-link mono" href="labs.html?mod=${encodeURIComponent(m.id)}">Open hands-on lab &rarr;</a>
    </div>
    ${puzzleHTML(s.puzzle)}
    <div class="intro">${s.intro}</div>
    ${analogyHTML(s.analogy)}
    ${s.explain || ""}
    ${simpleHTML(s.simple)}
    ${artifactHTML(s.artifact)}
    ${diagramHTML(s.diagram)}
    ${s.notes || ""}
    ${practiceHTML(s.practice)}
    ${critiqueHTML(s.critique)}
    <div class="recall"><span class="rc">Recall</span>${s.recall}</div>
  </article>
  <section class="quiz" id="quiz">
    <div class="quiz-head"><h3>Knowledge check</h3></div>
    <p class="sub">${s.quiz.length} questions. Answers reference the artifact above.</p>
    <div id="q-body"></div>
  </section>`;
  initArtifacts(app);
  buildQuiz("q-body", key, s.quiz, {
    onFinish: (score, total) => {
      S.done[key] = { score, total, ts: Date.now() };
      save(); touchStreak(); checkBadges(); renderHUD();
      if (score === total) toast("Clean sweep: " + score + "/" + total);
      return null;
    },
    nextURL: "#/m/" + m.id,
    nextLabel: "Back to module",
  });
}

/* ---------- challenge ---------- */
function startChallenge(mid) {
  const found = findMod(mid);
  if (!found) return;
  const { m } = found;
  const existing = document.getElementById("c-quiz");
  if (existing) existing.remove();
  const holder = document.createElement("div");
  holder.innerHTML = `<section class="quiz" id="c-quiz" style="margin-top:18px">
    <div class="quiz-head"><h3>Assessment: ${esc(m.title)}</h3></div>
    <p class="sub">5 questions. Pass at 4/5 to complete the module.</p>
    <div id="cq-body"></div></section>`;
  const section = holder.firstElementChild;
  app.appendChild(section);
  section.scrollIntoView({ behavior: "smooth" });
  buildQuiz("cq-body", mid, m.challenge, {
    passAt: m.passMark || 4,
    onFinish: (score, total) => {
      const passed = score >= (m.passMark || 4);
      const prev = S.challenges[mid];
      const firstPass = passed && !(prev && prev.passed);
      S.challenges[mid] = { score, total, passed, ts: Date.now() };
      save(); touchStreak(); checkBadges();
      if (passed && firstPass) toast("Module complete: " + m.title);
      if (passed) setTimeout(() => { if (location.hash === "#/m/" + mid) renderModule(mid); }, 1200);
      return null;
    },
  });
}

/* ---------- quiz engine ---------- */
function buildQuiz(mountId, key, questions, { onFinish, nextURL, nextLabel, passAt } = {}) {
  const body = document.getElementById(mountId);
  const L = ["A", "B", "C", "D", "E"];
  let answered = 0, score = 0, stopped = false;
  body.innerHTML = questions.map((q, qi) => `
    <div class="q" data-qi="${qi}">
      <div class="qt">${qi + 1}. ${q.q}</div>
      ${q.ctx ? `<div class="qctx">${q.ctx}</div>` : ""}
      <div class="opts">${q.o.map((o, oi) =>
        `<button class="opt" data-qi="${qi}" data-oi="${oi}"><span class="letter">${L[oi]}</span><span>${o}</span></button>`
      ).join("")}</div>
      <div class="why" id="${mountId}-why-${qi}"></div>
    </div>`).join("") +
    `<div class="quiz-actions" id="qa-${mountId}"></div>`;

  body.querySelectorAll(".opt").forEach((btn) =>
    btn.addEventListener("click", () => {
      if (stopped) return;
      const qi = +btn.dataset.qi, oi = +btn.dataset.oi;
      const q = questions[qi];
      const wrap = body.querySelector(`.q[data-qi="${qi}"]`);
      if (wrap.dataset.answered) return;
      wrap.dataset.answered = "1";
      answered++;
      const opts = wrap.querySelectorAll(".opt");
      opts.forEach((b) => (b.disabled = true));
      if (oi === q.a) { score++; btn.classList.add("correct"); }
      else { btn.classList.add("wrong"); opts[q.a].classList.add("correct"); }
      const whyEl = wrap.querySelector(".why");
      let html = `<b>${q.o[q.a]}</b>: ${q.why}`;
      if (oi !== q.a && q.d && q.d[oi]) html += `<div class="dnote">${q.d[oi]}</div>`;
      whyEl.innerHTML = html;
      whyEl.classList.add("show");
      if (answered === questions.length) finish();
    })
  );
  function finish() {
    stopped = true;
    const total = questions.length;
    const passed = passAt ? score >= passAt : true;
    onFinish && onFinish(score, total);
    const qa = document.getElementById("qa-" + mountId);
    qa.innerHTML = `
      <span class="score-line ${passed ? "" : "fail"}">${score}/${total} ${score === total ? "all correct" : passed ? "passed" : "below pass mark"}</span>
      ${!passed ? `<button class="btn small ghost" onclick="retryQuiz('${mountId}','${key}')">Retry</button>` : ""}
      ${nextURL ? `<a class="btn small ghost" href="${nextURL}">${esc(nextLabel || "Next")}</a>` : ""}`;
  }
  window.retryQuiz = (mid, k) => {
    if (document.getElementById("c-quiz")) startChallenge(k);
    else renderLesson(k);
  };
}

/* ---------- Security+ SY0-701 Final Assessment (50 randomized questions) ---------- */
function drawExamQuestions() {
  const bank = SEC_FINAL_EXAM.questions;
  const picked = [];
  SEC_FINAL_EXAM.domains.forEach((dom) => {
    const pool = shuffle(bank.filter((q) => q.d === dom.id));
    pool.slice(0, dom.count).forEach((q) => {
      const indexed = q.o.map((text, idx) => ({ text, correct: idx === q.a }));
      const mixed = shuffle(indexed);
      picked.push({
        d: q.d,
        obj: q.obj,
        q: q.q,
        ctx: q.ctx || "",
        o: mixed.map((x) => x.text),
        a: mixed.findIndex((x) => x.correct),
        why: q.why
      });
    });
  });
  return shuffle(picked);
}

function renderFinalExam() {
  clearExamTimer();
  if (typeof SEC_FINAL_EXAM === "undefined") {
    app.innerHTML = `<div class="no-results">Final exam bank failed to load.</div>`;
    return;
  }
  const history = S.finalExams || [];
  const best = history.reduce((b, e) => (!b || e.pct > b.pct ? e : b), null);
  const bankCounts = {};
  SEC_FINAL_EXAM.domains.forEach((dom) => {
    bankCounts[dom.id] = SEC_FINAL_EXAM.questions.filter((q) => q.d === dom.id).length;
  });

  let timedMode = true;

  app.innerHTML = `
  <div class="crumbs"><a href="#/">Curriculum</a> / Security+ Final Exam</div>
  <section class="hero exam-brief">
    <div class="kicker">CompTIA Security+ (SY0-701) Practice Assessment</div>
    <h1>50-Question Randomized Final Exam</h1>
    <p>Every attempt draws 50 fresh questions from a ${SEC_FINAL_EXAM.questions.length}-question bank and randomizes both question order and answer choices. Question counts strictly follow the official SY0-701 domain weights. Score ${SEC_FINAL_EXAM.passPct}% (38/50) or higher to pass.</p>
    <div class="exam-mode-row">
      <button type="button" class="art-btn active" id="mode-timed">Timed (${SEC_FINAL_EXAM.timedMinutes} min)</button>
      <button type="button" class="art-btn" id="mode-untimed">Untimed (practice)</button>
    </div>
    <div class="hero-actions">
      <button type="button" class="btn" id="start-exam-btn">Start 50-question assessment</button>
      <a class="btn ghost" href="#/">Back to curriculum</a>
    </div>
  </section>

  ${history.length ? `
  <div class="stat-row">
    <div class="stat"><b>${history.length}</b><span>Attempts</span></div>
    <div class="stat"><b>${best.score}/${best.total}</b><span>Best score</span></div>
    <div class="stat"><b>${best.pct}%</b><span>Best accuracy</span></div>
    <div class="stat"><b>${history.filter((e) => e.passed).length}</b><span>Passed (75%+)</span></div>
  </div>` : ""}

  <div class="sec-h">Official SY0-701 Domain Blueprint</div>
  <div class="exam-blueprint">
    <div class="bp-row bp-head mono">
      <span>Domain</span>
      <span>Weight</span>
      <span>Per Exam</span>
      <span>Question Bank</span>
    </div>
    ${SEC_FINAL_EXAM.domains.map((dom) => `
      <div class="bp-row">
        <span><b class="mono accent-txt">${esc(dom.id)}</b> ${esc(dom.name)}</span>
        <span class="mono">${dom.pct}%</span>
        <span class="mono">${dom.count} / 50</span>
        <span class="mono muted-txt">${bankCounts[dom.id]} ready</span>
      </div>`).join("")}
    <div class="bp-row bp-total mono">
      <span>Total</span>
      <span>100%</span>
      <span>50 / 50</span>
      <span>${SEC_FINAL_EXAM.questions.length} ready</span>
    </div>
  </div>`;

  const btnTimed = document.getElementById("mode-timed");
  const btnUntimed = document.getElementById("mode-untimed");
  btnTimed.addEventListener("click", () => {
    timedMode = true;
    btnTimed.classList.add("active");
    btnUntimed.classList.remove("active");
  });
  btnUntimed.addEventListener("click", () => {
    timedMode = false;
    btnUntimed.classList.add("active");
    btnTimed.classList.remove("active");
  });
  document.getElementById("start-exam-btn").addEventListener("click", () => runExamSession(timedMode));
}

function runExamSession(timedMode) {
  clearExamTimer();
  const questions = drawExamQuestions();
  const answers = new Array(questions.length).fill(null);
  const flagged = new Set();
  const L = ["A", "B", "C", "D"];
  let current = 0;
  const startedAt = Date.now();
  let remainingSec = SEC_FINAL_EXAM.timedMinutes * 60;

  app.innerHTML = `
  <div class="exam-bar">
    <div class="exam-bar-left">
      <span class="tag accent">SY0-701 Final Exam</span>
      <span class="mono exam-stat" id="ex-answered">0 / ${questions.length} answered</span>
      <span class="mono exam-stat muted-txt" id="ex-flagged">0 flagged</span>
    </div>
    <div class="exam-bar-right">
      <span class="mono exam-timer" id="ex-timer">${timedMode ? fmtTime(remainingSec) : "Untimed"}</span>
      <button type="button" class="btn small" id="ex-submit">Submit exam</button>
    </div>
  </div>

  <div class="exam-nav-wrap">
    <div class="exam-nav" id="ex-nav"></div>
  </div>

  <section class="quiz exam-stage" id="ex-stage"></section>`;

  const answeredEl = document.getElementById("ex-answered");
  const flaggedEl = document.getElementById("ex-flagged");
  const timerEl = document.getElementById("ex-timer");
  const navEl = document.getElementById("ex-nav");
  const stageEl = document.getElementById("ex-stage");

  if (timedMode) {
    examTimerId = setInterval(() => {
      remainingSec--;
      if (timerEl) {
        timerEl.textContent = fmtTime(remainingSec);
        timerEl.classList.toggle("warn", remainingSec <= 300);
      }
      if (remainingSec <= 0) {
        clearExamTimer();
        toast("Time expired. Submitting exam.");
        gradeExam();
      }
    }, 1000);
  }

  function updateBar() {
    const count = answers.filter((x) => x !== null).length;
    answeredEl.textContent = count + " / " + questions.length + " answered";
    flaggedEl.textContent = flagged.size + " flagged";
  }

  function renderNav() {
    navEl.innerHTML = questions.map((_, i) => {
      const cls = [
        "ex-dot",
        i === current ? "cur" : "",
        answers[i] !== null ? "ans" : "",
        flagged.has(i) ? "flg" : ""
      ].filter(Boolean).join(" ");
      return `<button type="button" class="${cls}" data-i="${i}">${i + 1}</button>`;
    }).join("");
    navEl.querySelectorAll(".ex-dot").forEach((b) => {
      b.addEventListener("click", () => {
        current = +b.dataset.i;
        renderQuestion();
      });
    });
    const curDot = navEl.querySelector(".ex-dot.cur");
    if (curDot && window.innerWidth <= 680) {
      curDot.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }

  function renderQuestion() {
    const q = questions[current];
    const dom = SEC_FINAL_EXAM.domains.find((d) => d.id === q.d);
    const isFlagged = flagged.has(current);
    stageEl.innerHTML = `
      <div class="exam-q-meta">
        <span class="tag">Question ${current + 1} of ${questions.length}</span>
        <span class="tag">${esc(q.d)} ${dom ? esc(dom.name) : ""} · Obj ${esc(q.obj)}</span>
        <button type="button" class="art-btn ${isFlagged ? "active" : ""}" id="ex-flag-btn" style="margin-left:auto">${isFlagged ? "Flagged" : "Flag for review"}</button>
      </div>
      <div class="q exam-q">
        <div class="qt">${current + 1}. ${esc(q.q)}</div>
        ${q.ctx ? `<div class="qctx">${esc(q.ctx)}</div>` : ""}
        <div class="opts">
          ${q.o.map((opt, oi) => `
            <button type="button" class="opt ${answers[current] === oi ? "selected" : ""}" data-oi="${oi}">
              <span class="letter">${L[oi]}</span><span>${esc(opt)}</span>
            </button>`).join("")}
        </div>
      </div>
      <div class="exam-foot">
        <button type="button" class="btn small ghost" id="ex-prev" ${current === 0 ? "disabled" : ""}>Previous</button>
        <span class="mono muted-txt" style="font-size:.78rem">${answers[current] !== null ? "Selected " + L[answers[current]] : "Select an answer"}</span>
        ${current < questions.length - 1
          ? `<button type="button" class="btn small" id="ex-next">Next question</button>`
          : `<button type="button" class="btn small" id="ex-finish">Review &amp; submit</button>`}
      </div>`;

    stageEl.querySelectorAll(".opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        answers[current] = +btn.dataset.oi;
        updateBar();
        renderQuestion();
      });
    });

    document.getElementById("ex-flag-btn").addEventListener("click", () => {
      if (flagged.has(current)) flagged.delete(current);
      else flagged.add(current);
      updateBar();
      renderQuestion();
    });

    const prevBtn = document.getElementById("ex-prev");
    if (prevBtn) prevBtn.addEventListener("click", () => { if (current > 0) { current--; renderQuestion(); } });
    const nextBtn = document.getElementById("ex-next");
    if (nextBtn) nextBtn.addEventListener("click", () => { if (current < questions.length - 1) { current++; renderQuestion(); } });
    const finBtn = document.getElementById("ex-finish");
    if (finBtn) finBtn.addEventListener("click", confirmSubmit);

    renderNav();
  }

  function confirmSubmit() {
    const unanswered = answers.filter((x) => x === null).length;
    if (unanswered > 0) {
      if (!confirm(`You still have ${unanswered} unanswered question${unanswered === 1 ? "" : "s"}. Submit the exam now?`)) return;
    }
    gradeExam();
  }

  function gradeExam() {
    clearExamTimer();
    const elapsedSec = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    let score = 0;
    const byDomain = {};
    SEC_FINAL_EXAM.domains.forEach((d) => { byDomain[d.id] = { correct: 0, total: 0 }; });
    questions.forEach((q, i) => {
      byDomain[q.d].total++;
      if (answers[i] === q.a) {
        score++;
        byDomain[q.d].correct++;
      }
    });
    const total = questions.length;
    const pct = Math.round((score / total) * 100);
    const passed = pct >= SEC_FINAL_EXAM.passPct;
    const record = { score, total, pct, passed, elapsedSec, ts: Date.now(), byDomain };
    if (!Array.isArray(S.finalExams)) S.finalExams = [];
    S.finalExams.push(record);
    save(); touchStreak(); checkBadges();
    renderExamResults(questions, answers, flagged, record, timedMode);
  }

  document.getElementById("ex-submit").addEventListener("click", confirmSubmit);
  updateBar();
  renderQuestion();
}

function renderExamResults(questions, answers, flagged, record, timedMode) {
  window.scrollTo(0, 0);
  const L = ["A", "B", "C", "D"];
  const missedCount = questions.filter((q, i) => answers[i] !== q.a).length;
  let reviewFilter = missedCount > 0 ? "missed" : "all";

  app.innerHTML = `
  <div class="crumbs"><a href="#/">Curriculum</a> / <a href="#/exam">Final Exam</a> / Results</div>
  <section class="hero exam-result-hero">
    <div class="kicker">${record.passed ? "Assessment Passed" : "Keep Practicing"} · SY0-701</div>
    <h1>${record.score} / ${record.total} (${record.pct}%)</h1>
    <p>${record.passed
      ? `You cleared the ${SEC_FINAL_EXAM.passPct}% pass mark in ${fmtTime(record.elapsedSec)}. Review any missed or flagged items below, or start a new randomized set.`
      : `Pass mark is ${SEC_FINAL_EXAM.passPct}% (38/50). Use the domain breakdown below to see which Security+ topics need another pass.`}</p>
    <div class="hero-actions">
      <button type="button" class="btn" id="ex-retake">Take new randomized exam</button>
      <a class="btn ghost" href="#/exam">Exam settings</a>
      <a class="btn ghost" href="#/">Back to curriculum</a>
    </div>
  </section>

  <div class="sec-h">Score by SY0-701 Domain</div>
  <div class="exam-domains">
    ${SEC_FINAL_EXAM.domains.map((dom) => {
      const st = record.byDomain[dom.id] || { correct: 0, total: dom.count };
      const dpct = st.total ? Math.round((st.correct / st.total) * 100) : 0;
      return `<div class="dom-row">
        <div class="dom-head">
          <span><b class="mono accent-txt">${esc(dom.id)}</b> ${esc(dom.name)} <span class="mono muted-txt">(${dom.pct}%)</span></span>
          <span class="mono ${dpct >= SEC_FINAL_EXAM.passPct ? "accent-txt" : "warn-txt"}">${st.correct}/${st.total} (${dpct}%)</span>
        </div>
        <div class="prog-mini"><i style="width:${dpct}%"></i></div>
      </div>`;
    }).join("")}
  </div>

  <div class="sec-h">Question Review</div>
  <div class="exam-review-filters" id="ex-rev-filters">
    <button type="button" class="art-btn ${reviewFilter === "all" ? "active" : ""}" data-f="all">All (${questions.length})</button>
    <button type="button" class="art-btn ${reviewFilter === "missed" ? "active" : ""}" data-f="missed">Missed (${missedCount})</button>
    <button type="button" class="art-btn ${reviewFilter === "flagged" ? "active" : ""}" data-f="flagged">Flagged (${flagged.size})</button>
  </div>
  <div class="quiz" id="ex-rev-list"></div>`;

  const listEl = document.getElementById("ex-rev-list");
  function renderReviewList() {
    const items = questions
      .map((q, i) => ({ q, i, picked: answers[i], ok: answers[i] === q.a, flg: flagged.has(i) }))
      .filter((x) => reviewFilter === "all" || (reviewFilter === "missed" && !x.ok) || (reviewFilter === "flagged" && x.flg));

    if (!items.length) {
      listEl.innerHTML = `<div class="no-results">No questions match this filter.</div>`;
      return;
    }
    listEl.innerHTML = items.map(({ q, i, picked, ok, flg }) => `
      <div class="q">
        <div class="exam-q-meta">
          <span class="tag ${ok ? "accent" : ""}">${ok ? "Correct" : picked === null ? "Unanswered" : "Missed"}</span>
          <span class="tag">Domain ${esc(q.d)} · Obj ${esc(q.obj)}</span>
          ${flg ? `<span class="tag">Flagged</span>` : ""}
        </div>
        <div class="qt">${i + 1}. ${esc(q.q)}</div>
        ${q.ctx ? `<div class="qctx">${esc(q.ctx)}</div>` : ""}
        <div class="opts">
          ${q.o.map((opt, oi) => {
            let cls = "opt";
            if (oi === q.a) cls += " correct";
            else if (oi === picked) cls += " wrong";
            return `<div class="${cls}"><span class="letter">${L[oi]}</span><span>${esc(opt)}</span></div>`;
          }).join("")}
        </div>
        <div class="why show"><b>${L[q.a]}. ${esc(q.o[q.a])}</b>: ${esc(q.why)}</div>
      </div>`).join("");
  }

  document.getElementById("ex-rev-filters").querySelectorAll(".art-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      reviewFilter = btn.dataset.f;
      document.querySelectorAll("#ex-rev-filters .art-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderReviewList();
    });
  });
  document.getElementById("ex-retake").addEventListener("click", () => runExamSession(timedMode));
  renderReviewList();
}

/* ---------- portfolio capstone projects (real-world resume builds) ---------- */
const PORTFOLIO_PROJECTS = [
  {
    id: "soc-siem",
    code: "CAP-01",
    role: "Junior SOC Analyst / Detection Engineer",
    title: "Home SOC & SIEM Detection Lab",
    tools: ["Wazuh SIEM", "Ubuntu Server", "Windows VM", "Sysmon", "Atomic Red Team"],
    summary: "Stand up a real SIEM and endpoint telemetry pipeline on your own machine, simulate benign attack techniques, author a custom detection rule, and document your triage workflow.",
    steps: [
      "Deploy Wazuh Manager on an Ubuntu VM (VirtualBox or UTM) and enroll a Windows endpoint agent with Sysmon enabled.",
      "Run 3 safe detection tests (failed login bursts, encoded PowerShell execution, scheduled task persistence) and confirm alerts appear in Wazuh.",
      "Author 1 custom Wazuh XML detection rule and tune out 1 noisy false positive without blinding real alerts.",
      "Publish a GitHub repository with your network diagram, custom rule file, and a 1-page incident triage write-up with screenshots."
    ],
    resumeBullet: "Built a home SOC lab using Wazuh SIEM and Windows Sysmon; authored custom detection rules for PowerShell abuse and scheduled-task persistence, triaged simulated alerts, and documented containment playbooks on GitHub."
  },
  {
    id: "cloud-hardening",
    code: "CAP-02",
    role: "Cloud Security Analyst / Junior Security Engineer",
    title: "AWS Cloud Security Hardening & Audit Lab",
    tools: ["AWS Free Tier", "IAM", "S3", "CloudTrail", "Prowler / Checkov"],
    summary: "Audit a real cloud sandbox environment, capture baseline security findings, remediate high-risk misconfigurations with least privilege, and prove the improvement with a before/after diff.",
    steps: [
      "Create an isolated AWS Free Tier sandbox with a test VPC, S3 bucket, and EC2 instance, then run Prowler or Checkov to export baseline findings.",
      "Remediate critical findings: enforce S3 Block Public Access, require IMDSv2, remove 0.0.0.0/0 SSH rules, and enable MFA with least-privilege IAM roles.",
      "Enable AWS CloudTrail logging and re-run the security scanner to verify zero critical findings remain.",
      "Publish a GitHub repo containing your remediation CLI/Terraform snippets, before/after compliance summary, and architecture notes."
    ],
    resumeBullet: "Audited and hardened an AWS sandbox environment using Prowler and CloudTrail; remediated public S3 exposure, overly permissive IAM roles, and IMDSv1 risks while documenting least-privilege controls as code."
  },
  {
    id: "pcap-triage",
    code: "CAP-03",
    role: "Tier 1 SOC Analyst / DFIR Investigator",
    title: "Network Packet Analysis & Phishing Triage Casebook",
    tools: ["Wireshark", "Zeek", "CyberChef", "MITRE ATT&CK", "Public PCAPs"],
    summary: "Analyze real-world training packet captures and spoofed email headers inside an isolated VM, extract indicators of compromise, and write executive-ready incident reports.",
    steps: [
      "Download 2 public training PCAPs (such as Malware-Traffic-Analysis.net) inside an isolated VM and extract DNS, HTTP, and TLS SNI indicators using Wireshark and Zeek.",
      "Inspect 2 sample phishing emails (SPF/DKIM/DMARC authentication headers, Reply-To mismatches, defanged URLs) using CyberChef.",
      "Map the observed attacker steps to MITRE ATT&CK technique IDs and draft a concise timeline, IOC table, and containment checklist.",
      "Publish your sanitized casebook and custom Wireshark display-filter cheat sheet to GitHub or your portfolio site."
    ],
    resumeBullet: "Investigated simulated network intrusions and phishing campaigns using Wireshark, Zeek, and CyberChef; extracted IOCs, mapped adversary behavior to MITRE ATT&CK, and authored executive-ready incident triage reports."
  }
];

function projectProgress(proj) {
  const saved = (S.projects && S.projects[proj.id]) || {};
  const done = proj.steps.filter((_, i) => !!saved[i]).length;
  return { done, total: proj.steps.length, complete: done === proj.steps.length };
}

/* ---------- progress page ---------- */
function renderProgress() {
  if (!S.projects || typeof S.projects !== "object") S.projects = {};
  const owned = new Set(S.badges);
  const modsDone = Object.values(S.challenges).filter((c) => c.passed).length;
  const totalMods = SEC_LEVELS.reduce((a, lv) => a + lv.modules.length, 0);
  const labsDone = completedLabsCount();
  const projectsDone = PORTFOLIO_PROJECTS.filter((p) => projectProgress(p).complete).length;
  const attempts = Object.values(S.done);
  const accuracy = attempts.length
    ? Math.round((attempts.reduce((a, v) => a + v.score, 0) / attempts.reduce((a, v) => a + v.total, 0)) * 100)
    : 0;
  const bestExam = (S.finalExams || []).reduce((b, e) => (!b || e.pct > b.pct ? e : b), null);
  const examPassed = !!(bestExam && bestExam.passed);

  const pLessons = Math.round((doneCount() / TOTAL_SUBS) * 100);
  const pMods = Math.round((modsDone / totalMods) * 100);
  const pLabs = Math.round((labsDone / totalMods) * 100);
  const pExam = examPassed ? 100 : bestExam ? Math.min(99, Math.round((bestExam.pct / 75) * 100)) : 0;
  const pProjects = Math.round((projectsDone / PORTFOLIO_PROJECTS.length) * 100);
  const jobReadiness = Math.round((pLessons + pMods + pLabs + pExam + pProjects) / 5);
  const isJobReady = doneCount() >= TOTAL_SUBS && modsDone >= totalMods && labsDone >= totalMods && examPassed && projectsDone >= PORTFOLIO_PROJECTS.length;

  app.innerHTML = `
  <h1 class="page-title">Progress &amp; Job Readiness</h1>
  <p class="page-sub">Complete all 4 curriculum pillars and build the 3 live portfolio projects below to turn your skills into verifiable proof for hiring managers. Stored locally in this browser.</p>
  <div class="stat-row">
    <div class="stat"><b>${doneCount()}/${TOTAL_SUBS}</b><span>Lessons</span></div>
    <div class="stat"><b>${modsDone}/${totalMods}</b><span>Modules closed</span></div>
    <div class="stat"><b>${labsDone}/${totalMods}</b><span>Hands-on labs</span></div>
    <div class="stat"><b>${projectsDone}/${PORTFOLIO_PROJECTS.length}</b><span>Portfolio builds</span></div>
    <div class="stat"><b>${bestExam ? bestExam.pct + "%" : "--"}</b><span>Best final exam</span></div>
    <div class="stat"><b>${S.streak.count}d</b><span>Current streak</span></div>
  </div>

  <section class="readiness-card">
    <div class="readiness-head">
      <div>
        <span class="tag ${isJobReady ? "accent" : ""}">${isJobReady ? "Job-Ready Verified" : "Career Readiness Tracker"}</span>
        <h2>Overall Job Readiness: <span class="accent-txt mono">${jobReadiness}%</span></h2>
      </div>
      <a class="btn small ghost" href="labs.html">Open Labs</a>
    </div>
    <div class="readiness-grid">
      <div class="dom-row">
        <div class="dom-head"><span>1. Core &amp; Advanced Lessons</span><span class="mono">${doneCount()}/${TOTAL_SUBS} (${pLessons}%)</span></div>
        <div class="prog-mini"><i style="width:${pLessons}%"></i></div>
      </div>
      <div class="dom-row">
        <div class="dom-head"><span>2. Module Assessments (4/5+)</span><span class="mono">${modsDone}/${totalMods} (${pMods}%)</span></div>
        <div class="prog-mini"><i style="width:${pMods}%"></i></div>
      </div>
      <div class="dom-row">
        <div class="dom-head"><span>3. Hands-On Technical Labs</span><span class="mono">${labsDone}/${totalMods} (${pLabs}%)</span></div>
        <div class="prog-mini"><i style="width:${pLabs}%"></i></div>
      </div>
      <div class="dom-row">
        <div class="dom-head"><span>4. Security+ SY0-701 Final Exam (75%+)</span><span class="mono">${examPassed ? "Passed (" + bestExam.pct + "%)" : bestExam ? "Best " + bestExam.pct + "%" : "Not taken"}</span></div>
        <div class="prog-mini"><i style="width:${pExam}%"></i></div>
      </div>
      <div class="dom-row">
        <div class="dom-head"><span>5. Live Portfolio Projects (GitHub)</span><span class="mono">${projectsDone}/${PORTFOLIO_PROJECTS.length} (${pProjects}%)</span></div>
        <div class="prog-mini"><i style="width:${pProjects}%"></i></div>
      </div>
    </div>
  </section>

  <div class="sec-h" id="portfolio">Portfolio Capstone Projects (Resume-Ready Live Builds)</div>
  <p class="page-sub" style="margin-bottom:16px">Browser labs build intuition; real homelab builds win interviews. Complete these 3 free, open-source projects on your own machine or cloud free tier, check off each milestone, and publish the write-ups on GitHub.</p>
  <div class="cap-list">
    ${PORTFOLIO_PROJECTS.map((proj) => {
      const st = projectProgress(proj);
      const saved = (S.projects && S.projects[proj.id]) || {};
      return `<article class="cap-card ${st.complete ? "cap-done" : ""}" data-pid="${esc(proj.id)}">
        <div class="cap-head">
          <div class="mod-top">
            <span class="mod-code">${esc(proj.code)}</span>
            <span class="tag">${esc(proj.role)}</span>
            <span class="tag ${st.complete ? "accent" : ""}" style="margin-left:auto">${st.done}/${st.total} steps</span>
          </div>
          <h3>${esc(proj.title)}</h3>
          <p class="cap-desc">${esc(proj.summary)}</p>
          <div class="lab-tools-line mono">
            <span class="muted-txt">Stack:</span>
            ${proj.tools.map((t) => `<code>${esc(t)}</code>`).join("")}
          </div>
        </div>
        <div class="cap-steps">
          ${proj.steps.map((stepText, si) => `
            <label class="cap-check ${saved[si] ? "checked" : ""}">
              <input type="checkbox" data-pid="${esc(proj.id)}" data-si="${si}" ${saved[si] ? "checked" : ""}>
              <span>${esc(stepText)}</span>
            </label>`).join("")}
        </div>
        <div class="cap-resume">
          <div class="cap-resume-bar">
            <span class="mono accent-txt" style="font-size:.72rem;letter-spacing:.1em;text-transform:uppercase">Resume bullet template</span>
            <button type="button" class="art-btn cap-copy" data-pid="${esc(proj.id)}">Copy bullet</button>
          </div>
          <p class="cap-bullet">${esc(proj.resumeBullet)}</p>
        </div>
      </article>`;
    }).join("")}
  </div>

  <div class="sec-h">Level status</div>
  ${SEC_LEVELS.map((lv) => {
    const lp = levelProgress(lv);
    return `<div class="sub-row" style="cursor:default">
      <div class="t"><b>${esc(lv.name)}</b><span>${esc(lv.tag)}</span></div>
      <span class="st">${lp.done}/${lp.total}</span>
    </div>`;
  }).join("")}
  <div class="sec-h">Milestones</div>
  <div class="badge-grid">
    ${BADGE_DEFS.map(([id, name, tag, desc]) =>
      `<div class="badge-card ${owned.has(id) ? "" : "locked"}">
        <span class="b-ic">${owned.has(id) ? "unlocked" : "locked"} · ${esc(tag)}</span>
        <b>${name}</b><span>${desc}</span>
      </div>`).join("")}
  </div>
  <div class="reset-zone">
    <button class="btn small ghost" id="reset-btn">Reset all progress</button>
  </div>`;

  app.querySelectorAll('.cap-check input[type="checkbox"]').forEach((cb) => {
    cb.addEventListener("change", () => {
      const pid = cb.dataset.pid;
      const si = cb.dataset.si;
      if (!S.projects[pid]) S.projects[pid] = {};
      if (cb.checked) S.projects[pid][si] = true;
      else delete S.projects[pid][si];
      save();
      const proj = PORTFOLIO_PROJECTS.find((p) => p.id === pid);
      if (proj && projectProgress(proj).complete) toast("Portfolio project complete: " + proj.code);
      renderProgress();
    });
  });

  app.querySelectorAll(".cap-copy").forEach((btn) => {
    btn.addEventListener("click", () => {
      const proj = PORTFOLIO_PROJECTS.find((p) => p.id === btn.dataset.pid);
      if (!proj) return;
      const doneCopy = () => {
        btn.textContent = "Copied";
        btn.classList.add("active");
        setTimeout(() => { btn.textContent = "Copy bullet"; btn.classList.remove("active"); }, 1400);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(proj.resumeBullet).then(doneCopy).catch(() => {});
      } else {
        const ta = document.createElement("textarea");
        ta.value = proj.resumeBullet; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); doneCopy(); } catch (e) {}
        ta.remove();
      }
    });
  });

  document.getElementById("reset-btn").onclick = () => {
    if (confirm("Erase all local progress including completed labs and portfolio checklists? This cannot be undone.")) {
      S = defaults(); save();
      try { localStorage.removeItem(LKEY); } catch (e) {}
      renderHUD(); renderProgress(); toast("Progress reset");
    }
  };
}

/* ---------- boot ---------- */
renderHUD();
touchStreak();
route();
