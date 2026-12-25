/* ================= SecLadder app ================= */
"use strict";

/* ---------- static config ---------- */
const XP = { lesson: 10, correct: 15, subBonus: 25, challenge: 60, levelBonus: 120, perfect: 30 };
const RANKS = [
  [0, "Novice 🐣"], [150, "Apprentice 🧰"], [400, "Analyst 🔍"], [800, "Defender 🛡️"],
  [1400, "Sentinel ⚔️"], [2200, "Threat Hunter 🎯"], [3200, "Red Teamer 💀"],
  [4500, "Architect 🏛️"], [6000, "Grandmaster 👑"],
];
const FLAT = {}; // id -> {level, mod, sub, quizIndex}
(function flatten() {
  SEC_LEVELS.forEach((lv) =>
    lv.modules.forEach((m) => {
      m.subs.forEach((s, i) => { FLAT[m.id + "/" + s.id] = { lv, m, s, idx: i }; });
    })
  );
})();

/* ---------- state ---------- */
const SKEY = "secladder-v1";
let S = load();
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(SKEY));
    if (s && typeof s === "object") return Object.assign(defaults(), s);
  } catch (e) {}
  return defaults();
}
function defaults() {
  return { xp: 0, subs: {}, challenges: {}, badges: [], streak: { last: "", count: 0 }, last: "" };
}
function save() { localStorage.setItem(SKEY, JSON.stringify(S)); }

/* ---------- gamification ---------- */
function rank(xp) {
  let r = RANKS[0][1], next = null;
  for (const [t, n] of RANKS) { if (xp >= t) r = n; else { next = t; break; } }
  return { name: r, next };
}
function addXP(n) {
  const before = rank(S.xp).name;
  S.xp += n;
  const after = rank(S.xp).name;
  save(); renderHUD();
  toast(`+${n} XP`);
  if (before !== after) { toast(`🏆 Rank up! You are now ${after}`, 3500); confetti(60); }
}
function touchStreak() {
  const today = new Date().toISOString().slice(0, 10);
  if (S.streak.last === today) return;
  const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  S.streak.count = S.streak.last === y ? S.streak.count + 1 : 1;
  S.streak.last = today;
  save();
  if (S.streak.count > 1) toast(`🔥 ${S.streak.count}-day streak!`);
}
function award(id, label, icon) {
  if (S.badges.includes(id)) return;
  S.badges.push(id); save();
  toast(`${icon} Badge unlocked: ${label}`, 3500);
  confetti(40);
}
function checkBadges() {
  const doneSubs = Object.keys(S.subs).length;
  const doneMods = Object.keys(S.challenges).filter((k) => S.challenges[k].passed).length;
  if (doneSubs >= 1) award("first-lesson", "First Steps", "👣");
  if (doneSubs >= 10) award("ten-lessons", "Getting Serious", "📚");
  if (doneSubs >= 40) award("forty-lessons", "Halfway Up", "🧗");
  if (doneSubs >= FLAT_LEN()) award("all-lessons", "Curriculum Conquered", "🎓");
  if (doneMods >= 1) award("first-mod", "Module Master", "✅");
  if (doneMods >= 6) award("six-mods", "Core Trained", "💪");
  if (doneMods >= 19) award("all-mods", "Full Spectrum", "🌟");
  const levelsDone = SEC_LEVELS.filter((lv) => lv.modules.every((m) => S.challenges[m.id]?.passed)).length;
  if (levelsDone >= 1) award("level1", "Foundations Secured", "🧱");
  if (levelsDone >= 2) award("level2", "Core Competent", "⚙️");
  if (levelsDone >= 3) award("level3", "Advanced Cleared", "🚀");
  if (levelsDone >= 4) award("level4", "Expert Elite", "👑");
  const perfects = Object.values(S.subs).filter((v) => v.total && v.score === v.total).length
    + Object.values(S.challenges).filter((v) => v.total && v.score === v.total).length;
  if (perfects >= 10) award("perfectionist", "Perfectionist", "💯");
  if (S.streak.count >= 7) award("streak7", "Week Streak", "🔥");
  if (S.xp >= 6000) award("gm", "Grandmaster", "🥇");
}
function FLAT_LEN() { return Object.keys(FLAT).length; }

