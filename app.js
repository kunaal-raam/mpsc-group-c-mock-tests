(function () {
  const STORAGE_PREFIX = "mpsc_group_c_v1_";

  let activeTest = null;
  let state = null;
  let timerInterval = null;
  let langMode = localStorage.getItem(STORAGE_PREFIX + "lang") || "both";
  let currentResultObj = null;
  let currentSolFilter = "all";
  let sortByTimeDesc = false;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderBilingualBlock(enText, mrText, isOption) {
    const en = escapeHtml(enText || "");
    const mr = escapeHtml(mrText || "");
    if (!mr || langMode === "en") return en;
    if (langMode === "mr") return mr;
    if (isOption) {
      return `<div class="opt-text-stack"><span>${en}</span><span class="opt-mr">${mr}</span></div>`;
    }
    return `<div>${en}</div><div class="bilingual-divider"></div><div class="mr-text">${mr}</div>`;
  }

  function syncLangButtons() {
    document.querySelectorAll("[data-lang-switch] .lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === langMode);
    });
  }

  function setLangMode(mode) {
    langMode = mode;
    localStorage.setItem(STORAGE_PREFIX + "lang", mode);
    syncLangButtons();
    if (views.exam.classList.contains("active") && activeTest && state) {
      renderQuestion();
    } else if (views.results.classList.contains("active") && currentResultObj) {
      renderSolutions(currentResultObj.answers, currentSolFilter);
    } else if (views.dashboard.classList.contains("active")) {
      renderDashboard();
    }
  }

  const views = {
    dashboard: document.getElementById("view-dashboard"),
    instructions: document.getElementById("view-instructions"),
    exam: document.getElementById("view-exam"),
    results: document.getElementById("view-results"),
  };

  function showView(name) {
    Object.values(views).forEach((v) => v.classList.remove("active"));
    views[name].classList.add("active");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function getHistory(testId) {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_PREFIX + "history_" + testId) || "null");
    } catch {
      return null;
    }
  }

  function saveHistory(testId, resultObj) {
    localStorage.setItem(STORAGE_PREFIX + "history_" + testId, JSON.stringify(resultObj));
  }

  function getDraft(testId) {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_PREFIX + "draft_" + testId) || "null");
    } catch {
      return null;
    }
  }

  function saveDraft() {
    if (!activeTest || !state) return;
    localStorage.setItem(STORAGE_PREFIX + "draft_" + activeTest.id, JSON.stringify(state));
  }

  function clearDraft(testId) {
    localStorage.removeItem(STORAGE_PREFIX + "draft_" + testId);
  }

  function formatTime(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
  }

  /* ================= DASHBOARD ================= */
  function buildTestCard(test) {
    const history = getHistory(test.id);
    const draft = getDraft(test.id);
    const card = document.createElement("div");
    card.className = "test-card" + (test.category === "Current Affairs" ? " test-card-ca" : "");

    let lastAttemptHtml = "";
    if (history) {
      lastAttemptHtml = `
        <div class="last-attempt-bar">
          <span>Last Score: <strong>${history.score.toFixed(2)} / ${test.totalMarks}</strong></span>
          <span>Accuracy: <strong>${history.accuracy}%</strong></span>
        </div>
      `;
    }

    card.innerHTML = `
      <div>
        <div class="test-card-top">
          <span class="subject-tag">${test.subject}</span>
          <span class="pyq-tag">${test.badge || "PYQ Aligned"}</span>
        </div>
        <h4>${test.title}</h4>
        <p>${test.description}</p>
      </div>
      <div class="test-meta-row">
        <span>📝 ${test.questions.length} Qs</span>
        <span>⏱ ${test.durationMinutes} Mins</span>
        <span>🎯 +${test.marksPerQuestion} / -${test.negativeMarks}</span>
      </div>
      ${lastAttemptHtml}
      <div class="test-card-actions">
        ${draft ? `<button class="btn btn-primary btn-block" data-action="resume" data-id="${test.id}">Resume Test</button>` : ""}
        <button class="btn ${draft ? "btn-secondary" : "btn-primary"} btn-block" data-action="start" data-id="${test.id}">
          ${draft ? "Restart" : history ? "Retake Test" : "Start Test"}
        </button>
        ${history ? `<button class="btn btn-secondary" data-action="view-result" data-id="${test.id}">Analysis</button>` : ""}
      </div>
    `;
    return { card, completed: Boolean(history) };
  }

  function renderDashboard() {
    const tests = window.MPSC_TESTS || [];
    const coreEl = document.getElementById("test-list");
    const ca2026El = document.getElementById("ca-2026-list");
    const ca2025El = document.getElementById("ca-2025-list");
    coreEl.innerHTML = "";
    if (ca2026El) ca2026El.innerHTML = "";
    if (ca2025El) ca2025El.innerHTML = "";

    let completedCount = 0;
    const coreTests = tests.filter((t) => t.category !== "Current Affairs");
    const ca2026Tests = tests
      .filter((t) => t.category === "Current Affairs" && t.sortOrder >= 202601)
      .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
    const ca2025Tests = tests
      .filter((t) => t.category === "Current Affairs" && t.sortOrder < 202601)
      .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));

    coreTests.forEach((t) => {
      const res = buildTestCard(t);
      if (res.completed) completedCount++;
      coreEl.appendChild(res.card);
    });
    if (ca2026El) {
      ca2026Tests.forEach((t) => {
        const res = buildTestCard(t);
        if (res.completed) completedCount++;
        ca2026El.appendChild(res.card);
      });
    }
    if (ca2025El) {
      ca2025Tests.forEach((t) => {
        const res = buildTestCard(t);
        if (res.completed) completedCount++;
        ca2025El.appendChild(res.card);
      });
    }

    document.getElementById("stat-tests-count").textContent = tests.length;
    document.getElementById("stat-attempts-count").textContent = completedCount;

    document.querySelectorAll("#view-dashboard button[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const action = btn.getAttribute("data-action");
        const test = tests.find((t) => t.id === id);
        if (!test) return;

        if (action === "resume") {
          resumeExam(test);
        } else if (action === "start") {
          openInstructions(test);
        } else if (action === "view-result") {
          const hist = getHistory(test.id);
          if (hist) {
            activeTest = test;
            renderResults(hist);
            showView("results");
          }
        }
      });
    });
  }

  /* ================= INSTRUCTIONS ================= */
  function openInstructions(test) {
    activeTest = test;
    document.getElementById("inst-test-name").textContent = test.title;
    document.getElementById("inst-test-desc").textContent = test.description;
    document.getElementById("inst-q-count").textContent = test.questions.length;
    document.getElementById("inst-marks").textContent = test.totalMarks;
    document.getElementById("inst-duration").textContent = test.durationMinutes + " Mins";
    document.getElementById("inst-marking").textContent = `+${test.marksPerQuestion} / -${test.negativeMarks}`;
    showView("instructions");
  }

  function formatShortTime(totalSeconds) {
    if (totalSeconds === null || totalSeconds === undefined || isNaN(totalSeconds)) return "—";
    const s = Math.max(0, Math.round(totalSeconds));
    if (s < 60) return `${s}s`;
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}m ${secs}s`;
  }

  function getTimeSpeedClass(sec) {
    if (sec === null || sec === undefined || isNaN(sec)) return "";
    if (sec > 90) return "slow";
    if (sec > 45) return "medium";
    return "fast";
  }

  function ensureQuestionTimes(total) {
    if (!state) return;
    if (!Array.isArray(state.questionTimes) || state.questionTimes.length !== total) {
      const prev = Array.isArray(state.questionTimes) ? state.questionTimes : [];
      state.questionTimes = Array(total).fill(0).map((_, i) => (typeof prev[i] === "number" ? prev[i] : 0));
    }
  }

  function updateQTimerDisplay() {
    const el = document.getElementById("q-timer");
    if (!el || !state || !Array.isArray(state.questionTimes)) return;
    const sec = state.questionTimes[state.currentIndex] || 0;
    el.textContent = "⏱ " + formatTime(sec);
    el.classList.remove("warning", "danger");
    if (sec > 90) el.classList.add("danger");
    else if (sec > 60) el.classList.add("warning");
  }

  /* ================= EXAM ENGINE ================= */
  function startNewExam(test) {
    activeTest = test;
    clearDraft(test.id);
    const total = test.questions.length;
    state = {
      currentIndex: 0,
      remainingSeconds: test.durationMinutes * 60,
      answers: Array(total).fill(null),
      marked: Array(total).fill(false),
      visited: Array(total).fill(false),
      questionTimes: Array(total).fill(0),
      startedAt: Date.now(),
    };
    state.visited[0] = true;
    saveDraft();
    initExamUI();
  }

  function resumeExam(test) {
    activeTest = test;
    const draft = getDraft(test.id);
    if (!draft) {
      startNewExam(test);
      return;
    }
    state = draft;
    ensureQuestionTimes(test.questions.length);
    initExamUI();
  }

  function initExamUI() {
    document.getElementById("exam-header-title").textContent = activeTest.shortTitle || activeTest.title;
    document.getElementById("q-total-num").textContent = activeTest.questions.length;

    // Populate section filter dropdown
    const sections = [];
    activeTest.questions.forEach((q, idx) => {
      if (!sections.some((s) => s.name === q.section)) {
        sections.push({ name: q.section, firstIdx: idx });
      }
    });
    const sectionSelect = document.getElementById("section-jump");
    sectionSelect.innerHTML = `<option value="0">All Sections (${activeTest.questions.length} Qs)</option>`;
    sections.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = String(s.firstIdx);
      opt.textContent = s.name;
      sectionSelect.appendChild(opt);
    });

    sectionSelect.onchange = () => {
      goToQuestion(Number(sectionSelect.value));
      closeDrawer();
    };

    renderQuestion();
    renderPalette();
    startTimer();
    showView("exam");
  }

  function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    ensureQuestionTimes(activeTest.questions.length);
    updateTimerDisplay();
    updateQTimerDisplay();
    timerInterval = setInterval(() => {
      state.remainingSeconds--;
      state.questionTimes[state.currentIndex] = (state.questionTimes[state.currentIndex] || 0) + 1;
      if (state.remainingSeconds <= 0) {
        state.remainingSeconds = 0;
        updateTimerDisplay();
        updateQTimerDisplay();
        clearInterval(timerInterval);
        submitExam();
        return;
      }
      if (state.remainingSeconds % 5 === 0) saveDraft();
      updateTimerDisplay();
      updateQTimerDisplay();
    }, 1000);
  }

  function updateTimerDisplay() {
    const el = document.getElementById("exam-timer");
    el.textContent = formatTime(state.remainingSeconds);
    el.classList.remove("warning", "danger");
    if (state.remainingSeconds <= 120) {
      el.classList.add("danger");
    } else if (state.remainingSeconds <= 600) {
      el.classList.add("warning");
    }
  }

  function getQuestionStatus(idx) {
    const ans = state.answers[idx];
    const mk = state.marked[idx];
    const vis = state.visited[idx];
    if (ans !== null && mk) return "answered-marked";
    if (mk) return "marked";
    if (ans !== null) return "answered";
    if (vis) return "not-answered";
    return "not-visited";
  }

  function renderQuestion() {
    const idx = state.currentIndex;
    const q = activeTest.questions[idx];
    state.visited[idx] = true;

    document.getElementById("q-current-num").textContent = idx + 1;
    document.getElementById("exam-section-pill").textContent =
      langMode === "mr" && q.sectionMr ? q.sectionMr : q.section;
    const diagHtml = q.diagram ? `<div class="q-diagram">${q.diagram}</div>` : "";
    document.getElementById("question-text").innerHTML = renderBilingualBlock(q.question, q.questionMr, false) + diagHtml;

    const optsEl = document.getElementById("options-list");
    optsEl.innerHTML = "";
    const hasOptDiags = Array.isArray(q.optionDiagrams) && q.optionDiagrams.length === q.options.length;
    optsEl.classList.toggle("options-grid-2", hasOptDiags);
    q.options.forEach((optText, optIdx) => {
      const mrOpt = q.optionsMr ? q.optionsMr[optIdx] : "";
      const optDiagHtml = hasOptDiags && q.optionDiagrams[optIdx]
        ? `<div class="opt-diagram">${q.optionDiagrams[optIdx]}</div>`
        : "";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card" + (hasOptDiags ? " has-diagram" : "") + (state.answers[idx] === optIdx ? " selected" : "");
      btn.innerHTML = `
        <span class="opt-index">${optIdx + 1}</span>
        <div class="opt-content">${optDiagHtml}<div class="opt-label">${renderBilingualBlock(optText, mrOpt, true)}</div></div>
      `;
      btn.addEventListener("click", () => {
        state.answers[idx] = optIdx;
        saveDraft();
        renderQuestion();
        renderPalette();
      });
      optsEl.appendChild(btn);
    });

    document.getElementById("btn-prev-q").disabled = idx === 0;
    const saveNextBtn = document.getElementById("btn-save-next");
    saveNextBtn.textContent = idx === activeTest.questions.length - 1 ? "Save & Review" : "Save & Next →";
    updateQTimerDisplay();
  }

  function renderPalette() {
    const grid = document.getElementById("palette-grid");
    grid.innerHTML = "";

    let answered = 0, notAnswered = 0, marked = 0, notVisited = 0;

    activeTest.questions.forEach((_, idx) => {
      const st = getQuestionStatus(idx);
      if (st === "answered" || st === "answered-marked") answered++;
      else if (st === "not-answered") notAnswered++;
      else if (st === "marked") marked++;
      else notVisited++;

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `q-dot ${st}${idx === state.currentIndex ? " current" : ""}`;
      dot.textContent = idx + 1;
      dot.addEventListener("click", () => {
        goToQuestion(idx);
        closeDrawer();
      });
      grid.appendChild(dot);
    });

    document.getElementById("cnt-answered").textContent = answered;
    document.getElementById("cnt-not-answered").textContent = notAnswered;
    document.getElementById("cnt-marked").textContent = marked;
    document.getElementById("cnt-not-visited").textContent = notVisited;
  }

  function goToQuestion(idx) {
    if (idx < 0 || idx >= activeTest.questions.length) return;
    state.currentIndex = idx;
    state.visited[idx] = true;
    saveDraft();
    renderQuestion();
    renderPalette();
  }

  function openSubmitModal() {
    let answered = 0, marked = 0;
    activeTest.questions.forEach((_, idx) => {
      if (state.answers[idx] !== null) answered++;
      if (state.marked[idx]) marked++;
    });
    const total = activeTest.questions.length;
    document.getElementById("m-total").textContent = total;
    document.getElementById("m-answered").textContent = answered;
    document.getElementById("m-marked").textContent = marked;
    document.getElementById("m-unanswered").textContent = total - answered;
    document.getElementById("submit-modal").classList.add("open");
  }

  function closeSubmitModal() {
    document.getElementById("submit-modal").classList.remove("open");
  }

  function submitExam() {
    if (timerInterval) clearInterval(timerInterval);
    closeSubmitModal();
    closeDrawer();

    const total = activeTest.questions.length;
    ensureQuestionTimes(total);
    const totalSeconds = activeTest.durationMinutes * 60;
    const timeTaken = Math.max(1, totalSeconds - state.remainingSeconds);

    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    const sectionMap = new Map();

    activeTest.questions.forEach((q, idx) => {
      if (!sectionMap.has(q.section)) {
        sectionMap.set(q.section, { name: q.section, total: 0, correct: 0, wrong: 0, skipped: 0, timeSeconds: 0 });
      }
      const sec = sectionMap.get(q.section);
      sec.total++;
      sec.timeSeconds += state.questionTimes[idx] || 0;

      const userAns = state.answers[idx];
      if (userAns === null) {
        skipped++;
        sec.skipped++;
      } else if (userAns === q.answer) {
        correct++;
        sec.correct++;
      } else {
        wrong++;
        sec.wrong++;
      }
    });

    const posMarks = correct * activeTest.marksPerQuestion;
    const negMarks = wrong * activeTest.negativeMarks;
    const score = posMarks - negMarks;
    const attempted = correct + wrong;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    const resultObj = {
      score,
      correct,
      wrong,
      skipped,
      negMarks,
      accuracy,
      timeTaken,
      answers: state.answers,
      questionTimes: state.questionTimes.slice(),
      sections: Array.from(sectionMap.values()),
      submittedAt: Date.now(),
    };

    saveHistory(activeTest.id, resultObj);
    clearDraft(activeTest.id);
    renderResults(resultObj);
    showView("results");
  }

  /* ================= RESULTS ================= */
  function renderResults(res) {
    currentResultObj = res;
    currentSolFilter = "all";
    sortByTimeDesc = false;
    const sortBtn = document.getElementById("btn-sort-time");
    if (sortBtn) sortBtn.classList.remove("active");

    document.getElementById("res-score").textContent = res.score.toFixed(2);
    document.getElementById("res-max").textContent = activeTest.totalMarks;
    document.getElementById("res-correct").textContent = res.correct;
    document.getElementById("res-wrong").textContent = res.wrong;
    document.getElementById("res-unattempted").textContent = res.skipped;
    document.getElementById("res-accuracy").textContent = res.accuracy + "%";
    document.getElementById("res-neg-lost").textContent = "-" + res.negMarks.toFixed(2);

    const mins = Math.floor(res.timeTaken / 60);
    const secs = res.timeTaken % 60;
    document.getElementById("res-time-taken").textContent = `Time Taken: ${mins}m ${secs}s`;

    // Render overall per-question time analytics strip
    const qTimes = Array.isArray(res.questionTimes) ? res.questionTimes : null;
    const stripEl = document.getElementById("time-analytics-strip");
    if (stripEl) {
      if (qTimes) {
        let attSum = 0, attCnt = 0, corSum = 0, corCnt = 0, wrSum = 0, wrCnt = 0;
        let slowIdx = -1, slowSec = -1, fastIdx = -1, fastSec = Infinity;
        activeTest.questions.forEach((q, idx) => {
          const t = qTimes[idx] || 0;
          const u = res.answers[idx];
          if (t > slowSec) { slowSec = t; slowIdx = idx; }
          if (u !== null) {
            attSum += t; attCnt++;
            if (t > 0 && t < fastSec) { fastSec = t; fastIdx = idx; }
            if (u === q.answer) { corSum += t; corCnt++; }
            else { wrSum += t; wrCnt++; }
          }
        });
        stripEl.innerHTML = `
          <div class="ta-chip"><span>Avg / Attempted</span><strong>${attCnt ? formatShortTime(attSum / attCnt) : "—"}</strong></div>
          <div class="ta-chip green"><span>Avg Correct</span><strong>${corCnt ? formatShortTime(corSum / corCnt) : "—"}</strong></div>
          <div class="ta-chip red"><span>Avg Wrong</span><strong>${wrCnt ? formatShortTime(wrSum / wrCnt) : "—"}</strong></div>
          <div class="ta-chip amber"><span>Slowest Q</span><strong>${slowIdx >= 0 && slowSec > 0 ? `Q${slowIdx + 1} (${formatShortTime(slowSec)})` : "—"}</strong></div>
          <div class="ta-chip blue"><span>Fastest Attempted</span><strong>${fastIdx >= 0 && fastSec < Infinity ? `Q${fastIdx + 1} (${formatShortTime(fastSec)})` : "—"}</strong></div>
        `;
      } else {
        stripEl.innerHTML = `<div class="ta-chip"><span>Per-Question Timing</span><strong>Available for new attempts</strong></div>`;
      }
    }

    const tbody = document.getElementById("section-breakdown-body");
    tbody.innerHTML = "";
    res.sections.forEach((sec) => {
      const net = sec.correct * activeTest.marksPerQuestion - sec.wrong * activeTest.negativeMarks;
      const hasSecTime = typeof sec.timeSeconds === "number";
      const avgSecTime = hasSecTime && sec.total > 0 ? sec.timeSeconds / sec.total : null;
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${sec.name}</td>
        <td>${sec.total}</td>
        <td class="text-green">${sec.correct}</td>
        <td class="text-red">${sec.wrong}</td>
        <td>${sec.skipped}</td>
        <td><strong>${net.toFixed(2)}</strong></td>
        <td>${hasSecTime ? formatShortTime(sec.timeSeconds) : "—"}</td>
        <td>${avgSecTime !== null ? formatShortTime(avgSecTime) : "—"}</td>
      `;
      tbody.appendChild(tr);
    });

    renderSolutions(res.answers, "all");

    const filterBtns = document.querySelectorAll("#solution-filters .filter-btn");
    filterBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === "all");
      btn.onclick = () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentSolFilter = btn.dataset.filter;
        renderSolutions(res.answers, currentSolFilter);
      };
    });

    if (sortBtn) {
      sortBtn.onclick = () => {
        sortByTimeDesc = !sortByTimeDesc;
        sortBtn.classList.toggle("active", sortByTimeDesc);
        renderSolutions(res.answers, currentSolFilter);
      };
    }
  }

  function renderSolutions(userAnswers, filter) {
    const listEl = document.getElementById("solutions-list");
    listEl.innerHTML = "";
    const qTimes = currentResultObj && Array.isArray(currentResultObj.questionTimes)
      ? currentResultObj.questionTimes
      : null;

    let indices = activeTest.questions.map((_, idx) => idx);
    if (sortByTimeDesc && qTimes) {
      indices.sort((a, b) => (qTimes[b] || 0) - (qTimes[a] || 0));
    }

    indices.forEach((idx) => {
      const q = activeTest.questions[idx];
      const u = userAnswers[idx];
      const status = u === null ? "skipped" : u === q.answer ? "correct" : "wrong";
      if (filter !== "all" && filter !== status) return;

      const statusLabel = status === "correct" ? "Correct (+1)" : status === "wrong" ? "Wrong (-0.25)" : "Skipped (0)";
      const qSec = qTimes ? (qTimes[idx] || 0) : null;
      const timeBadgeHtml = qSec !== null
        ? `<span class="q-time-badge ${getTimeSpeedClass(qSec)}">⏱ ${formatShortTime(qSec)}</span>`
        : "";
      const card = document.createElement("div");
      card.className = "sol-card";

      const hasOptDiags = Array.isArray(q.optionDiagrams) && q.optionDiagrams.length === q.options.length;
      const optsHtml = q.options
        .map((opt, oIdx) => {
          const mrOpt = q.optionsMr ? q.optionsMr[oIdx] : "";
          const optDiagHtml = hasOptDiags && q.optionDiagrams[oIdx]
            ? `<div class="opt-diagram">${q.optionDiagrams[oIdx]}</div>`
            : "";
          let cls = "sol-opt" + (hasOptDiags ? " has-diagram" : "");
          if (oIdx === q.answer) cls += " is-correct";
          else if (u === oIdx && oIdx !== q.answer) cls += " is-wrong";
          const tag = oIdx === q.answer ? " ✓" : u === oIdx ? " ✗ (Your Answer)" : "";
          if (hasOptDiags) {
            return `<div class="${cls}"><div class="sol-opt-head">(${oIdx + 1})${tag}</div>${optDiagHtml}<div class="opt-label">${renderBilingualBlock(opt, mrOpt, true)}</div></div>`;
          }
          return `<div class="${cls}">(${oIdx + 1}) ${renderBilingualBlock(opt, mrOpt, true)}${tag}</div>`;
        })
        .join("");

      const diagHtml = q.diagram ? `<div class="q-diagram">${q.diagram}</div>` : "";
      const expHtml = renderBilingualBlock(q.explanation, q.explanationMr, false);
      card.innerHTML = `
        <div class="sol-top">
          <span><strong>Q${idx + 1}.</strong> • ${langMode === "mr" && q.sectionMr ? q.sectionMr : q.section}</span>
          <div class="sol-top-badges">${timeBadgeHtml}<span class="status-pill ${status}">${statusLabel}</span></div>
        </div>
        <div class="sol-q">${renderBilingualBlock(q.question, q.questionMr, false)}</div>
        ${diagHtml}
        <div class="sol-options${hasOptDiags ? " sol-options-grid-2" : ""}">${optsHtml}</div>
        <div class="sol-exp"><strong>Explanation / स्पष्टीकरण:</strong> ${expHtml}</div>
      `;
      listEl.appendChild(card);
    });

    if (!listEl.innerHTML) {
      listEl.innerHTML = `<div class="card" style="padding:20px;text-align:center;color:#64748b;">No questions in this filter.</div>`;
    }
  }

  /* ================= DRAWER & EVENTS ================= */
  function openDrawer() {
    document.getElementById("palette-panel").classList.add("open");
    document.getElementById("drawer-backdrop").classList.add("open");
  }
  function closeDrawer() {
    document.getElementById("palette-panel").classList.remove("open");
    document.getElementById("drawer-backdrop").classList.remove("open");
  }

  document.getElementById("btn-back-dashboard").addEventListener("click", () => {
    renderDashboard();
    showView("dashboard");
  });
  document.getElementById("btn-start-exam").addEventListener("click", () => {
    if (activeTest) startNewExam(activeTest);
  });
  document.getElementById("btn-prev-q").addEventListener("click", () => {
    goToQuestion(state.currentIndex - 1);
  });
  document.getElementById("btn-clear-q").addEventListener("click", () => {
    state.answers[state.currentIndex] = null;
    state.marked[state.currentIndex] = false;
    saveDraft();
    renderQuestion();
    renderPalette();
  });
  document.getElementById("btn-mark-next").addEventListener("click", () => {
    state.marked[state.currentIndex] = true;
    const next = state.currentIndex < activeTest.questions.length - 1 ? state.currentIndex + 1 : 0;
    goToQuestion(next);
  });
  document.getElementById("btn-save-next").addEventListener("click", () => {
    state.marked[state.currentIndex] = false;
    if (state.currentIndex < activeTest.questions.length - 1) {
      goToQuestion(state.currentIndex + 1);
    } else {
      openSubmitModal();
    }
  });

  document.getElementById("btn-toggle-palette").addEventListener("click", openDrawer);
  document.getElementById("btn-close-palette").addEventListener("click", closeDrawer);
  document.getElementById("drawer-backdrop").addEventListener("click", closeDrawer);

  document.getElementById("btn-submit-open").addEventListener("click", openSubmitModal);
  document.getElementById("btn-submit-sidebar").addEventListener("click", openSubmitModal);
  document.getElementById("btn-cancel-submit").addEventListener("click", closeSubmitModal);
  document.getElementById("btn-confirm-submit").addEventListener("click", submitExam);

  document.getElementById("btn-res-home").addEventListener("click", () => {
    renderDashboard();
    showView("dashboard");
  });
  document.getElementById("btn-retake").addEventListener("click", () => {
    if (activeTest) openInstructions(activeTest);
  });

  document.querySelectorAll("[data-lang-switch] .lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLangMode(btn.dataset.lang));
  });

  // Boot
  syncLangButtons();
  renderDashboard();
})();
