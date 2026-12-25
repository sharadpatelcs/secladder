/* ================= SecLadder v2 — practice-first UI ================= */
"use strict";

/* ---------- state ---------- */
const SKEY = "secladder-v2";
let S = load();
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(SKEY));
    if (s && typeof s === "object") return Object.assign(defaults(), s);
  } catch (e) {}
  return defaults();
}
function defaults() {
  return { done: {}, challenges: {}, last: "", badges: [], streak: { last: "", count: 0 } };
}
function save() { localStorage.setItem(SKEY, JSON.stringify(S)); }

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
  ["perfectionist", "Clean sweeps", "10 perfect", "Ace 10 checks with perfect scores"],
  ["streak7", "Consistent", "7 days", "Practice 7 days in a row"],
];
function award(id) {
  if (S.badges.includes(id)) return;
  S.badges.push(id); save();
  const b = BADGE_DEFS.find((x) => x[0] === id);
  if (b) toast("Milestone — " + b[1]);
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
      <li><b>Half done — finish it.</b> ${p.step3}${p.step3sol ? `<details><summary>Show solution</summary><p>${p.step3sol}</p></details>` : ""}</li>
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
window.addEventListener("hashchange", route);
function route() {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  window.scrollTo(0, 0);
  document.querySelectorAll(".topnav a").forEach((a) =>
    a.classList.toggle("active", a.dataset.nav === (parts[0] || "home")));
  if (!parts[0]) return renderHome();
  if (parts[0] === "progress") return renderProgress();
  if (parts[0] === "m" && FLAT[parts.slice(1).join("/")]) return renderLesson(parts.slice(1).join("/"));
  if (parts[0] === "m") return renderModule(parts[1]);
  return renderHome();
}

/* ---------- home ---------- */
function renderHome(filter = "") {
  let contHTML = "";
  if (S.last && FLAT[S.last]) {
    const { m, s } = FLAT[S.last];
    contHTML = `<a class="btn ghost" href="#/m/${m.id}/${s.id}">Resume — ${esc(m.title)} / ${esc(s.title)}</a>`;
  }
  const f = filter.trim().toLowerCase();
  const match = (str) => !f || str.toLowerCase().includes(f);
  const totalMods = SEC_LEVELS.reduce((a, lv) => a + lv.modules.length, 0);

  app.innerHTML = `
  <section class="hero">
    <div class="kicker">Practice-first security curriculum</div>
    <h1>Hands-on security fundamentals across networking, IAM, triage, and defensive workflows.</h1>
    <p>Every lesson anchors on a real artifact — an auth.log entry, an IAM policy, a packet capture, a vulnerable function — then checks whether you can read it under exam conditions. ${totalMods} modules · ${TOTAL_SUBS} lessons · free, local, no account.</p>
    <div class="hero-actions">
      <button class="btn" onclick="startNext()">Start or resume</button>
      ${contHTML}
    </div>
  </section>
  <div class="controls">
    <input id="search" class="search" type="search" placeholder="grep the curriculum — try: auth.log, xss, iam policy, tls handshake, kill chain" value="${esc(filter)}">
  </div>
  <div id="curriculum"></div>`;

  const cur = document.getElementById("curriculum");
  if (f) {
    const hits = [];
    SEC_LEVELS.forEach((lv) => lv.modules.forEach((m) => m.subs.forEach((s) => {
      if (match(m.title + " " + s.title + " " + (m.skill || "") + " " + (m.tags || "")))
        hits.push(`<div class="sub-row" onclick="location.hash='#/m/${m.id}/${s.id}'">
          <div class="n mono">${esc(m.code || m.title.slice(0, 3).toUpperCase())}</div>
          <div class="t"><b>${hl(s.title, f)}</b><span>${hl(m.title, f)} — ${esc(lv.name)}</span></div>
          <span class="st">${S.done[m.id + "/" + s.id] ? "done" : s.mins + " min"}</span></div>`);
    })));
    cur.innerHTML = hits.length
      ? `<div class="sub-list">${hits.join("")}</div>`
      : `<div class="no-results">No matches for "${esc(filter)}" — try: firewall, phishing, s3, sudo, overflow</div>`;
  } else {
    cur.innerHTML = SEC_LEVELS.map((lv) => {
      const lp = levelProgress(lv);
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
            <h3>${hl(m.title, f)}</h3>
            <p>${esc(m.skill || m.blurb || "")}</p>
            <div class="mod-prog"><div class="prog-mini"><i style="width:${mp.pct}%"></i></div><span>${mp.done}/${mp.total}</span></div>
          </div>`;
        }).join("")}</div>
      </section>`;
    }).join("");
  }
  document.getElementById("search").addEventListener("input", (e) => renderHome(e.target.value));
}
function hl(text, f) {
  if (!f) return esc(text);
  const i = text.toLowerCase().indexOf(f);
  if (i < 0) return esc(text);
  return esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + f.length)) + "</mark>" + esc(text.slice(i + f.length));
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
  const mp = modProgress(m);
  const ch = S.challenges[m.id];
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
  <div class="challenge-card">
    <div class="cc-main">
      <span class="tag accent">Module check</span>
      <b>${esc(m.title)} — assessment</b>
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
    <p class="lede">${esc(m.title)} · ${s.mins} min${done ? ` · completed ${done.score}/${done.total}` : ""}</p>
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
      if (score === total) toast("Clean sweep — " + score + "/" + total);
      return null;
    },
    nextURL: "#/m/" + m.id,
    nextLabel: "Back to module",
  });
}