/* ---------- fx ---------- */
function toast(msg, ms = 2200) {
  const box = document.getElementById("toast-box");
  const t = document.createElement("div");
  t.className = "toast"; t.textContent = msg;
  box.appendChild(t);
  setTimeout(() => t.remove(), ms);
}
function confetti(n = 40) {
  const glyphs = ["🎉", "✨", "🛡️", "💻", "🔒", "⭐", "🧠"];
  for (let i = 0; i < n; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    c.style.left = Math.random() * 100 + "vw";
    c.style.animationDuration = 2 + Math.random() * 2 + "s";
    c.style.animationDelay = Math.random() * 0.6 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4600);
  }
}

/* ---------- HUD ---------- */
function renderHUD() {
  const r = rank(S.xp);
  const lo = RANKS.filter(([t]) => t <= S.xp).pop()[0];
  const pct = r.next ? Math.min(100, Math.round(((S.xp - lo) / (r.next - lo)) * 100)) : 100;
  document.getElementById("rank-label").textContent = r.name;
  document.getElementById("xp-label").textContent = S.xp.toLocaleString() + " XP";
  document.getElementById("xp-fill").style.width = pct + "%";
  document.getElementById("streak-num").textContent = S.streak.count;
}

/* ---------- helpers ---------- */
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function ring(pct, color) {
  const R = 26, C = 2 * Math.PI * R;
  return `<div class="ring"><svg width="64" height="64">
    <circle cx="32" cy="32" r="${R}" fill="none" stroke="var(--card2)" stroke-width="6"/>
    <circle cx="32" cy="32" r="${R}" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round"
      stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct / 100)}"/>
  </svg><div class="ring-txt">${pct}%</div></div>`;
}
function modProgress(m) {
  const total = m.subs.length + 1;
  const done = m.subs.filter((s) => S.subs[m.id + "/" + s.id]).length + (S.challenges[m.id]?.passed ? 1 : 0);
  return { done, total, pct: Math.round((done / total) * 100) };
}
function levelProgress(lv) {
  const total = lv.modules.reduce((a, m) => a + m.subs.length + 1, 0);
  const done = lv.modules.reduce((a, m) => a + modProgress(m).done, 0);
  return { done, total, pct: Math.round((done / total) * 100) };
}

