// ============================================================================
// VILLAMOS ALAPISMERETEK (BMEVIETAA00) — MOODLE VIZSGASZIMULÁTOR & KVÍZ MOTOR
// ============================================================================

const STORAGE_KEY = "villalap_moodle_sim_v1";

// --- 1. Tiszta, rekurzív képlet-formázó (frac, sqrt, overline, ^{}, _{}) ---
function escapeChar(ch) {
  if (ch === "<") return "&lt;";
  if (ch === ">") return "&gt;";
  if (ch === "&") return "&amp;";
  return ch;
}

function findMatching(str, openIdx, openCh, closeCh) {
  let depth = 0;
  for (let i = openIdx; i < str.length; i++) {
    if (str[i] === openCh) depth++;
    else if (str[i] === closeCh) {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function splitTopLevelComma(str) {
  let depthParen = 0;
  let depthBrace = 0;
  let depthBracket = 0;
  for (let i = 0; i < str.length; i++) {
    const c = str[i];
    if (c === "(") depthParen++;
    else if (c === ")") depthParen--;
    else if (c === "{") depthBrace++;
    else if (c === "}") depthBrace--;
    else if (c === "[") depthBracket++;
    else if (c === "]") depthBracket--;
    else if (c === "," && depthParen === 0 && depthBrace === 0 && depthBracket === 0) {
      return [str.slice(0, i).trim(), str.slice(i + 1).trim()];
    }
  }
  return null;
}

function renderMath(str) {
  if (!str) return "";
  let out = "";
  let i = 0;

  while (i < str.length) {
    if (str.startsWith("frac(", i)) {
      const end = findMatching(str, i + 4, "(", ")");
      if (end !== -1) {
        const inner = str.slice(i + 5, end);
        const parts = splitTopLevelComma(inner);
        if (parts) {
          out += `<span class="math frac"><span>${renderMath(parts[0])}</span><span>${renderMath(parts[1])}</span></span>`;
          i = end + 1;
          continue;
        }
      }
    }

    if (str.startsWith("sqrt(", i)) {
      const end = findMatching(str, i + 4, "(", ")");
      if (end !== -1) {
        const inner = str.slice(i + 5, end);
        out += `<span class="math rad"><span class="rad-sym">√</span><span class="rad-body">${renderMath(inner)}</span></span>`;
        i = end + 1;
        continue;
      }
    }

    if (str.startsWith("overline(", i)) {
      const end = findMatching(str, i + 8, "(", ")");
      if (end !== -1) {
        const inner = str.slice(i + 9, end);
        out += `<span class="overline">${renderMath(inner)}</span>`;
        i = end + 1;
        continue;
      }
    }

    if (str.startsWith("lim[", i)) {
      const end = findMatching(str, i + 3, "[", "]");
      if (end !== -1) {
        const sub = str.slice(i + 4, end);
        out += `<span class="math lim-op"><span>lim</span><span class="lim-sub">${renderMath(sub)}</span></span>`;
        i = end + 1;
        continue;
      }
    }

    if (str[i] === "^") {
      if (str[i + 1] === "{") {
        const end = findMatching(str, i + 1, "{", "}");
        if (end !== -1) {
          out += `<sup>${renderMath(str.slice(i + 2, end))}</sup>`;
          i = end + 1;
          continue;
        }
      } else if (i + 1 < str.length && /[0-9a-zA-Z∞+\-]/.test(str[i + 1])) {
        out += `<sup>${escapeChar(str[i + 1])}</sup>`;
        i += 2;
        continue;
      }
    }

    if (str[i] === "_" && str[i + 1] === "{") {
      const end = findMatching(str, i + 1, "{", "}");
      if (end !== -1) {
        out += `<sub>${renderMath(str.slice(i + 2, end))}</sub>`;
        i = end + 1;
        continue;
      }
    }

    if (str.startsWith("->", i)) { out += "→"; i += 2; continue; }
    if (str.startsWith("<=", i)) { out += "≤"; i += 2; continue; }
    if (str.startsWith(">=", i)) { out += "≥"; i += 2; continue; }
    if (str.startsWith("!=", i)) { out += "≠"; i += 2; continue; }
    if (str.startsWith("=>", i)) { out += "⇒"; i += 2; continue; }

    out += escapeChar(str[i]);
    i++;
  }
  return out;
}

// --- 2. Keverés & Moodle Vizsgagenerátor (tiszta függvények teszteléshez is) ---
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function makeShuffledExamItem(rawItem, slotLabel, points = 1) {
  const options = shuffle([
    { text: rawItem.a, ok: true },
    ...rawItem.w.map((w) => ({ text: w, ok: false }))
  ]);
  const correctIdx = options.findIndex((o) => o.ok);
  return {
    id: rawItem.id,
    topic: rawItem.topic,
    cat: rawItem.cat,
    tag: rawItem.tag,
    source: rawItem.source,
    trap: Boolean(rawItem.trap),
    imsc: Boolean(rawItem.imsc),
    points,
    slotLabel,
    q: rawItem.q,
    why: rawItem.why,
    options,
    correctIdx,
    chosenIdx: null,
    flagged: false
  };
}

function buildRandomExam({
  questions = [],
  templates = [],
  blueprint = {},
  sourceMode = "mix", // "mix" | "vizsga" | "uj"
  shuffleOrder = true,
  includeImsc = false
} = {}) {
  const isEligible = (q) => {
    if (q.imsc) return false;
    if (sourceMode === "vizsga") return q.source === "vizsga";
    if (sourceMode === "uj") return q.source === "uj";
    return true;
  };

  // Válasszunk ki véletlenszerűen max. 4 dinamikus számolást (4. témakörből legfeljebb 2, másból max. 1)
  const dynamicByTopic = {};
  if (sourceMode !== "vizsga" && templates.length > 0) {
    const chosenTemplates = [];
    for (const tpl of shuffle(templates)) {
      const currentInTopic = (dynamicByTopic[tpl.topic] || []).length;
      const maxPerTopic = tpl.topic === 4 ? 2 : 1;
      if (currentInTopic >= maxPerTopic) continue;
      chosenTemplates.push(tpl);
      const gen = tpl.generate();
      const item = {
        id: `dyn_${tpl.key}_${chosenTemplates.length - 1}`,
        topic: tpl.topic,
        cat: tpl.cat,
        tag: tpl.tag,
        source: "dinamikus",
        trap: false,
        imsc: false,
        q: gen.q,
        a: gen.a,
        w: gen.w,
        why: gen.why
      };
      if (!dynamicByTopic[tpl.topic]) dynamicByTopic[tpl.topic] = [];
      dynamicByTopic[tpl.topic].push(item);
      if (chosenTemplates.length >= 4) break;
    }
  }

  const picked = [];
  const usedIds = new Set();

  // Rétegzett húzás minden előadás-helyből (01–13)
  const topicKeys = Object.keys(blueprint)
    .map(Number)
    .sort((a, b) => a - b);

  for (const t of topicKeys) {
    const need = blueprint[t] || 0;
    const slotPicked = [];

    // Először legfeljebb `need` dinamikus kérdés ebbe a témakörbe
    const dynList = dynamicByTopic[t] || [];
    for (const d of dynList) {
      if (slotPicked.length < need) {
        slotPicked.push(d);
        usedIds.add(d.id);
      }
    }

    // Maradék feltöltése a statikus bankból ehhez a témakörhöz
    const topicPool = shuffle(questions.filter((q) => q.topic === t && isEligible(q)));
    for (const q of topicPool) {
      if (slotPicked.length < need && !usedIds.has(q.id)) {
        slotPicked.push(q);
        usedIds.add(q.id);
      }
    }

    // Tartalék az összes elérhető nem-IMSC kérdésből, ha valamelyik szűrt témakörben kevés volt
    if (slotPicked.length < need) {
      const fallbackPool = shuffle(questions.filter((q) => !q.imsc && !usedIds.has(q.id)));
      for (const q of fallbackPool) {
        if (slotPicked.length < need) {
          slotPicked.push(q);
          usedIds.add(q.id);
        }
      }
    }

    picked.push(...slotPicked);
  }

  const orderedMain = shuffleOrder ? shuffle(picked) : picked.sort((a, b) => a.topic - b.topic);
  const examItems = orderedMain.map((q, idx) => makeShuffledExamItem(q, String(idx + 1), 1));

  if (includeImsc) {
    const imscPool = shuffle(questions.filter((q) => q.imsc)).slice(0, 5);
    imscPool.forEach((q, idx) => {
      examItems.push(makeShuffledExamItem(q, `I${idx + 1}`, 2));
    });
  }

  return examItems;
}

function gradeExam(examItems) {
  let baseEarned = 0;
  let baseMax = 0;
  let imscEarned = 0;
  let imscMax = 0;
  const byCat = {};

  examItems.forEach((item) => {
    const isCorrect = item.chosenIdx !== null && item.chosenIdx === item.correctIdx;
    if (!byCat[item.cat]) byCat[item.cat] = { ok: 0, total: 0 };
    byCat[item.cat].total++;
    if (isCorrect) byCat[item.cat].ok++;

    if (item.imsc) {
      imscMax += item.points;
      if (isCorrect) imscEarned += item.points;
    } else {
      baseMax += item.points;
      if (isCorrect) baseEarned += item.points;
    }
  });

  const totalEarned = baseEarned + imscEarned;
  const totalMax = baseMax + imscMax;
  const pct = baseMax ? Math.round((baseEarned / baseMax) * 100) : 0;

  let grade = 1;
  let gradeLabel = "Elégtelen (1)";
  let gradeClass = "grade-fail";
  if (pct >= 85) {
    grade = 5;
    gradeLabel = "5 — Jeles";
    gradeClass = "grade-good";
  } else if (pct >= 70) {
    grade = 4;
    gradeLabel = "4 — Jó";
    gradeClass = "grade-good";
  } else if (pct >= 60) {
    grade = 3;
    gradeLabel = "3 — Közepes";
    gradeClass = "grade-mid";
  } else if (pct >= 50) {
    grade = 2;
    gradeLabel = "2 — Elégséges";
    gradeClass = "grade-mid";
  }

  return {
    baseEarned,
    baseMax,
    imscEarned,
    imscMax,
    totalEarned,
    totalMax,
    pct,
    grade,
    gradeLabel,
    gradeClass,
    byCat
  };
}

function aggregatePresenceState(stateObj) {
  const byVisitor = new Map();
  for (const [key, metas] of Object.entries(stateObj || {})) {
    const list = Array.isArray(metas) ? metas : [];
    for (const m of list) {
      const vid = (m && m.visitorId) || key;
      const prevExam = byVisitor.get(vid) === true;
      const isExam = Boolean(m && m.mode === "exam");
      byVisitor.set(vid, prevExam || isExam);
    }
  }
  let inExamCount = 0;
  for (const isExam of byVisitor.values()) {
    if (isExam) inExamCount++;
  }
  return {
    onlineCount: Math.max(1, byVisitor.size),
    inExamCount
  };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { renderMath, buildRandomExam, gradeExam, shuffle, aggregatePresenceState };
}

// --- 3. Böngészős UI és Állapotkezelés ---
if (typeof document !== "undefined") {
  const QUESTIONS = window.QUIZ_QUESTIONS || [];
  const CATEGORIES = window.QUIZ_CATEGORIES || [{ key: "all", label: "Mind" }];
  const TEMPLATES = window.DYNAMIC_QUESTION_TEMPLATES || [];
  const BLUEPRINT = window.EXAM_BLUEPRINT || {};
  const LETTERS = ["A", "B", "C", "D"];

  let mode = "exam"; // "exam" | "quiz" | "flash" | "sheet"
  let activeCat = "all";
  let deck = [];
  let currentIdx = 0;
  let currentOptions = [];
  let answered = false;
  let flashRevealed = false;
  let streak = 0;
  let bestStreak = 0;
  let correctCount = 0;
  let totalCount = 0;
  let missedIds = new Set();
  let examHistory = [];
  let examMinutes = 40;
  let examSourceMode = "mix";
  let analyticsReady = false;
  let communityStats = null;
  let lastExamQualifiedForStats = true;

  function trackVirtualPageview(path) {
    if (!analyticsReady) return;
    try {
      if (
        typeof window !== "undefined" &&
        typeof window.va === "function" &&
        /^https?:/.test(window.location.href)
      ) {
        window.va("pageview", { path });
      }
    } catch (_) {}
  }

  // Aktív vizsga állapot
  let examState = {
    phase: "setup", // "setup" | "active" | "results"
    items: [],
    current: 0,
    secondsLeft: 0,
    totalSeconds: 0,
    elapsedSeconds: 0,
    timerId: null,
    reviewFilter: "all",
    lastSummary: null
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const s = JSON.parse(raw);
      streak = Number(s.streak) || 0;
      bestStreak = Number(s.bestStreak) || 0;
      correctCount = Number(s.correctCount) || 0;
      totalCount = Number(s.totalCount) || 0;
      missedIds = new Set(Array.isArray(s.missedIds) ? s.missedIds : []);
      examHistory = Array.isArray(s.examHistory) ? s.examHistory.slice(0, 8) : [];
      if (typeof s.examMinutes === "number" && Number.isFinite(s.examMinutes) && s.examMinutes >= 0) {
        examMinutes = s.examMinutes === 0 ? 0 : Math.min(180, Math.max(1, Math.floor(s.examMinutes)));
      }
      if (["mix", "vizsga", "uj"].includes(s.examSourceMode)) {
        examSourceMode = s.examSourceMode;
      }
      if (s.theme === "light") document.documentElement.classList.add("light");
    } catch (_) {}
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          streak,
          bestStreak,
          correctCount,
          totalCount,
          missedIds: [...missedIds],
          examHistory: examHistory.slice(0, 8),
          examMinutes,
          examSourceMode,
          theme: document.documentElement.classList.contains("light") ? "light" : "dark"
        })
      );
    } catch (_) {}
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function getPool(cat) {
    if (cat === "all") return QUESTIONS;
    if (cat === "trap") return QUESTIONS.filter((q) => q.trap);
    if (cat === "missed") return QUESTIONS.filter((q) => missedIds.has(q.id));
    return QUESTIONS.filter((q) => q.cat === cat);
  }

  function renderCats() {
    const bar = document.getElementById("cat-bar");
    bar.innerHTML = "";
    const allCats = [
      ...CATEGORIES,
      { key: "trap", label: "Csapdák / Javítottak" },
      { key: "missed", label: "Hibásak" }
    ];
    allCats.forEach((c) => {
      const count = getPool(c.key).length;
      if (c.key === "missed" && count === 0) return;
      const btn = document.createElement("button");
      let cls = "pill";
      if (c.key === "missed") cls += " warn";
      if (c.key === "trap") cls += " trap-pill";
      if (activeCat === c.key) cls += " active";
      btn.className = cls;
      btn.textContent = `${c.label} (${count})`;
      btn.onclick = () => selectCategory(c.key);
      bar.appendChild(btn);
    });
  }

  function updateStats() {
    document.getElementById("stat-streak").textContent = streak;
    document.getElementById("stat-best").textContent = bestStreak;
    const acc = totalCount ? Math.round((correctCount / totalCount) * 100) : 0;
    document.getElementById("stat-score").textContent = `${correctCount}/${totalCount} (${acc}%)`;

    const pct =
      mode === "sheet"
        ? 100
        : deck.length
        ? Math.round(((currentIdx + (answered || flashRevealed ? 1 : 0)) / deck.length) * 100)
        : 0;
    document.getElementById("progress-fill").style.width = `${Math.min(pct, 100)}%`;
  }

  function selectCategory(cat) {
    activeCat = cat;
    const pool = getPool(cat);
    if (pool.length === 0) {
      activeCat = "all";
      deck = shuffle(QUESTIONS);
    } else {
      deck = shuffle(pool);
    }
    currentIdx = 0;
    renderCats();
    renderCurrentView();
  }

  function setMode(newMode) {
    mode = newMode;
    document.querySelectorAll(".mode-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.mode === mode);
    });
    document.getElementById("practice-controls").classList.toggle("hidden", mode === "exam");
    document.getElementById("view-exam").classList.toggle("hidden", mode !== "exam");
    document.getElementById("view-quiz").classList.toggle("hidden", mode !== "quiz");
    document.getElementById("view-flash").classList.toggle("hidden", mode !== "flash");
    document.getElementById("view-sheet").classList.toggle("hidden", mode !== "sheet");
    renderCurrentView();
    syncPresenceMode();
    const modePaths = { exam: "/", quiz: "/gyakorlo", flash: "/kartyak", sheet: "/kerdesbank" };
    trackVirtualPageview(modePaths[mode] || "/");
  }

  function ensureDeckBounds() {
    if (currentIdx >= deck.length) {
      const pool = getPool(activeCat);
      if (pool.length === 0) {
        activeCat = "all";
        deck = shuffle(QUESTIONS);
        renderCats();
      } else {
        deck = shuffle(pool);
      }
      currentIdx = 0;
    }
  }

  function renderCurrentView() {
    if (mode === "exam") renderExamPhase();
    else if (mode === "quiz") showQuizQuestion();
    else if (mode === "flash") showFlashcard();
    else renderSheet();
    updateStats();
  }

  // ==========================================================================
  // 4. MOODLE VIZSGASZIMULÁTOR LOGIKA
  // ==========================================================================
  function syncExamSetupUI() {
    const customInput = document.getElementById("exam-custom-mins");
    const customWrap = document.getElementById("custom-time-wrap");
    const isPreset = [0, 15, 20, 40, 60].includes(examMinutes);

    document.querySelectorAll(".time-preset-btn").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.mins) === examMinutes);
    });
    if (customWrap) {
      customWrap.classList.toggle("is-custom", examMinutes > 0 && !isPreset);
    }
    if (customInput && document.activeElement !== customInput) {
      customInput.value = examMinutes > 0 ? String(examMinutes) : "";
    }

    document.querySelectorAll(".source-card").forEach((card) => {
      card.classList.toggle("active", card.dataset.source === examSourceMode);
    });

    const imscChecked = document.getElementById("exam-include-imsc").checked;
    const qCount = imscChecked ? 35 : 30;
    const timeText = examMinutes === 0 ? "időkorlát nélkül" : `${examMinutes} perc`;
    document.getElementById("btn-start-exam").textContent =
      `🎲 Vizsga indítása — ${qCount} kérdés • ${timeText}`;
  }

  function renderExamSetupSummary() {
    const vizsgaCount = QUESTIONS.filter((q) => q.source === "vizsga").length;
    document.getElementById("exam-bank-summary").innerHTML = `
      <div class="bank-stat-card">
        <span class="bank-stat-val">${QUESTIONS.length} db</span>
        <span class="bank-stat-lbl">Lektorált kérdés</span>
      </div>
      <div class="bank-stat-card">
        <span class="bank-stat-val">${vizsgaCount} db</span>
        <span class="bank-stat-lbl">Múltbeli vizsga & ZH</span>
      </div>
      <div class="bank-stat-card">
        <span class="bank-stat-val">${TEMPLATES.length} féle</span>
        <span class="bank-stat-lbl">Random számolás</span>
      </div>
      <div class="bank-stat-card">
        <span class="bank-stat-val">01–13.</span>
        <span class="bank-stat-lbl">Előadás & 3 labor</span>
      </div>
    `;

    const hBox = document.getElementById("exam-history-box");
    const hList = document.getElementById("exam-history-list");
    if (examHistory.length === 0) {
      hBox.classList.add("hidden");
      return;
    }
    hBox.classList.remove("hidden");
    hList.innerHTML = "";
    examHistory.forEach((h, i) => {
      const gradeCls = h.grade >= 4 ? "grade-pill-good" : h.grade >= 2 ? "grade-pill-mid" : "grade-pill-fail";
      const el = document.createElement("div");
      el.className = "history-chip";
      el.innerHTML = `
        <strong>#${examHistory.length - i}</strong>
        <span>${h.baseEarned}/${h.baseMax} (${h.pct}%)</span>
        <span class="pill-badge ${gradeCls}">${h.grade}-es</span>
        <span class="stat-muted">${h.timeStr}</span>
      `;
      hList.appendChild(el);
    });
  }

  function stopExamTimer() {
    if (examState.timerId !== null) {
      clearInterval(examState.timerId);
      examState.timerId = null;
    }
  }

  function updateTimerDisplay() {
    const el = document.getElementById("exam-timer");
    if (examState.totalSeconds === 0) {
      el.textContent = "∞ Korlátlan";
      el.className = "timer-pill";
      return;
    }
    el.textContent = formatMMSS(examState.secondsLeft);
    el.className = "timer-pill";
    const warnSec = Math.min(600, Math.max(60, Math.floor(examState.totalSeconds * 0.25)));
    const dangerSec = Math.min(300, Math.max(30, Math.floor(examState.totalSeconds * 0.125)));
    if (examState.secondsLeft <= dangerSec) el.classList.add("is-danger");
    else if (examState.secondsLeft <= warnSec) el.classList.add("is-warn");
  }

  function startNewExam() {
    stopExamTimer();
    const customInput = document.getElementById("exam-custom-mins");
    if (customInput) {
      const rawVal = customInput.value.trim();
      if (rawVal !== "") {
        const parsed = parseInt(rawVal, 10);
        if (Number.isFinite(parsed) && parsed >= 1) {
          examMinutes = Math.min(180, parsed);
        }
      }
    }
    const sourceMode = examSourceMode;
    const mins = examMinutes;
    const shuffleOrder = document.getElementById("exam-shuffle-order").checked;
    const includeImsc = document.getElementById("exam-include-imsc").checked;
    saveState();

    examState.items = buildRandomExam({
      questions: QUESTIONS,
      templates: TEMPLATES,
      blueprint: BLUEPRINT,
      sourceMode,
      shuffleOrder,
      includeImsc
    });
    examState.current = 0;
    examState.phase = "active";
    examState.totalSeconds = mins * 60;
    examState.secondsLeft = mins * 60;
    examState.elapsedSeconds = 0;
    examState.reviewFilter = "all";
    document.getElementById("exam-confirm-box").classList.add("hidden");
    syncPresenceMode();

    if (examState.totalSeconds > 0) {
      examState.timerId = setInterval(() => {
        examState.secondsLeft--;
        examState.elapsedSeconds++;
        updateTimerDisplay();
        if (examState.secondsLeft <= 0) {
          finishExam();
        }
      }, 1000);
    } else {
      examState.timerId = setInterval(() => {
        examState.elapsedSeconds++;
      }, 1000);
    }

    renderExamPhase();
    trackVirtualPageview("/vizsga");
  }

  function renderExamPhase() {
    document.getElementById("exam-setup").classList.toggle("hidden", examState.phase !== "setup");
    document.getElementById("exam-active").classList.toggle("hidden", examState.phase !== "active");
    document.getElementById("exam-results").classList.toggle("hidden", examState.phase !== "results");

    if (examState.phase === "setup") {
      syncExamSetupUI();
      renderExamSetupSummary();
    } else if (examState.phase === "active") {
      renderActiveExamQuestion();
      renderExamNavGrid();
      updateTimerDisplay();
    } else if (examState.phase === "results") {
      renderExamResults();
    }
  }

  function renderActiveExamQuestion() {
    const items = examState.items;
    if (!items.length) return;
    const item = items[examState.current];

    document.getElementById("exam-q-num").textContent = item.imsc
      ? `IMSC Kérdés (${item.slotLabel}) • ${examState.current + 1} / ${items.length}`
      : `Kérdés ${examState.current + 1} / ${items.length}`;
    document.getElementById("exam-q-pts").textContent = `${item.points} pont`;
    document.getElementById("exam-q-tag").textContent = item.tag;

    const flagBtn = document.getElementById("exam-flag-btn");
    flagBtn.classList.toggle("is-flagged", item.flagged);
    flagBtn.textContent = item.flagged ? "⚑ Megjelölve" : "⚑ Megjelölés";

    document.getElementById("exam-q-prompt").innerHTML = renderMath(item.q);

    const optBox = document.getElementById("exam-options");
    optBox.innerHTML = "";
    item.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "exam-opt" + (item.chosenIdx === idx ? " is-selected" : "");
      btn.innerHTML = `<span class="opt-key">${LETTERS[idx]}</span><span>${renderMath(opt.text)}</span>`;
      btn.onclick = () => {
        item.chosenIdx = idx;
        renderActiveExamQuestion();
        renderExamNavGrid();
      };
      optBox.appendChild(btn);
    });

    document.getElementById("exam-prev").disabled = examState.current === 0;
    const nextBtn = document.getElementById("exam-next");
    nextBtn.textContent = examState.current === items.length - 1 ? "Összesítéshez →" : "Következő →";
  }

  function renderExamNavGrid() {
    const grid = document.getElementById("exam-nav-grid");
    grid.innerHTML = "";
    let answeredNum = 0;

    examState.items.forEach((item, idx) => {
      if (item.chosenIdx !== null) answeredNum++;
      const cell = document.createElement("button");
      let cls = "nav-cell";
      if (item.chosenIdx !== null) cls += " is-answered";
      if (idx === examState.current) cls += " is-current";
      if (item.flagged) cls += " is-flagged";
      cell.className = cls;
      cell.textContent = item.slotLabel;
      cell.onclick = () => {
        examState.current = idx;
        renderActiveExamQuestion();
        renderExamNavGrid();
      };
      grid.appendChild(cell);
    });

    document.getElementById("exam-answered-count").textContent =
      `Megválaszolva: ${answeredNum} / ${examState.items.length}`;
    const mobileJump = document.getElementById("exam-mobile-nav-jump");
    if (mobileJump) {
      mobileJump.textContent = `▦ ${answeredNum}/${examState.items.length}`;
    }
    const progressFill = document.getElementById("exam-progress-fill");
    if (progressFill) {
      const pctDone = examState.items.length ? Math.round((answeredNum / examState.items.length) * 100) : 0;
      progressFill.style.width = `${pctDone}%`;
    }
  }

  function requestExamSubmit() {
    const unanswered = examState.items.filter((i) => i.chosenIdx === null).length;
    if (unanswered === 0) {
      finishExam();
      return;
    }
    const box = document.getElementById("exam-confirm-box");
    document.getElementById("exam-confirm-msg").textContent =
      `Még ${unanswered} megválaszolatlan kérdésed van! Rossz válaszért NINCS pontlevonás — biztosan leadod most?`;
    box.classList.remove("hidden");
  }

  function finishExam() {
    stopExamTimer();
    document.getElementById("exam-confirm-box").classList.add("hidden");
    const summary = gradeExam(examState.items);
    examState.lastSummary = summary;
    examState.phase = "results";

    // Elrontott statikus kérdések rögzítése a gyakorló "Hibásak" pakliba
    examState.items.forEach((item) => {
      if (typeof item.id === "number") {
        if (item.chosenIdx === item.correctIdx) missedIds.delete(item.id);
        else missedIds.add(item.id);
      }
    });

    examHistory.unshift({
      baseEarned: summary.baseEarned,
      baseMax: summary.baseMax,
      pct: summary.pct,
      grade: summary.grade,
      timeStr: formatMMSS(examState.elapsedSeconds)
    });
    examHistory = examHistory.slice(0, 8);
    saveState();
    renderCats();
    renderExamPhase();
    syncPresenceMode();
    trackVirtualPageview("/vizsga-eredmeny");
    submitCommunityExamResult(summary);
    if (typeof window !== "undefined" && window.scrollTo) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (summary.grade === 5) {
      launchGradeFiveCelebration();
    }
  }

  function renderExamResults() {
    const s = examState.lastSummary;
    if (!s) return;

    const isFive = s.grade === 5;
    const heroCard = document.getElementById("res-hero-card");
    if (heroCard) {
      heroCard.classList.toggle("is-grade-five", isFive);
    }

    const badge = document.getElementById("res-grade-badge");
    badge.className = `grade-badge ${s.gradeClass}${isFive ? " is-grade-five" : ""}`;
    badge.textContent = isFive ? `🏆 ${s.gradeLabel}` : s.gradeLabel;
    if (isFive) {
      badge.title = "Kattints az ünneplés újrajátszásához!";
      badge.onclick = launchGradeFiveCelebration;
    } else {
      badge.title = "";
      badge.onclick = null;
    }

    document.getElementById("res-score").textContent = `${s.baseEarned} / ${s.baseMax} pont`;
    const timeLimitPart = examState.totalSeconds > 0 ? ` / ${formatMMSS(examState.totalSeconds)}` : "";
    document.getElementById("res-pct").textContent = `${s.pct}% • Idő: ${formatMMSS(examState.elapsedSeconds)}${timeLimitPart}`;

    const imscNote = document.getElementById("res-imsc-note");
    if (s.imscMax > 0) {
      imscNote.classList.remove("hidden");
      imscNote.textContent = `IMSC zóna: ${s.imscEarned} / ${s.imscMax} pont • Összesen: ${s.totalEarned} / ${s.totalMax}`;
    } else {
      imscNote.classList.add("hidden");
    }

    const missedStaticCount = examState.items.filter(
      (i) => typeof i.id === "number" && i.chosenIdx !== i.correctIdx
    ).length;
    const practiceBtn = document.getElementById("res-practice-missed");
    if (missedStaticCount > 0 || missedIds.size > 0) {
      practiceBtn.classList.remove("hidden");
      practiceBtn.textContent = `🔥 Elrontottak begyakorlása (${missedIds.size} db)`;
    } else {
      practiceBtn.classList.add("hidden");
    }

    // Témakörönkénti bontás
    const bdBox = document.getElementById("res-topic-breakdown");
    bdBox.innerHTML = "";
    CATEGORIES.filter((c) => c.key !== "all").forEach((c) => {
      const stat = s.byCat[c.key];
      if (!stat) return;
      const p = Math.round((stat.ok / stat.total) * 100);
      const fillCls = p >= 70 ? "ok" : p < 50 ? "bad" : "";
      const card = document.createElement("div");
      card.className = "bd-item";
      card.innerHTML = `
        <div class="bd-top"><span>${c.label}</span><span>${stat.ok}/${stat.total} (${p}%)</span></div>
        <div class="bd-bar"><div class="bd-fill ${fillCls}" style="width:${p}%"></div></div>
      `;
      bdBox.appendChild(card);
    });

    renderReviewFilters();
    renderReviewList();
    renderCommunityStats();
  }

  function renderReviewFilters() {
    const items = examState.items;
    const wrongCount = items.filter((i) => i.chosenIdx !== i.correctIdx).length;
    const flagCount = items.filter((i) => i.flagged).length;
    const trapCount = items.filter((i) => i.trap).length;

    const defs = [
      { key: "all", label: `Mind (${items.length})` },
      { key: "wrong", label: `Hibás / Üres (${wrongCount})` },
      { key: "flagged", label: `Megjelölt (${flagCount})` },
      { key: "trap", label: `Csapdák (${trapCount})` }
    ];

    const bar = document.getElementById("res-filter-bar");
    bar.innerHTML = "";
    defs.forEach((d) => {
      const btn = document.createElement("button");
      btn.className = "pill" + (examState.reviewFilter === d.key ? " active" : "");
      btn.textContent = d.label;
      btn.onclick = () => {
        examState.reviewFilter = d.key;
        renderReviewFilters();
        renderReviewList();
      };
      bar.appendChild(btn);
    });
  }

  function renderReviewList() {
    const list = document.getElementById("res-review-list");
    list.innerHTML = "";

    const filtered = examState.items.filter((item) => {
      if (examState.reviewFilter === "wrong") return item.chosenIdx !== item.correctIdx;
      if (examState.reviewFilter === "flagged") return item.flagged;
      if (examState.reviewFilter === "trap") return item.trap;
      return true;
    });

    if (filtered.length === 0) {
      list.innerHTML = `<div class="sheet-item" style="text-align:center;color:var(--muted)">Nincs ilyen kérdés ebben a nézetben.</div>`;
      return;
    }

    filtered.forEach((item) => {
      const ok = item.chosenIdx === item.correctIdx;
      const el = document.createElement("div");
      el.className = `review-item ${ok ? "rev-ok" : "rev-err"}`;

      const statusBadge = ok
        ? `<span class="badge-ok">✓ Helyes (+${item.points} p)</span>`
        : item.chosenIdx === null
        ? `<span class="badge-err">○ Üresen maradt (0 p)</span>`
        : `<span class="badge-err">✗ Hibás (választott: ${LETTERS[item.chosenIdx]})</span>`;

      const optsHtml = item.options
        .map((opt, idx) => {
          let cls = "rev-opt";
          if (idx === item.correctIdx) cls += " is-right";
          else if (idx === item.chosenIdx) cls += " is-user-wrong";
          return `<div class="${cls}"><strong>${LETTERS[idx]})</strong> ${renderMath(opt.text)}</div>`;
        })
        .join("");

      el.innerHTML = `
        <div class="review-top">
          <span><strong>#${item.slotLabel}</strong> • ${item.tag} ${item.trap ? `<span class="badge-trap">Csapda / Javítás</span>` : ""}</span>
          <span>${statusBadge}</span>
        </div>
        <div class="review-q">${renderMath(item.q)}</div>
        <div class="review-opts">${optsHtml}</div>
        <div class="review-why">${renderMath(item.why)}</div>
      `;
      list.appendChild(el);
    });
  }

  // ==========================================================================
  // 5. GYAKORLÓ KVÍZ MÓD
  // ==========================================================================
  function showQuizQuestion() {
    ensureDeckBounds();
    answered = false;
    const item = deck[currentIdx];

    document.getElementById("q-tag").textContent = item.tag + (item.trap ? " • ⚠ Csapda" : "");
    document.getElementById("q-counter").textContent = `${currentIdx + 1} / ${deck.length}`;
    document.getElementById("q-prompt").innerHTML = renderMath(item.q);

    currentOptions = shuffle([
      { text: item.a, ok: true },
      ...item.w.map((w) => ({ text: w, ok: false }))
    ]);

    const grid = document.getElementById("options-grid");
    grid.innerHTML = "";
    currentOptions.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "opt-btn";
      btn.innerHTML = `<span class="opt-key">${LETTERS[i]}</span><span>${renderMath(opt.text)}</span>`;
      btn.onclick = () => selectOption(i);
      grid.appendChild(btn);
    });

    const fb = document.getElementById("feedback-text");
    fb.className = "feedback-text";
    fb.innerHTML = `<span class="desktop-hint">Billentyűparancsok: <kbd>1</kbd>–<kbd>4</kbd> vagy <kbd>A</kbd>–<kbd>D</kbd> válasz, <kbd>Enter</kbd> következő.</span><span class="mobile-hint">Válassz egy választ az azonnali kiértékeléshez!</span>`;
    document.getElementById("btn-next").classList.add("hidden");
    updateStats();
  }

  function selectOption(idx) {
    if (answered) return;
    answered = true;
    totalCount++;
    const item = deck[currentIdx];
    const chosen = currentOptions[idx];
    const buttons = document.querySelectorAll("#options-grid .opt-btn");

    buttons.forEach((b, i) => {
      b.disabled = true;
      if (currentOptions[i].ok) b.classList.add("opt-correct");
      else if (i === idx) b.classList.add("opt-wrong");
      else b.classList.add("opt-dim");
    });

    const fb = document.getElementById("feedback-text");
    fb.className = "feedback-text active";
    if (chosen.ok) {
      correctCount++;
      streak++;
      if (streak > bestStreak) bestStreak = streak;
      missedIds.delete(item.id);
      fb.innerHTML = `<span class="badge-ok">✓ Telitalálat!</span> ${renderMath(item.why)}`;
    } else {
      streak = 0;
      missedIds.add(item.id);
      const insertAt = Math.min(currentIdx + 3, deck.length);
      deck.splice(insertAt, 0, item);
      fb.innerHTML = `<span class="badge-err">✗ Elcsúszott</span> (3 kérdés múlva visszajön!) — ${renderMath(item.why)}`;
    }

    document.getElementById("btn-next").classList.remove("hidden");
    saveState();
    renderCats();
    updateStats();
  }

  function nextQuizQuestion() {
    currentIdx++;
    showQuizQuestion();
  }

  // ==========================================================================
  // 6. FLASHCARD MÓD
  // ==========================================================================
  function showFlashcard() {
    ensureDeckBounds();
    flashRevealed = false;
    const item = deck[currentIdx];

    document.getElementById("fc-tag").textContent = item.tag + (item.trap ? " • ⚠ Csapda" : "");
    document.getElementById("fc-counter").textContent = `${currentIdx + 1} / ${deck.length}`;
    document.getElementById("fc-question").innerHTML = renderMath(item.q);
    document.getElementById("fc-answer").innerHTML = renderMath(item.a);
    document.getElementById("fc-why").innerHTML = renderMath(item.why);

    document.getElementById("fc-reveal-box").classList.add("hidden");
    document.getElementById("fc-hint").classList.remove("hidden");
    document.getElementById("fc-actions").classList.add("hidden");
    updateStats();
  }

  function revealFlashcard() {
    if (flashRevealed) return;
    flashRevealed = true;
    document.getElementById("fc-reveal-box").classList.remove("hidden");
    document.getElementById("fc-hint").classList.add("hidden");
    document.getElementById("fc-actions").classList.remove("hidden");
    updateStats();
  }

  function gradeFlashcard(knewIt) {
    if (!flashRevealed) return;
    totalCount++;
    const item = deck[currentIdx];
    if (knewIt) {
      correctCount++;
      streak++;
      if (streak > bestStreak) bestStreak = streak;
      missedIds.delete(item.id);
    } else {
      streak = 0;
      missedIds.add(item.id);
      const insertAt = Math.min(currentIdx + 3, deck.length);
      deck.splice(insertAt, 0, item);
    }
    saveState();
    renderCats();
    currentIdx++;
    showFlashcard();
  }

  // ==========================================================================
  // 7. KÉRDÉSBANK / KERESŐ NÉZET
  // ==========================================================================
  function renderSheet() {
    const query = (document.getElementById("sheet-search").value || "").trim().toLowerCase();
    const srcFilter = document.getElementById("sheet-source-filter").value;
    const list = document.getElementById("sheet-list");

    const pool = getPool(activeCat).filter((item) => {
      if (srcFilter === "vizsga" && item.source !== "vizsga") return false;
      if (srcFilter === "uj" && item.source !== "uj") return false;
      if (srcFilter === "imsc" && !item.imsc) return false;
      if (srcFilter === "trap" && !item.trap) return false;
      if (!query) return true;
      return (
        item.q.toLowerCase().includes(query) ||
        item.a.toLowerCase().includes(query) ||
        item.why.toLowerCase().includes(query) ||
        item.tag.toLowerCase().includes(query)
      );
    });

    list.innerHTML = "";
    const countEl = document.getElementById("sheet-count");
    if (countEl) {
      countEl.textContent = `${pool.length} kérdés`;
    }
    if (pool.length === 0) {
      list.innerHTML = `<div class="sheet-item" style="text-align:center;color:var(--muted)">Nincs találat a szűrésre.</div>`;
      return;
    }

    pool.forEach((item) => {
      const el = document.createElement("div");
      el.className = "sheet-item" + (missedIds.has(item.id) ? " is-missed" : "");
      el.innerHTML = `
        <div class="sheet-top">
          <span class="sheet-tag">#${item.id} • ${item.tag} ${item.trap ? "• ⚠ CSAPDA/JAVÍTÁS" : ""}</span>
          ${missedIds.has(item.id) ? `<span class="badge-err" style="font-size:0.75rem">Hibásnak jelölve</span>` : ""}
        </div>
        <div class="sheet-q">${renderMath(item.q)}</div>
        <div class="sheet-a">→ ${renderMath(item.a)}</div>
        <div class="sheet-why">${renderMath(item.why)}</div>
      `;
      list.appendChild(el);
    });
  }

  // ==========================================================================
  // 8. ÉLŐ JELENLÉT (EGYEDI LÁTOGATÓK + REALTIME / HELYI SZINKRON) & MEGOSZTÁS
  // ==========================================================================
  const VISITOR_STORAGE_KEY = "villalap_visitor_id_v1";
  const liveTabId =
    (typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}_${Math.random().toString(36).slice(2, 9)}`);

  function getPersistentLocalVisitorId() {
    try {
      const existing = localStorage.getItem(VISITOR_STORAGE_KEY);
      if (existing) return existing;
      const fresh = `loc_${liveTabId}`;
      localStorage.setItem(VISITOR_STORAGE_KEY, fresh);
      return fresh;
    } catch (e) {
      return `loc_${liveTabId}`;
    }
  }

  function getDeviceSignature() {
    const ua = (typeof navigator !== "undefined" && navigator.userAgent) || "";
    let os = "other";
    if (/iphone|ipad|ipod/i.test(ua)) os = "ios";
    else if (/android/i.test(ua)) os = "android";
    else if (/macintosh|mac os x/i.test(ua)) os = "mac";
    else if (/windows/i.test(ua)) os = "win";
    else if (/linux/i.test(ua)) os = "linux";

    let scr = "0x0@100";
    if (typeof window !== "undefined" && window.screen) {
      const w = Number(window.screen.width) || 0;
      const h = Number(window.screen.height) || 0;
      const dpr = Math.round((Number(window.devicePixelRatio) || 1) * 100);
      scr = `${Math.max(w, h)}x${Math.min(w, h)}@${dpr}`;
    }

    let tz = "tz";
    try {
      tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "tz";
    } catch (e) {}

    return `${os}|${scr}|${tz}`;
  }

  function renderGradeBarsHTML(stats, highlightGrade = null, emptyNote = "") {
    const gMap = (stats && stats.grades) || {};
    const total = Number((stats && stats.totalExams) || 0);
    const defs = [
      { grade: 5, label: "5 — Jeles" },
      { grade: 4, label: "4 — Jó" },
      { grade: 3, label: "3 — Közepes" },
      { grade: 2, label: "2 — Elégséges" },
      { grade: 1, label: "1 — Elégtelen" }
    ];
    const counts = defs.map((d) => Number(gMap[String(d.grade)] || 0));
    const maxCount = Math.max(1, ...counts);

    let html = defs
      .map((d, idx) => {
        const c = counts[idx];
        const sharePct = total > 0 ? Math.round((c / total) * 100) : 0;
        const barPct = total > 0 && c > 0 ? Math.max(4, Math.round((c / maxCount) * 100)) : 0;
        const activeCls = highlightGrade === d.grade ? " is-user-grade" : "";
        return `
          <div class="grade-row${activeCls}">
            <span class="grade-row-label">${d.label}</span>
            <div class="grade-bar-track">
              <div class="grade-bar-fill g-fill-${d.grade}" style="width:${barPct}%"></div>
            </div>
            <span class="grade-row-count">${c} db • ${sharePct}%</span>
          </div>
        `;
      })
      .join("");

    if (emptyNote) {
      html += `<div class="comm-note">${emptyNote}</div>`;
    }
    return html;
  }

  function renderCommunityStats() {
    const setupBox = document.getElementById("community-stats-box");
    const resBox = document.getElementById("res-community-box");
    if (!communityStats) {
      if (setupBox) setupBox.classList.add("hidden");
      if (resBox) resBox.classList.add("hidden");
      return;
    }

    const totalExams = Number(communityStats.totalExams || 0);
    const uniqueVisitors = Number(communityStats.uniqueVisitors || 0);
    const avgPct = Number(communityStats.avgPct || 0);
    const avgGrade = Number(communityStats.avgGrade || 0);
    const passRatePct = Number(communityStats.passRatePct || 0);
    const avgSeconds = Number(communityStats.avgSeconds || 0);

    if (setupBox) {
      setupBox.classList.remove("hidden");
      const visitorsLbl = document.getElementById("comm-visitors-label");
      if (visitorsLbl) {
        visitorsLbl.textContent = `👥 ${uniqueVisitors} egyedi látogató`;
      }
      const kpiGrid = document.getElementById("comm-kpi-grid");
      if (kpiGrid) {
        kpiGrid.innerHTML = `
          <div class="comm-kpi">
            <span class="comm-kpi-val">${totalExams} db</span>
            <span class="comm-kpi-lbl">Leadott vizsga</span>
          </div>
          <div class="comm-kpi">
            <span class="comm-kpi-val">${totalExams > 0 ? `${avgPct}%` : "–"}</span>
            <span class="comm-kpi-lbl">Átlagos eredmény</span>
          </div>
          <div class="comm-kpi">
            <span class="comm-kpi-val">${totalExams > 0 ? `${avgGrade.toFixed(2)}` : "–"}</span>
            <span class="comm-kpi-lbl">Átlagjegy</span>
          </div>
          <div class="comm-kpi">
            <span class="comm-kpi-val">${totalExams > 0 ? `${passRatePct}% • ${formatMMSS(avgSeconds)}` : "–"}</span>
            <span class="comm-kpi-lbl">Átment • Átlagidő</span>
          </div>
        `;
      }
      const gradeBars = document.getElementById("comm-grade-bars");
      if (gradeBars) {
        const note = totalExams === 0 ? "Még nincs rögzített vizsga — írj egyet elsőként!" : "";
        gradeBars.innerHTML = renderGradeBarsHTML(communityStats, null, note);
      }
    }

    if (resBox) {
      const s = examState.lastSummary;
      if (examState.phase === "results" && s) {
        resBox.classList.remove("hidden");
        const cmpEl = document.getElementById("res-comm-compare");
        if (cmpEl) {
          if (totalExams > 0) {
            const diff = Math.round((s.pct - avgPct) * 10) / 10;
            const diffStr = diff > 0 ? `+${diff}% az átlag felett` : diff < 0 ? `${diff}% az átlaghoz képest` : "Pont a közösségi átlag";
            cmpEl.textContent = `${totalExams} vizsga • Átlag: ${avgPct}% (${diffStr})`;
          } else {
            cmpEl.textContent = "Közösségi megoszlás";
          }
        }
        const resBars = document.getElementById("res-comm-grade-bars");
        if (resBars) {
          const note = !lastExamQualifiedForStats
            ? "Legalább 5 megválaszolt kérdés és 10 mp szükséges a közösségi statisztikába kerüléshez."
            : "";
          resBars.innerHTML = renderGradeBarsHTML(communityStats, s.grade, note);
        }
      } else {
        resBox.classList.add("hidden");
      }
    }
  }

  async function resolveVisitorId(cfg) {
    const sig = getDeviceSignature();
    const cacheKey = `villalap_net_vid_${sig}`;
    let cachedVid = null;
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached && cached.startsWith("v_")) cachedVid = cached;
    } catch (e) {}

    const baseUrl = String(cfg.supabaseUrl || "").trim().replace(/\/+$/, "");
    const anonKey = String(cfg.supabaseAnonKey || "").trim();
    if (!baseUrl || !anonKey) return cachedVid || getPersistentLocalVisitorId();

    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 3000) : null;
    try {
      const res = await fetch(`${baseUrl}/functions/v1/visitor-id`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: anonKey
        },
        body: JSON.stringify({ sig, action: "visit" }),
        signal: controller ? controller.signal : undefined
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.stats) {
          communityStats = data.stats;
          renderCommunityStats();
        }
        if (data && typeof data.visitorId === "string" && data.visitorId.startsWith("v_")) {
          try {
            sessionStorage.setItem(cacheKey, data.visitorId);
          } catch (e) {}
          return data.visitorId;
        }
      }
    } catch (e) {
      // Hálózati/timeout hiba esetén visszalépünk a gyorsítótárazott vagy tartós helyi azonosítóra
    } finally {
      if (timer) clearTimeout(timer);
    }

    return cachedVid || getPersistentLocalVisitorId();
  }

  async function submitCommunityExamResult(summary) {
    if (!summary) return;
    const answeredCount = examState.items.filter((i) => i.chosenIdx !== null).length;
    lastExamQualifiedForStats = answeredCount >= 5 && examState.elapsedSeconds >= 10;

    const cfg = window.VILLALAP_LIVE_CONFIG || {};
    const baseUrl = String(cfg.supabaseUrl || "").trim().replace(/\/+$/, "");
    const anonKey = String(cfg.supabaseAnonKey || "").trim();
    const canFetch =
      baseUrl.length > 0 &&
      anonKey.length > 0 &&
      (typeof navigator === "undefined" || navigator.onLine !== false);

    if (!canFetch) {
      broadcastExamFinished(summary, null);
      return;
    }

    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 4000) : null;
    let latestStats = null;
    try {
      const res = await fetch(`${baseUrl}/functions/v1/visitor-id`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: anonKey
        },
        body: JSON.stringify({
          action: "submit_exam",
          sig: getDeviceSignature(),
          baseEarned: summary.baseEarned,
          baseMax: summary.baseMax,
          imscEarned: summary.imscEarned,
          imscMax: summary.imscMax,
          elapsedSeconds: examState.elapsedSeconds,
          answeredCount,
          sourceMode: examSourceMode
        }),
        signal: controller ? controller.signal : undefined
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.stats) {
          latestStats = data.stats;
          communityStats = data.stats;
          renderCommunityStats();
        }
      }
    } catch (e) {
    } finally {
      if (timer) clearTimeout(timer);
    }

    broadcastExamFinished(summary, latestStats);
  }

  let activeVisitorId = getPersistentLocalVisitorId();
  let liveChannel = null;
  let localBroadcast = null;
  const localPeers = new Map();
  let toastTimer = null;

  function currentPresenceMode() {
    if (mode === "exam" && examState.phase === "active") return "exam";
    if (mode === "quiz" || mode === "flash") return "practice";
    return "browse";
  }

  function renderPresencePill(onlineCount, inExamCount, isRemote) {
    const pill = document.getElementById("live-presence-pill");
    if (!pill) return;
    if (isRemote) {
      pill.classList.add("is-live");
      pill.textContent = `🟢 ${onlineCount} sorstárs online • 📝 ${inExamCount} épp vizsgát ír`;
    } else if (onlineCount > 1 || inExamCount > 0) {
      pill.classList.remove("is-live");
      pill.textContent = `🟢 ${onlineCount} fő online • 📝 ${inExamCount} vizsgázik`;
    } else {
      pill.classList.remove("is-live");
      pill.textContent =
        typeof navigator !== "undefined" && navigator.onLine === false
          ? "🟢 Offline gyakorlómód"
          : "🟢 1 fő online";
    }
  }

  function showLiveToast(text) {
    const toast = document.getElementById("live-toast");
    if (!toast) return;
    toast.textContent = text;
    toast.classList.remove("hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add("hidden");
    }, 5200);
  }

  function syncLocalPeersView() {
    const now = Date.now();
    for (const [id, info] of localPeers.entries()) {
      if (id !== liveTabId && now - info.ts > 16000) localPeers.delete(id);
    }
    localPeers.set(liveTabId, { visitorId: activeVisitorId, mode: currentPresenceMode(), ts: now });
    const byVisitor = new Map();
    for (const info of localPeers.values()) {
      const vid = info.visitorId || liveTabId;
      byVisitor.set(vid, (byVisitor.get(vid) === true) || info.mode === "exam");
    }
    let inExam = 0;
    for (const isExam of byVisitor.values()) {
      if (isExam) inExam++;
    }
    renderPresencePill(Math.max(1, byVisitor.size), inExam, false);
  }

  function syncPresenceMode() {
    const payload = { mode: currentPresenceMode(), ts: Date.now() };
    if (liveChannel) {
      liveChannel
        .track({ visitorId: activeVisitorId, tabId: liveTabId, mode: payload.mode })
        .catch(() => {});
    } else if (localBroadcast) {
      syncLocalPeersView();
      try {
        localBroadcast.postMessage({
          type: "ping",
          id: liveTabId,
          visitorId: activeVisitorId,
          mode: payload.mode
        });
      } catch (e) {}
    } else {
      renderPresencePill(1, payload.mode === "exam" ? 1 : 0, false);
    }
  }

  function broadcastExamFinished(summary, stats = null) {
    if (!summary) return;
    if (liveChannel) {
      liveChannel
        .send({
          type: "broadcast",
          event: "exam_finished",
          payload: {
            visitorId: activeVisitorId,
            tabId: liveTabId,
            baseEarned: summary.baseEarned,
            baseMax: summary.baseMax,
            grade: summary.grade,
            stats
          }
        })
        .catch(() => {});
    } else if (localBroadcast) {
      try {
        localBroadcast.postMessage({
          type: "exam_finished",
          id: liveTabId,
          visitorId: activeVisitorId,
          baseEarned: summary.baseEarned,
          baseMax: summary.baseMax,
          grade: summary.grade
        });
      } catch (e) {}
    }
  }

  function initLivePresence() {
    const cfg = window.VILLALAP_LIVE_CONFIG || {};
    const hasSupabase =
      typeof cfg.supabaseUrl === "string" &&
      cfg.supabaseUrl.trim().length > 0 &&
      typeof cfg.supabaseAnonKey === "string" &&
      cfg.supabaseAnonKey.trim().length > 0 &&
      (typeof navigator === "undefined" || navigator.onLine !== false);

    if (hasSupabase) {
      const pill = document.getElementById("live-presence-pill");
      if (pill) pill.textContent = "🟢 Kapcsolódás...";

      const visitorPromise = resolveVisitorId(cfg);

      const startSupabase = async () => {
        if (!window.supabase || typeof window.supabase.createClient !== "function") return;
        activeVisitorId = await visitorPromise;
        const client = window.supabase.createClient(cfg.supabaseUrl.trim(), cfg.supabaseAnonKey.trim());
        const chName = (cfg.channelName || "villalap-2026-live").trim();
        liveChannel = client.channel(chName, {
          config: { presence: { key: liveTabId } }
        });

        liveChannel.on("presence", { event: "sync" }, () => {
          const stats = aggregatePresenceState(liveChannel.presenceState());
          renderPresencePill(stats.onlineCount, stats.inExamCount, true);
        });

        liveChannel.on("broadcast", { event: "exam_finished" }, (msg) => {
          const p = msg && msg.payload;
          if (!p) return;
          if (p.stats) {
            communityStats = p.stats;
            renderCommunityStats();
          }
          if (p.visitorId === activeVisitorId || p.tabId === liveTabId) return;
          showLiveToast(`🎉 Valaki épp végzett a vizsgával: ${p.baseEarned}/${p.baseMax} (${p.grade}-es)!`);
        });

        liveChannel.subscribe((status) => {
          if (status === "SUBSCRIBED") {
            syncPresenceMode();
          }
        });

        window.addEventListener("beforeunload", () => {
          if (liveChannel) liveChannel.untrack().catch(() => {});
        });
      };

      if (window.supabase) {
        startSupabase();
      } else {
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js";
        script.async = true;
        script.onload = startSupabase;
        script.onerror = () => syncPresenceMode();
        document.head.appendChild(script);
      }
      return;
    }

    if (typeof BroadcastChannel !== "undefined") {
      localBroadcast = new BroadcastChannel("villalap_local_presence");
      localBroadcast.onmessage = (ev) => {
        const d = ev.data || {};
        if (!d.id || d.id === liveTabId) return;
        if (d.type === "ping" || d.type === "hello") {
          localPeers.set(d.id, {
            visitorId: d.visitorId || d.id,
            mode: d.mode || "browse",
            ts: Date.now()
          });
          if (d.type === "hello") {
            try {
              localBroadcast.postMessage({
                type: "ping",
                id: liveTabId,
                visitorId: activeVisitorId,
                mode: currentPresenceMode()
              });
            } catch (e) {}
          }
          syncLocalPeersView();
        } else if (d.type === "bye") {
          localPeers.delete(d.id);
          syncLocalPeersView();
        } else if (d.type === "exam_finished") {
          if (d.visitorId && d.visitorId === activeVisitorId) return;
          showLiveToast(`🎉 Egy másik eszközön végzett a vizsga: ${d.baseEarned}/${d.baseMax} (${d.grade}-es)!`);
        }
      };
      try {
        localBroadcast.postMessage({
          type: "hello",
          id: liveTabId,
          visitorId: activeVisitorId,
          mode: currentPresenceMode()
        });
      } catch (e) {}
      setInterval(syncPresenceMode, 6000);
      window.addEventListener("beforeunload", () => {
        try {
          localBroadcast.postMessage({ type: "bye", id: liveTabId });
        } catch (e) {}
      });
    }

    syncPresenceMode();
  }

  function copyResultSummary() {
    const s = examState.lastSummary;
    if (!s) return;
    const marks = examState.items.map((item) => {
      if (item.chosenIdx === null) return "⬜";
      return item.chosenIdx === item.correctIdx ? "🟩" : "🟥";
    });
    const rows = [];
    for (let i = 0; i < marks.length; i += 10) {
      rows.push(marks.slice(i, i + 10).join(""));
    }
    const imscPart = s.imscMax > 0 ? ` | IMSC: ${s.imscEarned}/${s.imscMax}` : "";
    const urlPart =
      typeof window !== "undefined" && /^https?:/.test(window.location.href)
        ? `\n${window.location.href}`
        : "";
    const text =
      `⚡ Villalap Moodle Szimulátor — ${s.baseEarned}/${s.baseMax} (${s.pct}%, ${s.grade}-es)${imscPart}\n` +
      `⏱ Idő: ${formatMMSS(examState.elapsedSeconds)}\n` +
      rows.join("\n") +
      urlPart;

    const btn = document.getElementById("res-share-btn");
    const markCopied = () => {
      if (!btn) return;
      btn.textContent = "✓ Vágólapra másolva!";
      btn.classList.add("is-copied");
      setTimeout(() => {
        btn.textContent = "📋 Eredmény másolása";
        btn.classList.remove("is-copied");
      }, 2200);
    };

    if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(markCopied)
        .catch(() => {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          try {
            document.execCommand("copy");
            markCopied();
          } catch (e) {}
          document.body.removeChild(ta);
        });
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        markCopied();
      } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  // ==========================================================================
  // 8B. JELES (5-ÖS) FULLSCREEN RÉSZECSKE-ÜNNEPLÉS (HANG NÉLKÜL)
  // ==========================================================================
  let celebrationRafId = null;
  let celebrationTimers = [];
  let celebrationResizeHandler = null;

  function launchGradeFiveCelebration() {
    const canvas = document.getElementById("celebration-canvas");
    if (!canvas || typeof canvas.getContext !== "function") return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (celebrationRafId !== null) {
      cancelAnimationFrame(celebrationRafId);
      celebrationRafId = null;
    }
    celebrationTimers.forEach((t) => clearTimeout(t));
    celebrationTimers = [];
    if (celebrationResizeHandler) {
      window.removeEventListener("resize", celebrationResizeHandler);
      celebrationResizeHandler = null;
    }

    canvas.classList.remove("hidden");

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();
    celebrationResizeHandler = resizeCanvas;
    window.addEventListener("resize", celebrationResizeHandler);

    const palette = ["#22c55e", "#facc15", "#5b8cff", "#38bdf8", "#f472b6", "#a855f7", "#fb923c", "#4ade80"];
    const scale = width < 640 ? 0.65 : 1;
    const particles = [];
    const shockwaves = [];
    let pendingWaves = 3;

    const rand = (min, max) => min + Math.random() * (max - min);

    const spawnBurst = (x, y, count, angleMinDeg, angleMaxDeg, speedMin, speedMax) => {
      for (let i = 0; i < count; i++) {
        const angle = (rand(angleMinDeg, angleMaxDeg) * Math.PI) / 180;
        const speed = rand(speedMin, speedMax);
        const roll = Math.random();
        const shape = roll < 0.58 ? "ribbon" : roll < 0.82 ? "star" : "circle";
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: palette[Math.floor(Math.random() * palette.length)],
          shape,
          size: shape === "ribbon" ? rand(7, 13) : shape === "star" ? rand(5, 9) : rand(3, 6),
          aspect: rand(0.45, 0.72),
          tilt: rand(0, Math.PI * 2),
          tiltSpeed: rand(-0.22, 0.22),
          rotation: rand(0, Math.PI * 2),
          rotSpeed: rand(-0.14, 0.14),
          wobble: rand(0, Math.PI * 2),
          wobbleSpeed: rand(0.05, 0.12),
          life: 0,
          maxLife: rand(125, 210)
        });
      }
    };

    const drawStar = (c, outerR) => {
      const innerR = outerR * 0.42;
      c.beginPath();
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = (i * Math.PI) / 4;
        if (i === 0) c.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      c.closePath();
      c.fill();
    };

    // 1. ütem ("DÜ-"): kétoldali alsó ágyúk
    spawnBurst(width * 0.04, height * 0.78, Math.round(75 * scale), -72, -38, 12, 22);
    spawnBurst(width * 0.96, height * 0.78, Math.round(75 * scale), -142, -108, 12, 22);

    // 2. ütem ("-DŰ!"): központi robbanás + arany-zöld lökéshullám
    celebrationTimers.push(
      setTimeout(() => {
        pendingWaves--;
        spawnBurst(width * 0.5, height * 0.3, Math.round(95 * scale), 0, 360, 5, 17);
        shockwaves.push({
          x: width * 0.5,
          y: height * 0.3,
          r: 12,
          maxR: Math.min(width, height) * 0.36,
          alpha: 0.85,
          color: "#facc15"
        });
      }, 220)
    );

    // 3. és 4. csillag-ráadás tűzijáték
    celebrationTimers.push(
      setTimeout(() => {
        pendingWaves--;
        spawnBurst(width * 0.26, height * 0.24, Math.round(45 * scale), 0, 360, 4, 13);
      }, 620)
    );
    celebrationTimers.push(
      setTimeout(() => {
        pendingWaves--;
        spawnBurst(width * 0.74, height * 0.24, Math.round(45 * scale), 0, 360, 4, 13);
      }, 980)
    );

    let lastTs = performance.now();
    const tick = (now) => {
      const dtMs = Math.min(48, Math.max(4, now - lastTs));
      lastTs = now;
      const dt = dtMs / 16.6667;
      const drag = Math.pow(0.982, dt);

      ctx.clearRect(0, 0, width, height);

      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.r += (sw.maxR - sw.r) * Math.min(0.45, 0.11 * dt) + 2.2 * dt;
        sw.alpha -= 0.024 * dt;
        if (sw.alpha <= 0 || sw.r >= sw.maxR) {
          shockwaves.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, sw.alpha);
        ctx.strokeStyle = sw.color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife || p.y > height + 50) {
          particles.splice(i, 1);
          continue;
        }

        p.wobble += p.wobbleSpeed * dt;
        p.tilt += p.tiltSpeed * dt;
        p.rotation += p.rotSpeed * dt;
        p.vx = p.vx * drag + Math.sin(p.wobble) * 0.12 * dt;
        p.vy = p.vy * drag + 0.22 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const lifeRatio = p.life / p.maxLife;
        const alpha = lifeRatio > 0.72 ? Math.max(0, 1 - (lifeRatio - 0.72) / 0.28) : 1;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === "ribbon") {
          const h = p.size * p.aspect * Math.cos(p.tilt);
          ctx.fillRect(-p.size * 0.5, -h * 0.5, p.size, h);
        } else if (p.shape === "star") {
          drawStar(ctx, p.size);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (particles.length > 0 || shockwaves.length > 0 || pendingWaves > 0) {
        celebrationRafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
        canvas.classList.add("hidden");
        celebrationRafId = null;
        if (celebrationResizeHandler) {
          window.removeEventListener("resize", celebrationResizeHandler);
          celebrationResizeHandler = null;
        }
      }
    };

    celebrationRafId = requestAnimationFrame(tick);
  }

  // ==========================================================================
  // 9. ESEMÉNYKEZELŐK
  // ==========================================================================
  document.addEventListener("DOMContentLoaded", () => {
    loadState();

    document.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.onclick = () => setMode(btn.dataset.mode);
    });

    const themeBtn = document.getElementById("btn-theme");
    const syncThemeText = () => {
      themeBtn.textContent = document.documentElement.classList.contains("light") ? "🌙 Sötét" : "☀️ Világos";
    };
    themeBtn.onclick = () => {
      document.documentElement.classList.toggle("light");
      syncThemeText();
      saveState();
    };
    syncThemeText();

    // Vizsga beállítások & események
    document.querySelectorAll(".time-preset-btn").forEach((btn) => {
      btn.onclick = () => {
        examMinutes = Number(btn.dataset.mins);
        const customInput = document.getElementById("exam-custom-mins");
        if (customInput) customInput.value = examMinutes > 0 ? String(examMinutes) : "";
        saveState();
        syncExamSetupUI();
      };
    });

    const customMinsInput = document.getElementById("exam-custom-mins");
    customMinsInput.addEventListener("input", () => {
      const val = customMinsInput.value.trim();
      if (val === "") return;
      const n = parseInt(val, 10);
      if (Number.isFinite(n) && n >= 1) {
        examMinutes = Math.min(180, n);
        saveState();
        syncExamSetupUI();
      }
    });
    const commitCustomMins = () => {
      const val = customMinsInput.value.trim();
      if (val === "") {
        if (examMinutes !== 0) customMinsInput.value = String(examMinutes);
        syncExamSetupUI();
        return;
      }
      const n = parseInt(val, 10);
      if (!Number.isFinite(n) || n < 1) {
        examMinutes = 1;
      } else {
        examMinutes = Math.min(180, n);
      }
      customMinsInput.value = String(examMinutes);
      saveState();
      syncExamSetupUI();
    };
    customMinsInput.addEventListener("blur", commitCustomMins);
    customMinsInput.addEventListener("change", commitCustomMins);

    document.querySelectorAll(".source-card").forEach((card) => {
      card.onclick = () => {
        examSourceMode = card.dataset.source;
        saveState();
        syncExamSetupUI();
      };
    });

    document.getElementById("exam-include-imsc").onchange = syncExamSetupUI;

    document.getElementById("btn-start-exam").onclick = startNewExam;
    document.getElementById("exam-mobile-nav-jump").onclick = () => {
      const sidebar = document.getElementById("exam-sidebar");
      if (sidebar) sidebar.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    document.getElementById("res-new-exam").onclick = startNewExam;
    document.getElementById("res-share-btn").onclick = copyResultSummary;
    document.getElementById("res-back-setup").onclick = () => {
      examState.phase = "setup";
      renderExamPhase();
      syncPresenceMode();
    };
    document.getElementById("res-practice-missed").onclick = () => {
      setMode("quiz");
      selectCategory("missed");
    };
    document.getElementById("btn-clear-history").onclick = () => {
      examHistory = [];
      saveState();
      renderExamSetupSummary();
    };

    document.getElementById("exam-flag-btn").onclick = () => {
      const item = examState.items[examState.current];
      if (!item) return;
      item.flagged = !item.flagged;
      renderActiveExamQuestion();
      renderExamNavGrid();
    };
    document.getElementById("exam-clear").onclick = () => {
      const item = examState.items[examState.current];
      if (!item) return;
      item.chosenIdx = null;
      renderActiveExamQuestion();
      renderExamNavGrid();
    };
    document.getElementById("exam-prev").onclick = () => {
      if (examState.current > 0) {
        examState.current--;
        renderActiveExamQuestion();
        renderExamNavGrid();
      }
    };
    document.getElementById("exam-next").onclick = () => {
      if (examState.current < examState.items.length - 1) {
        examState.current++;
        renderActiveExamQuestion();
        renderExamNavGrid();
      } else {
        requestExamSubmit();
      }
    };
    document.getElementById("exam-submit-btn").onclick = requestExamSubmit;
    document.getElementById("exam-confirm-yes").onclick = finishExam;
    document.getElementById("exam-confirm-no").onclick = () => {
      document.getElementById("exam-confirm-box").classList.add("hidden");
    };

    // Gyakorló, Kártya, Kereső események
    document.getElementById("btn-next").onclick = nextQuizQuestion;
    document.getElementById("flashcard-body").onclick = revealFlashcard;
    document.getElementById("fc-knew").onclick = () => gradeFlashcard(true);
    document.getElementById("fc-missed").onclick = () => gradeFlashcard(false);
    document.getElementById("sheet-search").oninput = renderSheet;
    document.getElementById("sheet-source-filter").onchange = renderSheet;

    window.addEventListener("keydown", (e) => {
      if (document.activeElement && ["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;

      const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
      const lower = e.key.toLowerCase();

      if (mode === "exam" && examState.phase === "active") {
        if (lower in keyMap) {
          const item = examState.items[examState.current];
          if (item) {
            item.chosenIdx = keyMap[lower];
            renderActiveExamQuestion();
            renderExamNavGrid();
          }
        } else if (e.key === "ArrowLeft" && examState.current > 0) {
          e.preventDefault();
          examState.current--;
          renderActiveExamQuestion();
          renderExamNavGrid();
        } else if (e.key === "ArrowRight" && examState.current < examState.items.length - 1) {
          e.preventDefault();
          examState.current++;
          renderActiveExamQuestion();
          renderExamNavGrid();
        } else if (lower === "f") {
          const item = examState.items[examState.current];
          if (item) {
            item.flagged = !item.flagged;
            renderActiveExamQuestion();
            renderExamNavGrid();
          }
        }
      } else if (mode === "quiz") {
        if (!answered && lower in keyMap) {
          selectOption(keyMap[lower]);
        } else if (answered && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          nextQuizQuestion();
        }
      } else if (mode === "flash") {
        if (!flashRevealed && (e.key === " " || e.key === "Enter")) {
          e.preventDefault();
          revealFlashcard();
        } else if (flashRevealed && (e.key === "1" || e.key === "ArrowLeft")) {
          e.preventDefault();
          gradeFlashcard(false);
        } else if (flashRevealed && (e.key === "2" || e.key === "ArrowRight" || e.key === "Enter")) {
          e.preventDefault();
          gradeFlashcard(true);
        }
      }
    });

    selectCategory("all");
    setMode("exam");
    initLivePresence();
    analyticsReady = true;
  });
}