/* ---------- challenge ---------- */
function startChallenge(mid) {
  const { m } = findMod(mid);
  const holder = document.createElement("div");
  holder.innerHTML = `<section class="quiz" id="c-quiz" style="margin-top:18px">
    <div class="quiz-head"><h3>Assessment — ${esc(m.title)}</h3></div>
    <p class="sub">5 questions. Pass at 4/5 to complete the module.</p>
    <div id="cq-body"></div></section>`;
  app.appendChild(holder.firstChild);
  holder.scrollIntoView({ behavior: "smooth" });
  buildQuiz("cq-body", mid, m.challenge, {
    passAt: 4,
    onFinish: (score, total) => {
      const passed = score >= (m.passMark || 4);
      const prev = S.challenges[mid];
      const firstPass = passed && !(prev && prev.passed);
      S.challenges[mid] = { score, total, passed, ts: Date.now() };
      save(); touchStreak(); checkBadges();
      if (passed && firstPass) toast("Module complete — " + m.title);
      if (passed) setTimeout(() => location.hash = "#/m/" + mid, 1200);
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
      <div class="why" id="why-${qi}"></div>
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
      let html = `<b>${q.o[q.a]}</b> — ${q.why}`;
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
      <span class="score-line ${passed ? "" : "fail"}">${score}/${total} ${score === total ? "— all correct" : passed ? "— passed" : "— below pass mark"}</span>
      ${!passed ? `<button class="btn small ghost" onclick="retryQuiz('${mountId}','${key}')">Retry</button>` : ""}
      ${nextURL ? `<a class="btn small ghost" href="${nextURL}">${esc(nextLabel || "Next")}</a>` : ""}`;
  }
  window.retryQuiz = (mid, k) => {
    if (document.getElementById("c-quiz")) startChallenge(k);
    else renderLesson(k);
  };
}

/* ---------- progress page ---------- */
function renderProgress() {
  const owned = new Set(S.badges);
  const modsDone = Object.values(S.challenges).filter((c) => c.passed).length;
  const totalMods = SEC_LEVELS.reduce((a, lv) => a + lv.modules.length, 0);
  const attempts = Object.values(S.done);
  const accuracy = attempts.length
    ? Math.round((attempts.reduce((a, v) => a + v.score, 0) / attempts.reduce((a, v) => a + v.total, 0)) * 100)
    : 0;
  app.innerHTML = `
  <h1 class="page-title">Progress</h1>
  <p class="page-sub">Tracked locally in this browser. Nothing leaves your machine.</p>
  <div class="stat-row">
    <div class="stat"><b>${doneCount()}/${TOTAL_SUBS}</b><span>Lessons</span></div>
    <div class="stat"><b>${modsDone}/${totalMods}</b><span>Modules closed</span></div>
    <div class="stat"><b>${accuracy}%</b><span>Check accuracy</span></div>
    <div class="stat"><b>${S.streak.count}d</b><span>Current streak</span></div>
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
  document.getElementById("reset-btn").onclick = () => {
    if (confirm("Erase all local progress? This cannot be undone.")) {
      S = defaults(); save(); renderHUD(); renderProgress(); toast("Progress reset");
    }
  };
}

/* ---------- boot ---------- */
renderHUD();
touchStreak();
route();