/* ---------- router ---------- */
const app = document.getElementById("app");
window.addEventListener("hashchange", route);
function route() {
  const h = location.hash.replace(/^#\/?/, "");
  const parts = h.split("/").filter(Boolean);
  window.scrollTo(0, 0);
  document.querySelectorAll(".topnav a").forEach((a) =>
    a.classList.toggle("active", a.dataset.nav === (parts[0] || "home")));
  if (!parts[0]) return renderHome();
  if (parts[0] === "badges") return renderBadges();
  if (parts[0] === "m" && FLAT[parts.slice(1).join("/")]) return renderLesson(parts.slice(1).join("/"));
  if (parts[0] === "m") return renderModule(parts[1]);
  return renderHome();
}

/* ---------- home ---------- */
function renderHome(filter = "") {
  let contHTML = "";
  if (S.last && FLAT[S.last]) {
    const { m, s } = FLAT[S.last];
    contHTML = `<button class="btn ghost small" onclick="location.hash='#/m/${m.id}/${s.id}'">▶ Continue: ${esc(m.title)} → ${esc(s.title)}</button>`;
  }
  const f = filter.trim().toLowerCase();
  const match = (str) => !f || str.toLowerCase().includes(f);

  app.innerHTML = `
  <section class="hero">
    <div>
      <h1>Climb cybersecurity,<br>one rung at a time. 🧗</h1>
      <p>19 modules · 78 lessons · 329 quiz questions — from "what is the CIA triad" to exploit development and zero trust. Earn XP, keep a streak, unlock badges. Your progress stays in your browser.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
        <button class="btn" onclick="startNext()">🚀 ${S.xp ? "Continue climbing" : "Start Lesson 1"}</button>
        ${contHTML}
      </div>
    </div>
    <div class="hero-stats">
      <div class="stat"><b>${Object.keys(S.subs).length}</b><span>Lessons</span></div>
      <div class="stat"><b>${Object.values(S.challenges).filter((c) => c.passed).length}/19</b><span>Modules</span></div>
      <div class="stat"><b>${S.xp.toLocaleString()}</b><span>XP</span></div>
    </div>
  </section>
  <div class="controls">
    <input id="search" class="search" type="search" placeholder="🔎 Jump to any topic — try “xss”, “firewall”, “forensics”, “zero trust”…" value="${esc(filter)}">
  </div>
  <div id="curriculum"></div>`;

  const cur = document.getElementById("curriculum");
  if (f) {
    const hits = [];
    SEC_LEVELS.forEach((lv) => lv.modules.forEach((m) => m.subs.forEach((s) => {
      if (match(m.title + " " + s.title + " " + (m.tags || "")))
        hits.push(`<div class="sub-row" onclick="location.hash='#/m/${m.id}/${s.id}'">
          <div class="n" style="color:${lv.color}">${esc(s.title[0])}</div>
          <div class="t"><b>${hl(s.title, f)}</b><span>${hl(m.title, f)} · ${lv.name}</span></div>
          <span class="mins">${S.subs[m.id + "/" + s.id] ? "✅ done" : s.mins + " min"}</span></div>`);
    })));
    cur.innerHTML = hits.length
      ? `<div class="sub-list">${hits.join("")}</div>`
      : `<div class="no-results">No topics match “${esc(filter)}” — try “crypto”, “cloud”, “phishing”, “SIEM”…</div>`;
  } else {
    cur.innerHTML = SEC_LEVELS.map((lv) => {
      const lp = levelProgress(lv);
      return `<section class="level-block">
        <div class="level-head">
          <h2 style="color:${lv.color}">${esc(lv.name)}</h2>
          <span class="level-pill" style="background:${lv.color}">${esc(lv.tag)}</span>
          <span class="level-desc">${lp.done}/${lp.total} complete (${lp.pct}%)</span>
        </div>
        <p class="level-desc" style="margin-bottom:14px">${esc(lv.blurb)}</p>
        <div class="modules">${lv.modules.map((m) => {
          const mp = modProgress(m);
          return `<div class="mod-card" style="--mc:${lv.color}" onclick="location.hash='#/m/${m.id}'">
            ${mp.pct === 100 ? '<span class="done-flag">✔ COMPLETE</span>' : ""}
            <div class="icon">${m.icon}</div>
            <h3>${hl(m.title, f)}</h3>
            <p>${esc(m.blurb)}</p>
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
      for (const s of m.subs) if (!S.subs[m.id + "/" + s.id]) { location.hash = "#/m/" + m.id + "/" + s.id; return; }
      if (!S.challenges[m.id]?.passed) { location.hash = "#/m/" + m.id; return; }
    }
  location.hash = "#/badges";
}

/* ---------- module page ---------- */
function renderModule(mid) {
  const found = findMod(mid);
  if (!found) return renderHome();
  const { lv, m } = found;
  const mp = modProgress(m);
  const ch = S.challenges[m.id];
  app.innerHTML = `
  <div class="crumbs"><a href="#/">Path</a> › <a href="#/" onclick="sessionStorage.lvlScroll='${lv.id}'">${esc(lv.name)}</a> › ${esc(m.title)}</div>
  <div class="mod-head">
    <div class="icon">${m.icon}</div>
    <div>
      <h1>${esc(m.title)}</h1>
      <p>${esc(m.blurb)}</p>
    </div>
    ${ring(mp.pct, lv.color)}
  </div>
  <div class="sub-list">
    ${m.subs.map((s, i) => {
      const done = !!S.subs[m.id + "/" + s.id];
      return `<div class="sub-row ${done ? "ok" : ""}" onclick="location.hash='#/m/${m.id}/${s.id}'">
        <div class="n">${done ? "✔" : i + 1}</div>
        <div class="t"><b>${esc(s.title)}</b><span>${esc(s.tag || "")}</span></div>
        <span class="mins">${done ? "done" : s.mins + " min"}</span>
      </div>`;
    }).join("")}
  </div>
  <div class="challenge-card">
    <div class="icon">⚔️</div>
    <div style="flex:1">
      <b>Module Challenge — ${esc(m.title)}</b>
      <p style="color:var(--muted);font-size:.88rem">5 mixed questions from this module. Score 4/5 to complete the module and earn ${XP.challenge} XP.</p>
      ${ch && !ch.passed ? `<p class="locked-note">Last attempt: ${ch.score}/${ch.total}. Try again!</p>` : ""}
    </div>
    <button class="btn" onclick="startChallenge('${m.id}')">${ch?.passed ? "✔ Completed — replay" : "Start Challenge"}</button>
  </div>`;
}
function findMod(mid) {
  for (const lv of SEC_LEVELS) for (const m of lv.modules) if (m.id === mid) return { lv, m };
  return null;
}

/* ---------- lesson + quiz ---------- */
function renderLesson(key) {
  const { lv, m, s } = FLAT[key];
  S.last = key; save();
  const done = S.subs[key];
  app.innerHTML = `
  <div class="crumbs"><a href="#/">Path</a> › <a href="#/m/${m.id}">${esc(m.title)}</a> › ${esc(s.title)}</div>
  <article class="lesson">
    <h1>${esc(s.title)}</h1>
    <p class="lede">${esc(m.title)} · ${s.mins} min read ${done ? `· <span style="color:var(--green)">✔ completed (${done.score}/${done.total})</span>` : ""}</p>
    ${s.content}
    <div class="recall">${s.recall}</div>
  </article>
  <section class="quiz" id="quiz">
    <h3>🧪 Knowledge Check</h3>
    <p class="sub">Answer all ${s.quiz.length} questions — you get instant feedback and an explanation for each. +${XP.correct} XP per correct answer.</p>
    <div id="q-body"></div>
  </section>`;
  buildQuiz("q-body", key, s.quiz, {
    onFinish: (score, total) => {
      const first = !S.subs[key];
      const gained = score * XP.correct + (first ? XP.subBonus : 0) + (score === total && first ? XP.perfect : 0);
      S.subs[key] = { score, total, ts: Date.now() };
      save(); touchStreak(); addXP(gained);
      checkBadges();
      if (score === total) confetti(30);
      return gained;
    },
    nextURL: "#/m/" + m.id,
    nextLabel: "Back to module →",
  });
}

/* ---------- challenge ---------- */
function startChallenge(mid) {
  const { m } = findMod(mid);
  const questions = m.challenge;
  const holder = document.createElement("div");
  holder.innerHTML = `<section class="quiz" id="c-quiz" style="margin-top:20px">
    <h3>⚔️ ${esc(m.title)} — Challenge</h3>
    <p class="sub">Score 4/5 to pass. +${XP.challenge} XP on pass.</p>
    <div id="cq-body"></div></section>`;
  app.appendChild(holder.firstChild);
  holder.scrollIntoView({ behavior: "smooth" });
  buildQuiz("cq-body", mid, questions, {
    passAt: 4,
    onFinish: (score, total) => {
      const passed = score >= (m.passMark || 4);
      const prev = S.challenges[mid];
      const firstPass = passed && !(prev && prev.passed);
      const gained = firstPass ? XP.challenge : (passed ? 15 : 0);
      S.challenges[mid] = { score, total, passed, ts: Date.now() };
      save(); touchStreak(); checkBadges();
      if (passed) { addXP(gained); confetti(50); }
      if (passed) setTimeout(() => location.hash = "#/m/" + mid, 1400);
      return gained;
    },
  });
}

/* ---------- generic quiz engine ---------- */
function buildQuiz(mountId, key, questions, { onFinish, nextURL, nextLabel, passAt } = {}) {
  const body = document.getElementById(mountId);
  const L = ["A", "B", "C", "D", "E"];
  let answered = 0, score = 0, stopped = false;
  body.innerHTML = questions.map((q, qi) => `
    <div class="q" data-qi="${qi}">
      <div class="qt">${qi + 1}. ${esc(q.q)}</div>
      <div class="opts">${q.o.map((o, oi) =>
        `<button class="opt" data-qi="${qi}" data-oi="${oi}"><span class="letter">${L[oi]}</span><span>${esc(o)}</span></button>`
      ).join("")}</div>
      <div class="why" id="why-${qi}"><b>${esc(q.o[q.a])}</b> — ${esc(q.why)}</div>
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
      wrap.querySelector(".why").classList.add("show");
      if (answered === questions.length) finish();
    })
  );
  function finish() {
    stopped = true;
    const total = questions.length;
    const passed = passAt ? score >= passAt : true;
    const gained = onFinish ? onFinish(score, total) : 0;
    const qa = document.getElementById("qa-" + mountId);
    qa.innerHTML = `
      <span class="score-line">${score}/${total} ${score === total ? "— perfect! 🎉" : passed ? "— passed ✔" : "— review and retry"}</span>
      ${gained ? `<span class="locked-note">+${gained} XP</span>` : ""}
      ${!passed ? `<button class="btn small ghost" onclick="retryQuiz('${mountId}','${key}')">↻ Retry</button>` : ""}
      ${nextURL ? `<a class="btn small" href="${nextURL}">${esc(nextLabel || "Next →")}</a>` : ""}`;
  }
  window.retryQuiz = (mid, k) => {
    if (document.getElementById("c-quiz")) startChallenge(k);
    else renderLesson(k);
  };
}

/* ---------- badges page ---------- */
const BADGE_DEFS = [
  ["first-lesson", "First Steps", "👣", "Complete your first lesson"],
  ["ten-lessons", "Getting Serious", "📚", "Complete 10 lessons"],
  ["forty-lessons", "Halfway Up", "🧗", "Complete 40 lessons"],
  ["all-lessons", "Curriculum Conquered", "🎓", "Complete every lesson"],
  ["first-mod", "Module Master", "✅", "Pass your first module challenge"],
  ["six-mods", "Core Trained", "💪", "Pass 6 module challenges"],
  ["all-mods", "Full Spectrum", "🌟", "Pass all 19 module challenges"],
  ["level1", "Foundations Secured", "🧱", "Complete Level 1"],
  ["level2", "Core Competent", "⚙️", "Complete Level 2"],
  ["level3", "Advanced Cleared", "🚀", "Complete Level 3"],
  ["level4", "Expert Elite", "👑", "Complete Level 4"],
  ["perfectionist", "Perfectionist", "💯", "Ace 10 quizzes with perfect scores"],
  ["streak7", "Week Streak", "🔥", "Learn 7 days in a row"],
  ["gm", "Grandmaster", "🥇", "Reach 6,000 XP"],
];
function renderBadges() {
  const owned = new Set(S.badges);
  app.innerHTML = `
  <h1 class="page-title">🏅 Achievements</h1>
  <p style="color:var(--muted);margin-bottom:22px">${owned.size}/${BADGE_DEFS.length} badges unlocked · ${S.xp.toLocaleString()} XP · ${rank(S.xp).name}</p>
  <div class="badge-grid">
    ${BADGE_DEFS.map(([id, name, ic, desc]) =>
      `<div class="badge-card ${owned.has(id) ? "" : "locked"}">
        <span class="b-ic">${ic}</span><b>${name}</b><span>${desc}</span>
      </div>`).join("")}
  </div>
  <div class="reset-zone">
    <button class="btn small ghost" id="reset-btn">⚠️ Reset all progress</button>
  </div>`;
  document.getElementById("reset-btn").onclick = () => {
    if (confirm("Erase all XP, streaks and progress? This cannot be undone.")) {
      S = defaults(); save(); renderHUD(); renderBadges(); toast("Progress reset");
    }
  };
}

/* ---------- boot ---------- */
renderHUD();
touchStreak();
route();
