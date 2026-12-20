(function () {
  const STORAGE_KEY = "csdl_nhom5_progress_v1";
  const THEME_KEY = "csdl_nhom5_theme";
  const LETTERS = ["A", "B", "C", "D"];

  const ICONS = {
    book: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>`,
    pen: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
    play: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>`,
    arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
    arrowLeft: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
    refresh: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`,
    shuffle: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>`,
    star: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    starFill: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    flag: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
    flagFill: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
    clock: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    check: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    xCircle: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
    checkCircle: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
    bulb: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>`,
    zoom: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`,
    diagram: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M10 6.5h4"/><path d="M17.5 10v4"/></svg>`,
    trophy: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
    layers: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    fileText: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
    database: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/></svg>`,
    code: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    copy: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    eye: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
    eyeOff: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
    table: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`,
    close: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`
  };

  const root = document.getElementById("app-root");
  const themeBtn = document.getElementById("theme-toggle");

  let progress = loadProgress();
  let state = {
    view: "home", // home | chapters | sql | exams | bank350 | bank350-run | bank350-result | theory | chapter-quiz | exam-run | exam-result
    chapterId: null,
    examId: null,
    bank350ExamId: null,
    examDifficultyFilter: "Tất cả",
    reviewFilter: "all", // all | wrong | correct
    // Bank 350 exam runner state (completely separate from built-in exams)
    b350Answers: {},
    b350Flags: {},
    b350Index: 0,
    b350SecondsLeft: 0,
    b350StartTime: 0,
    b350Result: null,
    b350ReviewFilter: "all",
    b350InstantMode: false,
    // SQL Lab state
    sqlTab: "theory", // theory | examples | practice
    sqlLevelFilter: "Tất cả",
    sqlSchemaOpen: false,
    sqlPracticeMode: false,
    sqlExpandedExamples: {},
    sqlDrafts: {},
    // SQL 80-exercise Judge state
    judgeIndex: 0,
    judgeLevelFilter: "Tất cả",
    judgeSidebarOpen: true,
    judgeShowHint: false,
    judgeShowSolution: false,
    judgeLastRun: null, // { mode: 'run'|'grade', pass: bool, message: string, userRows, expectedRows, error }
    // Chapter quiz state
    quizQuestions: [],
    quizIndex: 0,
    quizAnswers: {},
    quizFlags: {},
    instantFeedback: true,
    quizSubmitted: false,
    onlyWrongOrBookmarked: false,
    // Exam state
    examAnswers: {},
    examFlags: {},
    examIndex: 0,
    examSecondsLeft: 0,
    examTimer: null,
    examStartTime: 0,
    examResult: null,
    showExamReview: false
  };

  function getChapters() {
    return (window.CSDL_DATA?.chapters || []).slice().sort((a, b) => a.number - b.number);
  }

  function getExams() {
    return (window.CSDL_DATA?.exams || []).slice().sort((a, b) => a.number - b.number);
  }

  function getBank350Exams() {
    return (window.CSDL_DATA?.bank350Exams || []).slice().sort((a, b) => a.number - b.number);
  }

  function getFinalRealExam() {
    return window.CSDL_DATA?.finalRealExam || null;
  }

  function findStandaloneExam(examId) {
    const fr = getFinalRealExam();
    if (fr && fr.id === examId) return fr;
    return getBank350Exams().find((e) => e.id === examId) || null;
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          chapterAnswers: parsed.chapterAnswers || {},
          chapterFlags: parsed.chapterFlags || {},
          examBest: parsed.examBest || {},
          bank350Best: parsed.bank350Best || {},
          finalRealBest: parsed.finalRealBest || null,
          sqlSolved: parsed.sqlSolved || {},
          sqlCode: parsed.sqlCode || {}
        };
      }
    } catch (_) {}
    return { chapterAnswers: {}, chapterFlags: {}, examBest: {}, bank350Best: {}, finalRealBest: null, sqlSolved: {}, sqlCode: {} };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (_) {}
  }

  function updateThemeLabel(theme) {
    const lbl = document.getElementById("theme-label");
    if (lbl) lbl.textContent = theme === "dark" ? "Giao diện Sáng" : "Giao diện Tối";
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "dark";
    document.documentElement.setAttribute("data-theme", saved);
    updateThemeLabel(saved);
  }

  themeBtn.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
    updateThemeLabel(next);
  });

  const appShell = document.getElementById("app-shell");
  const sidebarToggle = document.getElementById("sidebar-toggle");
  const sidebarBackdrop = document.getElementById("sidebar-backdrop");
  if (sidebarToggle && appShell) {
    sidebarToggle.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        appShell.classList.toggle("mobile-open");
      } else {
        appShell.classList.toggle("sidebar-collapsed");
      }
    });
  }
  if (sidebarBackdrop && appShell) {
    sidebarBackdrop.addEventListener("click", () => appShell.classList.remove("mobile-open"));
  }

  const sidebarResetBtn = document.getElementById("sidebar-reset-btn");
  if (sidebarResetBtn) {
    sidebarResetBtn.addEventListener("click", () => {
      if (confirm("Xóa toàn bộ tiến độ làm bài và điểm số đã lưu?")) {
        progress = { chapterAnswers: {}, chapterFlags: {}, examBest: {}, bank350Best: {}, finalRealBest: null, sqlSolved: {}, sqlCode: {} };
        saveProgress();
        render();
      }
    });
  }

  const brandEl = document.getElementById("brand-home");
  brandEl.addEventListener("click", () => navigate("home"));
  brandEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      navigate("home");
    }
  });

  document.querySelectorAll(".side-btn[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (appShell) appShell.classList.remove("mobile-open");
      const v = btn.dataset.view;
      if (v === "sql-practice") {
        state.sqlTab = "practice";
        navigate("sql");
      } else if (v === "sql") {
        if (state.sqlTab === "practice") state.sqlTab = "theory";
        navigate("sql");
      } else {
        navigate(v);
      }
    });
  });

  function stopExamTimer() {
    if (state.examTimer) {
      clearInterval(state.examTimer);
      state.examTimer = null;
    }
  }

  function navigate(view, params = {}) {
    if (
      (state.view === "exam-run" && view !== "exam-run" && view !== "exam-result") ||
      (state.view === "bank350-run" && view !== "bank350-run" && view !== "bank350-result")
    ) {
      if (!confirm("Bạn đang làm đề thi. Rời khỏi trang sẽ hủy bài đang làm?")) return;
    }
    stopExamTimer();
    state.view = view;
    if (params.chapterId !== undefined) state.chapterId = params.chapterId;
    if (params.examId !== undefined) state.examId = params.examId;
    if (params.bank350ExamId !== undefined) state.bank350ExamId = params.bank350ExamId;
    updateNavActive();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateNavActive() {
    document.querySelectorAll(".side-btn[data-view]").forEach((btn) => {
      const v = btn.dataset.view;
      let isActive = false;
      if (v === "sql-practice") {
        isActive = state.view === "sql" && state.sqlTab === "practice";
      } else if (v === "sql") {
        isActive = state.view === "sql" && state.sqlTab !== "practice";
      } else {
        const isFinalRealRunning =
          (state.view === "bank350-run" || state.view === "bank350-result") &&
          state.bank350ExamId === "final_real_exam";
        isActive =
          v === state.view ||
          (v === "chapters" && (state.view === "theory" || state.view === "chapter-quiz")) ||
          (v === "exams" && (state.view === "exam-run" || state.view === "exam-result")) ||
          (v === "final-real" && isFinalRealRunning) ||
          (v === "bank350" && (state.view === "bank350-run" || state.view === "bank350-result") && !isFinalRealRunning);
      }
      btn.classList.toggle("active", isActive);
    });

    const crumbEl = document.getElementById("topbar-crumb");
    if (crumbEl) {
      const titles = {
        home: ["Trang chủ"],
        chapters: ["Ôn luyện", "8 Chương"],
        theory: ["Ôn luyện", "Lý thuyết chương"],
        "chapter-quiz": ["Ôn luyện", "Trắc nghiệm chương"],
        sql: state.sqlTab === "practice" ? ["Thi thực hành", "120 Bài chấm code"] : ["Code SQL", "Lý thuyết & Ví dụ"],
        exams: ["Thi lý thuyết", "10 Đề tổng hợp"],
        "exam-run": ["Thi lý thuyết", "Đang làm bài"],
        "exam-result": ["Thi lý thuyết", "Kết quả"],
        bank350: ["Bộ 350 câu", "10 Đề riêng"],
        "bank350-run": [state.bank350ExamId === "final_real_exam" ? "Đề thi thật (Cuối kỳ)" : "Bộ 350 câu", "Đang làm bài"],
        "bank350-result": [state.bank350ExamId === "final_real_exam" ? "Đề thi thật (Cuối kỳ)" : "Bộ 350 câu", "Kết quả"],
        "final-real": ["Đề thi thật", "Cuối kỳ CSDL"]
      };
      const parts = titles[state.view] || ["Trang chủ"];
      crumbEl.innerHTML = `
        <span class="topbar-home-icon" onclick="window.__csdlNav('home')" title="Trang chủ">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        </span>
        ${parts
          .map(
            (p, idx) =>
              `<span class="topbar-sep">›</span><span class="${idx === parts.length - 1 ? "topbar-current" : ""}">${esc(p)}</span>`
          )
          .join("")}
      `;
    }
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function renderDiagram(diagramKey, customCaption) {
    if (!diagramKey || !window.CSDL_DIAGRAMS || !window.CSDL_DIAGRAMS[diagramKey]) return "";
    const d = window.CSDL_DIAGRAMS[diagramKey];
    const cap = customCaption || d.title || "Sơ đồ minh họa";
    return `
      <div class="diagram-box" onclick="window.__csdlZoomDiagram('${esc(diagramKey)}', '${esc(cap)}')" title="Bấm để phóng to sơ đồ">
        <div class="diagram-header">
          <span class="diagram-title-wrap">${ICONS.diagram} ${esc(cap)}</span>
          <span class="diagram-zoom-hint">${ICONS.zoom} Phóng to</span>
        </div>
        <div class="diagram-canvas">${d.svg}</div>
      </div>
    `;
  }

  window.__csdlZoomDiagram = function (diagramKey, customCaption) {
    const d = window.CSDL_DIAGRAMS && window.CSDL_DIAGRAMS[diagramKey];
    if (!d) return;
    const existing = document.getElementById("csdl-diagram-modal");
    if (existing) existing.remove();
    const modal = document.createElement("div");
    modal.id = "csdl-diagram-modal";
    modal.className = "diagram-modal";
    modal.innerHTML = `
      <div class="diagram-modal-inner">
        <div class="diagram-modal-head">
          <h3>${ICONS.diagram} ${esc(customCaption || d.title || "Sơ đồ minh họa")}</h3>
          <button class="btn btn-outline btn-sm" id="close-diagram-modal">${ICONS.close} Đóng</button>
        </div>
        <div class="diagram-canvas">${d.svg}</div>
      </div>
    `;
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.remove();
    });
    document.body.appendChild(modal);
    document.getElementById("close-diagram-modal").addEventListener("click", () => modal.remove());
  };

  function chapterStats(ch) {
    const ans = progress.chapterAnswers[ch.id] || {};
    let answered = 0;
    let correct = 0;
    ch.questions.forEach((q) => {
      if (ans[q.id] !== undefined) {
        answered++;
        if (ans[q.id] === q.answer) correct++;
      }
    });
    return { total: ch.questions.length, answered, correct };
  }

  function difficultyPill(diff) {
    const map = {
      "Dễ": "pill-easy",
      "Cơ bản": "pill-easy",
      "Trung bình": "pill-medium",
      "Nâng cao": "pill-hard",
      "Khó": "pill-pro",
      "Thực chiến": "pill-pro"
    };
    return `<span class="pill ${map[diff] || "pill-medium"}"><span class="pill-dot"></span>${esc(diff)}</span>`;
  }

  /* ================= RENDER HOME (DB-LAB DASHBOARD) ================= */
  function renderHome() {
    const chapters = getChapters();
    const exams = getExams();
    const bank350 = getBank350Exams();
    const sqlPractice = window.CSDL_DATA?.sqlPractice;
    const sqlExercises = sqlPractice ? sqlPractice.exercises : [];

    const totalChQ = chapters.reduce((s, c) => s + c.questions.length, 0);
    const totalCorrect = chapters.reduce((s, c) => s + chapterStats(c).correct, 0);

    const completedExams = Object.keys(progress.examBest).length;
    const completedB350 = bank350.filter((e) => !!progress.bank350Best[e.id]).length;

    const totalSql = sqlExercises.length || 50;
    const solvedSql = sqlExercises.filter((e) => !!progress.sqlSolved[e.id]).length;

    // Next 7 unsolved SQL exercises so all 3 panels have 8 uniform rows
    const nextSqlList = sqlExercises.filter((e) => !progress.sqlSolved[e.id]).slice(0, 7);
    const displaySqlList = nextSqlList.length > 0 ? nextSqlList : sqlExercises.slice(0, 7);

    const chPct = totalChQ ? Math.round((totalCorrect / totalChQ) * 100) : 0;
    const sqlPct = totalSql ? Math.round((solvedSql / totalSql) * 100) : 0;
    const examPct = exams.length ? Math.round((completedExams / exams.length) * 100) : 0;
    const b350Pct = bank350.length ? Math.round((completedB350 / bank350.length) * 100) : 0;

    const iciclesSvg = `
      <svg class="panel-icicles" viewBox="0 0 320 12" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0 H320 V2 L306 8 L298 2 L274 10 L264 2 L238 7 L230 2 L202 11 L192 2 L160 7 L152 2 L120 10 L110 2 L82 6 L74 2 L44 9 L36 2 L14 7 L6 2 L0 2 Z" fill="rgba(224,242,254,0.34)"/>
      </svg>
    `;

    root.innerHTML = `
      <div class="kpi-strip" aria-label="Tổng quan tiến độ">
        ${iciclesSvg}
        <div class="kpi-cell" data-kpi-nav="chapters" role="button" tabindex="0">
          <div class="kpi-cell-top">
            <div class="kpi-label" style="margin:0">Trắc nghiệm 8 chương</div>
            <span class="kpi-cell-icon">${ICONS.book}</span>
          </div>
          <div class="kpi-val">${totalCorrect}/${totalChQ}</div>
          <div class="kpi-mini-bar"><span style="width:${chPct}%"></span></div>
        </div>
        <div class="kpi-cell" data-kpi-nav="sql-practice" role="button" tabindex="0">
          <div class="kpi-cell-top">
            <div class="kpi-label" style="margin:0">Bài code SQL đạt</div>
            <span class="kpi-cell-icon">${ICONS.code}</span>
          </div>
          <div class="kpi-val">${solvedSql}/${totalSql}</div>
          <div class="kpi-mini-bar"><span style="width:${sqlPct}%"></span></div>
        </div>
        <div class="kpi-cell" data-kpi-nav="exams" role="button" tabindex="0">
          <div class="kpi-cell-top">
            <div class="kpi-label" style="margin:0">Đề lý thuyết đã làm</div>
            <span class="kpi-cell-icon">${ICONS.fileText}</span>
          </div>
          <div class="kpi-val">${completedExams}/${exams.length}</div>
          <div class="kpi-mini-bar"><span style="width:${examPct}%"></span></div>
        </div>
        <div class="kpi-cell" data-kpi-nav="bank350" role="button" tabindex="0">
          <div class="kpi-cell-top">
            <div class="kpi-label" style="margin:0">Bộ 350 câu đã làm</div>
            <span class="kpi-cell-icon">${ICONS.layers}</span>
          </div>
          <div class="kpi-val">${completedB350}/${bank350.length}</div>
          <div class="kpi-mini-bar"><span style="width:${b350Pct}%"></span></div>
        </div>
      </div>

      <div class="dash-panels">
        <!-- Panel 1: 8 Chapters -->
        <section class="dash-panel">
          ${iciclesSvg}
          <div class="dash-panel-head">
            <span class="dash-panel-title">${ICONS.book} 8 Chương ôn luyện</span>
            <button class="dash-panel-link" onclick="window.__csdlNav('chapters')">Tất cả →</button>
          </div>
          <div class="dash-panel-body">
            ${chapters
              .map((ch) => {
                const st = chapterStats(ch);
                const doneCls = st.correct > 0 ? "is-done" : "";
                return `
                  <button class="dash-row" data-open-theory="${ch.id}">
                    <span class="dash-row-left">
                      <span class="dash-row-num">${pad2(ch.number)}</span>
                      <span class="dash-row-text">${esc(ch.shortTitle)}</span>
                    </span>
                    <span class="dash-row-meta ${doneCls}">${st.correct}/${st.total}</span>
                  </button>
                `;
              })
              .join("")}
          </div>
        </section>

        <!-- Panel 2: SQL Practice -->
        <section class="dash-panel">
          ${iciclesSvg}
          <div class="dash-panel-head">
            <span class="dash-panel-title">${ICONS.code} Thực hành Code SQL</span>
            <button class="dash-panel-link" id="dash-go-sql-all">120 bài →</button>
          </div>
          <div class="dash-panel-body">
            <button class="dash-row" id="dash-sql-theory">
              <span class="dash-row-left">
                <span class="dash-row-num">LT</span>
                <span class="dash-row-text">Lý thuyết cú pháp &amp; 12 Ví dụ mẫu</span>
              </span>
              <span class="dash-row-meta is-med">8 mục</span>
            </button>
            ${displaySqlList
              .map((ex) => {
                const idx = sqlExercises.findIndex((x) => x.id === ex.id);
                const solved = !!progress.sqlSolved[ex.id];
                const metaCls = solved ? "is-done" : ex.level === "Dễ" ? "is-easy" : "";
                return `
                  <button class="dash-row" data-dash-sql-idx="${idx}">
                    <span class="dash-row-left">
                      <span class="dash-row-num" style="${solved ? "color:var(--success)" : ""}">${solved ? "✓" : pad2(ex.number)}</span>
                      <span class="dash-row-text">${esc(ex.title)}</span>
                    </span>
                    <span class="dash-row-meta ${metaCls}">${esc(ex.level)}</span>
                  </button>
                `;
              })
              .join("")}
          </div>
        </section>

        <!-- Panel 3: Exams & 350-Q Bank -->
        <section class="dash-panel">
          ${iciclesSvg}
          <div class="dash-panel-head">
            <span class="dash-panel-title">${ICONS.fileText} Đề thi &amp; Bộ 350 câu</span>
            <button class="dash-panel-link" onclick="window.__csdlNav('bank350')">Bộ 350 →</button>
          </div>
          <div class="dash-panel-body">
            ${exams
              .slice(0, 4)
              .map((ex) => {
                const best = progress.examBest[ex.id];
                return `
                  <button class="dash-row" data-start-exam="${ex.id}">
                    <span class="dash-row-left">
                      <span class="dash-row-num">Đ${pad2(ex.number)}</span>
                      <span class="dash-row-text">${esc(ex.title)}</span>
                    </span>
                    <span class="dash-row-meta ${best ? "is-done" : ""}">${best ? `${best.score}/10` : "30 câu"}</span>
                  </button>
                `;
              })
              .join("")}
            ${bank350
              .slice(0, 4)
              .map((ex) => {
                const best = progress.bank350Best[ex.id];
                return `
                  <button class="dash-row" data-dash-b350="${ex.id}">
                    <span class="dash-row-left">
                      <span class="dash-row-num">350</span>
                      <span class="dash-row-text">${esc(ex.title)}</span>
                    </span>
                    <span class="dash-row-meta ${best ? "is-done" : "is-med"}">${best ? `${best.score}/10` : `${ex.questions.length} câu`}</span>
                  </button>
                `;
              })
              .join("")}
          </div>
        </section>
      </div>
    `;

    root.querySelectorAll("[data-kpi-nav]").forEach((cell) => {
      cell.addEventListener("click", () => {
        const v = cell.dataset.kpiNav;
        if (v === "sql-practice") {
          state.sqlTab = "practice";
          navigate("sql");
        } else {
          navigate(v);
        }
      });
    });

    const dashSqlAll = document.getElementById("dash-go-sql-all");
    if (dashSqlAll) {
      dashSqlAll.addEventListener("click", () => {
        state.sqlTab = "practice";
        navigate("sql");
      });
    }
    const dashSqlTheory = document.getElementById("dash-sql-theory");
    if (dashSqlTheory) {
      dashSqlTheory.addEventListener("click", () => {
        state.sqlTab = "theory";
        navigate("sql");
      });
    }
    root.querySelectorAll("[data-dash-sql-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.sqlTab = "practice";
        state.judgeIndex = Number(btn.dataset.dashSqlIdx);
        state.judgeLastRun = null;
        navigate("sql");
      });
    });
    root.querySelectorAll("[data-dash-b350]").forEach((btn) => {
      btn.addEventListener("click", () => startBank350Exam(btn.dataset.dashB350, false));
    });

    bindHomeEvents();
  }

  function renderChapterCard(ch) {
    const st = chapterStats(ch);
    const pct = st.total ? Math.round((st.correct / st.total) * 100) : 0;
    return `
      <article class="card card-chapter" style="--ch-color:${ch.color}">
        <div class="card-top">
          <div class="chapter-badge">${pad2(ch.number)}</div>
          <div>
            <div class="card-meta">CHƯƠNG ${ch.number} • ${ch.theory.length} MỤC LÝ THUYẾT • ${ch.questions.length} CÂU</div>
            <h3 class="card-title">${esc(ch.title)}</h3>
          </div>
        </div>
        <p class="card-desc">${esc(ch.summary)}</p>
        <div class="progress-wrap">
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%;background:${ch.color}"></div></div>
          <span class="progress-stat"><strong>${st.correct}</strong>/${st.total} (${pct}%)</span>
        </div>
        <div class="card-actions">
          <button class="btn btn-outline btn-full" data-open-theory="${ch.id}">${ICONS.book} Lý thuyết</button>
          <button class="btn btn-primary btn-full" data-open-quiz="${ch.id}">${ICONS.pen} Luyện ${ch.questions.length} câu</button>
        </div>
      </article>
    `;
  }

  function renderExamCard(ex) {
    const best = progress.examBest[ex.id];
    return `
      <article class="card">
        <div class="exam-card-head">
          <div>
            <div class="exam-meta-line">ĐỀ #${pad2(ex.number)} • ${ex.questions.length} CÂU • ${ex.durationMinutes} PHÚT</div>
            <h3 class="card-title">${esc(ex.title)}</h3>
          </div>
          ${difficultyPill(ex.difficulty)}
        </div>
        <p class="card-desc">${esc(ex.subtitle)}</p>
        <div class="card-actions" style="align-items:center;justify-content:space-between">
          <span class="exam-best-chip">
            ${
              best
                ? `${ICONS.trophy} Cao nhất: <strong>${best.score}/10</strong>`
                : `<span style="color:var(--text-soft)">Chưa làm</span>`
            }
          </span>
          <button class="btn btn-primary btn-sm" data-start-exam="${ex.id}">${ICONS.play} Làm đề thi</button>
        </div>
      </article>
    `;
  }

  function bindHomeEvents() {
    root.querySelectorAll("[data-open-theory]").forEach((b) =>
      b.addEventListener("click", () => navigate("theory", { chapterId: b.dataset.openTheory }))
    );
    root.querySelectorAll("[data-open-quiz]").forEach((b) =>
      b.addEventListener("click", () => startChapterQuiz(b.dataset.openQuiz))
    );
    root.querySelectorAll("[data-start-exam]").forEach((b) =>
      b.addEventListener("click", () => startExam(b.dataset.startExam))
    );
    const resetBtn = document.getElementById("reset-all-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (confirm("Xóa toàn bộ tiến độ làm bài và điểm số đã lưu?")) {
          progress = { chapterAnswers: {}, chapterFlags: {}, examBest: {}, bank350Best: {}, finalRealBest: null, sqlSolved: {}, sqlCode: {} };
          saveProgress();
          render();
        }
      });
    }
  }

  function renderChaptersList() {
    const chapters = getChapters();
    const totalQ = chapters.reduce((s, c) => s + c.questions.length, 0);
    const totalDone = chapters.reduce((s, c) => s + chapterStats(c).answered, 0);
    const totalCorrect = chapters.reduce((s, c) => s + chapterStats(c).correct, 0);
    const completedCh = chapters.filter((c) => {
      const st = chapterStats(c);
      return st.total > 0 && st.correct === st.total;
    }).length;
    const qFilter = (state.chapterSearch || "").trim().toLowerCase();
    const filtered = qFilter
      ? chapters.filter(
          (c) =>
            c.title.toLowerCase().includes(qFilter) ||
            c.shortTitle.toLowerCase().includes(qFilter) ||
            `ch-${pad2(c.number)}`.includes(qFilter)
        )
      : chapters;

    root.innerHTML = `
      <div class="stat-box-grid">
        <div class="stat-box">
          <div>
            <div class="stat-box-label">Tổng số chương</div>
            <div class="stat-box-val">${chapters.length}</div>
          </div>
          <span class="stat-box-icon">${ICONS.book}</span>
        </div>
        <div class="stat-box">
          <div>
            <div class="stat-box-label">Câu đã làm</div>
            <div class="stat-box-val">${totalDone}/${totalQ}</div>
          </div>
          <span class="stat-box-icon is-blue">${ICONS.pen}</span>
        </div>
        <div class="stat-box">
          <div>
            <div class="stat-box-label">Câu làm đúng</div>
            <div class="stat-box-val">${totalCorrect}</div>
          </div>
          <span class="stat-box-icon is-green">${ICONS.checkCircle}</span>
        </div>
        <div class="stat-box">
          <div>
            <div class="stat-box-label">Chương hoàn hảo</div>
            <div class="stat-box-val">${completedCh}/${chapters.length}</div>
          </div>
          <span class="stat-box-icon is-amber">${ICONS.trophy}</span>
        </div>
      </div>

      <div class="list-toolbar">
        <div class="search-box">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input class="search-input" id="ch-search-input" type="text" placeholder="Tìm theo tên chương hoặc mã (vd: CH-01, SQL, Chuẩn hóa)..." value="${esc(state.chapterSearch || "")}" />
        </div>
      </div>

      <div class="dblab-list">
        ${filtered
          .map((ch) => {
            const st = chapterStats(ch);
            const pct = st.total ? Math.round((st.correct / st.total) * 100) : 0;
            const statusPill =
              st.correct === st.total && st.total > 0
                ? `<span class="pill pill-easy"><span class="pill-dot"></span>Hoàn thành</span>`
                : st.answered > 0
                ? `<span class="pill pill-medium"><span class="pill-dot"></span>Đang ôn (${pct}%)</span>`
                : `<span class="pill">Chưa làm</span>`;
            return `
              <div class="dblab-row">
                <div class="dblab-row-main">
                  <div class="dblab-row-top">
                    <span class="dblab-code">CH-${pad2(ch.number)}</span>
                    <span class="dblab-row-title">${esc(ch.title)}</span>
                    ${statusPill}
                  </div>
                  <div class="dblab-row-meta">
                    <span>${ICONS.book} ${ch.theory.length} mục lý thuyết</span>
                    <span>${ICONS.fileText} ${ch.questions.length} câu trắc nghiệm</span>
                    <span>${ICONS.checkCircle} ${st.correct}/${st.total} đúng</span>
                  </div>
                </div>
                <div class="dblab-row-actions">
                  <button class="tag-blue" data-open-theory="${ch.id}">${ICONS.book} Lý thuyết</button>
                  <button class="tag-green" data-open-quiz="${ch.id}">${ICONS.pen} Trắc nghiệm</button>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;

    const chSearch = document.getElementById("ch-search-input");
    if (chSearch) {
      chSearch.addEventListener("input", () => {
        state.chapterSearch = chSearch.value;
        const pos = chSearch.selectionStart;
        renderChaptersList();
        const nextInput = document.getElementById("ch-search-input");
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }
    bindHomeEvents();
  }

  function renderExamsList() {
    const exams = getExams();
    const diffs = ["Tất cả", "Cơ bản", "Trung bình", "Nâng cao", "Thực chiến"];
    const doneCount = exams.filter((e) => !!progress.examBest[e.id]).length;
    const bestScores = exams.map((e) => progress.examBest[e.id]?.score).filter((v) => v !== undefined);
    const maxScore = bestScores.length ? Math.max(...bestScores) : 0;

    const qFilter = (state.examSearch || "").trim().toLowerCase();
    const filtered = exams.filter((e) => {
      const okDiff = state.examDifficultyFilter === "Tất cả" || e.difficulty === state.examDifficultyFilter;
      const okSearch =
        !qFilter ||
        e.title.toLowerCase().includes(qFilter) ||
        e.subtitle.toLowerCase().includes(qFilter) ||
        `de-${pad2(e.number)}`.includes(qFilter);
      return okDiff && okSearch;
    });

    root.innerHTML = `
      <div class="stat-box-grid">
        <div class="stat-box">
          <div>
            <div class="stat-box-label">Tổng số đề</div>
            <div class="stat-box-val">${exams.length}</div>
          </div>
          <span class="stat-box-icon">${ICONS.fileText}</span>
        </div>
        <div class="stat-box">
          <div>
            <div class="stat-box-label">Đã hoàn thành</div>
            <div class="stat-box-val">${doneCount}</div>
          </div>
          <span class="stat-box-icon is-green">${ICONS.checkCircle}</span>
        </div>
        <div class="stat-box">
          <div>
            <div class="stat-box-label">Chưa làm</div>
            <div class="stat-box-val">${exams.length - doneCount}</div>
          </div>
          <span class="stat-box-icon is-amber">${ICONS.clock}</span>
        </div>
        <div class="stat-box">
          <div>
            <div class="stat-box-label">Điểm cao nhất</div>
            <div class="stat-box-val">${maxScore ? `${maxScore}/10` : "—"}</div>
          </div>
          <span class="stat-box-icon is-blue">${ICONS.trophy}</span>
        </div>
      </div>

      <div class="list-toolbar">
        <div class="search-box">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input class="search-input" id="exam-search-input" type="text" placeholder="Tìm theo tên đề, mã đề (vd: DE-01)..." value="${esc(state.examSearch || "")}" />
        </div>
        <select class="filter-select" id="exam-diff-select" aria-label="Lọc theo độ khó">
          ${diffs
            .map((d) => `<option value="${esc(d)}" ${state.examDifficultyFilter === d ? "selected" : ""}>Độ khó: ${esc(d)}</option>`)
            .join("")}
        </select>
      </div>

      <div class="dblab-list">
        ${filtered
          .map((ex) => {
            const best = progress.examBest[ex.id];
            return `
              <div class="dblab-row">
                <div class="dblab-row-main">
                  <div class="dblab-row-top">
                    <span class="dblab-code">DE-${pad2(ex.number)}</span>
                    <span class="dblab-row-title">${esc(ex.title)}</span>
                    ${difficultyPill(ex.difficulty)}
                    ${best ? `<span class="pill pill-easy"><span class="pill-dot"></span>Đã làm (${best.score}/10)</span>` : ""}
                  </div>
                  <div class="dblab-row-meta">
                    <span>${ICONS.fileText} ${ex.questions.length} câu hỏi</span>
                    <span>${ICONS.clock} ${ex.durationMinutes} phút</span>
                    <span>${esc(ex.subtitle)}</span>
                  </div>
                </div>
                <div class="dblab-row-actions">
                  <button class="btn btn-outline btn-sm" data-start-exam="${ex.id}">${ICONS.play} Làm bài</button>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;

    const exSearch = document.getElementById("exam-search-input");
    if (exSearch) {
      exSearch.addEventListener("input", () => {
        state.examSearch = exSearch.value;
        const pos = exSearch.selectionStart;
        renderExamsList();
        const nextInput = document.getElementById("exam-search-input");
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }
    const diffSel = document.getElementById("exam-diff-select");
    if (diffSel) {
      diffSel.addEventListener("change", () => {
        state.examDifficultyFilter = diffSel.value;
        renderExamsList();
      });
    }
    bindHomeEvents();
  }

  /* ================= THEORY VIEW ================= */
  function renderTheory() {
    const chapters = getChapters();
    const ch = chapters.find((c) => c.id === state.chapterId) || chapters[0];
    if (!ch) return;
    state.chapterId = ch.id;

    root.innerHTML = `
      <div class="view-header">
        <div>
          <div class="breadcrumb">
            <a href="#" onclick="window.__csdlNav('home');return false;">Tổng quan</a> /
            <a href="#" onclick="window.__csdlNav('chapters');return false;">8 Chương</a> /
            <span>Chương ${ch.number}</span>
          </div>
          <h1>Chương ${ch.number}: ${esc(ch.title)}</h1>
        </div>
        <div class="toolbar-group">
          <button class="btn btn-primary" id="go-quiz-btn">${ICONS.pen} Luyện ${ch.questions.length} câu chương này</button>
        </div>
      </div>

      <div class="chapter-switcher">
        ${chapters
          .map(
            (c) => `<button class="switch-pill ${c.id === ch.id ? "active" : ""}" data-switch-ch="${c.id}">Ch.${c.number}: ${esc(c.shortTitle)}</button>`
          )
          .join("")}
      </div>

      <div class="theory-layout">
        <aside class="theory-toc" aria-label="Mục lục chương">
          <div class="toc-title">Mục lục Chương ${pad2(ch.number)}</div>
          <nav class="toc-list">
            ${ch.theory
              .map(
                (sec, idx) =>
                  `<a class="toc-link" href="#sec-${idx + 1}">${esc(sec.heading)}</a>`
              )
              .join("")}
          </nav>
        </aside>

        <div class="theory-list">
          ${ch.theory
            .map(
              (sec, idx) => `
            <section class="theory-card" id="sec-${idx + 1}">
              <h3><span class="theory-num">${pad2(idx + 1)}</span><span>${esc(sec.heading.replace(/^\d+\.\s*/, ""))}</span></h3>
              <ul>
                ${sec.points.map((p) => `<li>${p}</li>`).join("")}
              </ul>
              ${renderDiagram(sec.diagram, sec.diagramCaption)}
              ${
                sec.example
                  ? `<div class="example-box"><span class="example-label">${ICONS.bulb} Ví dụ thực tế:</span>${sec.example}</div>`
                  : ""
              }
            </section>
          `
            )
            .join("")}

          <div class="section-head" style="margin-top:8px">
            <button class="btn btn-outline" onclick="window.__csdlNav('chapters')">${ICONS.arrowLeft} Danh sách 8 chương</button>
            <button class="btn btn-primary" id="go-quiz-btn-bottom">Bắt đầu làm ${ch.questions.length} câu Chương ${ch.number} ${ICONS.arrowRight}</button>
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll("[data-switch-ch]").forEach((b) =>
      b.addEventListener("click", () => navigate("theory", { chapterId: b.dataset.switchCh }))
    );
    document.getElementById("go-quiz-btn").addEventListener("click", () => startChapterQuiz(ch.id));
    document.getElementById("go-quiz-btn-bottom").addEventListener("click", () => startChapterQuiz(ch.id));
  }

  /* ================= CHAPTER PRACTICE QUIZ ================= */
  function startChapterQuiz(chapterId, options = {}) {
    const ch = getChapters().find((c) => c.id === chapterId);
    if (!ch) return;
    state.chapterId = ch.id;
    state.quizAnswers = { ...(progress.chapterAnswers[ch.id] || {}) };
    state.quizFlags = { ...(progress.chapterFlags[ch.id] || {}) };
    state.onlyWrongOrBookmarked = !!options.onlyWrongOrBookmarked;
    state.quizSubmitted = false;

    let list = ch.questions.slice();
    if (state.onlyWrongOrBookmarked) {
      list = list.filter((q) => {
        const a = state.quizAnswers[q.id];
        return state.quizFlags[q.id] || (a !== undefined && a !== q.answer);
      });
      if (list.length === 0) {
        alert("Chưa có câu sai hoặc câu đánh dấu nào trong chương này!");
        list = ch.questions.slice();
        state.onlyWrongOrBookmarked = false;
      }
    }
    if (options.shuffle) {
      for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
    }
    state.quizQuestions = list;
    state.quizIndex = 0;
    navigate("chapter-quiz", { chapterId: ch.id });
  }

  function renderChapterQuiz() {
    const ch = getChapters().find((c) => c.id === state.chapterId);
    if (!ch) return navigate("chapters");
    const qs = state.quizQuestions;
    const q = qs[state.quizIndex];
    if (!q) return;

    const chosen = state.quizAnswers[q.id];
    const revealed = (state.instantFeedback && chosen !== undefined) || state.quizSubmitted;
    const isFlagged = !!state.quizFlags[q.id];
    const qPct = Math.round(((state.quizIndex + 1) / qs.length) * 100);

    let correctCount = 0;
    let answeredCount = 0;
    qs.forEach((item) => {
      if (state.quizAnswers[item.id] !== undefined) {
        answeredCount++;
        if (state.quizAnswers[item.id] === item.answer) correctCount++;
      }
    });

    root.innerHTML = `
      <div class="view-header">
        <div>
          <div class="breadcrumb">
            <a href="#" onclick="window.__csdlNav('home');return false;">Tổng quan</a> /
            <a href="#" onclick="window.__csdlNav('theory', {chapterId:'${ch.id}'});return false;">Lý thuyết Chương ${ch.number}</a> /
            <span>Luyện tập trắc nghiệm</span>
          </div>
          <h1>Trắc nghiệm Chương ${ch.number}: ${esc(ch.shortTitle)}</h1>
        </div>
        <div class="toolbar-group">
          <button class="btn btn-outline btn-sm" id="btn-back-theory">${ICONS.book} Xem lý thuyết</button>
          <button class="btn btn-outline btn-sm" id="btn-shuffle">${ICONS.shuffle} Xáo trộn</button>
          <button class="btn btn-danger-outline btn-sm" id="btn-reset-ch">${ICONS.refresh} Làm lại</button>
        </div>
      </div>

      <div class="quiz-toolbar">
        <div class="toolbar-group">
          <label class="toggle-chip">
            <input type="checkbox" id="chk-instant" ${state.instantFeedback ? "checked" : ""} />
            Hiện đáp án &amp; giải thích ngay
          </label>
          <button class="btn btn-soft btn-sm" id="btn-filter-wrong">
            ${state.onlyWrongOrBookmarked ? `${ICONS.layers} Hiện tất cả ${ch.questions.length} câu` : `${ICONS.star} Lọc câu sai / đánh dấu`}
          </button>
        </div>
        <div class="toolbar-group">
          <span class="pill pill-medium">Đã làm: ${answeredCount}/${qs.length}</span>
          <span class="pill pill-easy">Đúng: ${correctCount}/${qs.length}</span>
        </div>
      </div>

      <div class="quiz-layout">
        <div class="question-card">
          <div class="q-progress-track"><div class="q-progress-fill" style="width:${qPct}%"></div></div>
          <div class="question-meta">
            <span class="q-num">Câu ${pad2(state.quizIndex + 1)} / ${pad2(qs.length)}</span>
            <button class="btn btn-outline btn-sm" id="btn-flag">
              ${isFlagged ? `${ICONS.starFill} Đã đánh dấu` : `${ICONS.star} Đánh dấu xem lại`}
            </button>
          </div>
          <p class="q-text">${esc(q.q)}</p>
          ${renderDiagram(q.diagram, q.diagramCaption)}
          <div class="options-list">
            ${q.options
              .map((opt, idx) => {
                let cls = "option-btn";
                if (revealed) {
                  if (idx === q.answer) cls += " correct";
                  else if (idx === chosen && chosen !== q.answer) cls += " wrong";
                } else if (idx === chosen) {
                  cls += " selected";
                }
                return `
                  <button class="${cls}" data-opt="${idx}">
                    <span class="option-letter">${LETTERS[idx]}</span>
                    <span>${esc(opt)}</span>
                  </button>
                `;
              })
              .join("")}
          </div>

          ${
            revealed
              ? `
            <div class="explain-box ${chosen === q.answer ? "is-correct" : "is-wrong"}">
              <div class="explain-title">
                ${chosen === q.answer ? `${ICONS.checkCircle} Chính xác!` : `${ICONS.xCircle} Chưa đúng — Đáp án đúng là ${LETTERS[q.answer]}`}
              </div>
              <div>${esc(q.explain)}</div>
            </div>
          `
              : ""
          }

          <div class="question-footer">
            <button class="btn btn-outline" id="btn-prev" ${state.quizIndex === 0 ? "disabled" : ""}>${ICONS.arrowLeft} Câu trước</button>
            <div class="toolbar-group">
              ${
                !state.instantFeedback && !state.quizSubmitted
                  ? `<button class="btn btn-primary" id="btn-submit-practice">${ICONS.check} Chấm điểm toàn bộ</button>`
                  : ""
              }
              <button class="btn btn-primary" id="btn-next" ${state.quizIndex === qs.length - 1 ? "disabled" : ""}>Câu tiếp ${ICONS.arrowRight}</button>
            </div>
          </div>
        </div>

        <aside class="nav-panel">
          <div class="nav-panel-title">
            <span>Danh sách câu hỏi</span>
            <span class="section-sub" style="font-family:var(--font-mono)">${answeredCount}/${qs.length}</span>
          </div>
          <div class="legend">
            <span><i class="swatch" style="background:var(--success)"></i>Đúng</span>
            <span><i class="swatch" style="background:var(--danger)"></i>Sai</span>
            <span><i class="swatch" style="background:var(--warn)"></i>Đánh dấu</span>
          </div>
          <div class="q-grid">
            ${qs
              .map((item, i) => {
                const a = state.quizAnswers[item.id];
                let cls = "q-dot";
                if (i === state.quizIndex) cls += " current";
                if (a !== undefined) {
                  if (state.instantFeedback || state.quizSubmitted) {
                    cls += a === item.answer ? " correct" : " wrong";
                  } else {
                    cls += " answered";
                  }
                }
                if (state.quizFlags[item.id]) cls += " flagged";
                return `<button class="${cls}" data-jump="${i}">${i + 1}</button>`;
              })
              .join("")}
          </div>
        </aside>
      </div>
    `;

    root.querySelectorAll("[data-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.opt);
        state.quizAnswers[q.id] = idx;
        progress.chapterAnswers[ch.id] = { ...(progress.chapterAnswers[ch.id] || {}), [q.id]: idx };
        saveProgress();
        renderChapterQuiz();
      });
    });

    root.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quizIndex = Number(btn.dataset.jump);
        renderChapterQuiz();
      });
    });

    document.getElementById("btn-prev").addEventListener("click", () => {
      if (state.quizIndex > 0) {
        state.quizIndex--;
        renderChapterQuiz();
      }
    });
    document.getElementById("btn-next").addEventListener("click", () => {
      if (state.quizIndex < qs.length - 1) {
        state.quizIndex++;
        renderChapterQuiz();
      }
    });
    document.getElementById("btn-flag").addEventListener("click", () => {
      state.quizFlags[q.id] = !state.quizFlags[q.id];
      progress.chapterFlags[ch.id] = { ...state.quizFlags };
      saveProgress();
      renderChapterQuiz();
    });
    document.getElementById("chk-instant").addEventListener("change", (e) => {
      state.instantFeedback = e.target.checked;
      renderChapterQuiz();
    });
    document.getElementById("btn-back-theory").addEventListener("click", () =>
      navigate("theory", { chapterId: ch.id })
    );
    document.getElementById("btn-shuffle").addEventListener("click", () =>
      startChapterQuiz(ch.id, { shuffle: true, onlyWrongOrBookmarked: state.onlyWrongOrBookmarked })
    );
    document.getElementById("btn-filter-wrong").addEventListener("click", () =>
      startChapterQuiz(ch.id, { onlyWrongOrBookmarked: !state.onlyWrongOrBookmarked })
    );
    document.getElementById("btn-reset-ch").addEventListener("click", () => {
      if (confirm(`Xóa đáp án đã làm của Chương ${ch.number} để làm lại từ đầu?`)) {
        progress.chapterAnswers[ch.id] = {};
        saveProgress();
        startChapterQuiz(ch.id);
      }
    });
    const subBtn = document.getElementById("btn-submit-practice");
    if (subBtn) {
      subBtn.addEventListener("click", () => {
        state.quizSubmitted = true;
        renderChapterQuiz();
      });
    }
  }

  /* ================= EXAM RUN (30 Q / 30 MIN) ================= */
  function startExam(examId) {
    const ex = getExams().find((e) => e.id === examId);
    if (!ex) return;
    stopExamTimer();
    state.examId = ex.id;
    state.examAnswers = {};
    state.examFlags = {};
    state.examIndex = 0;
    state.examSecondsLeft = ex.durationMinutes * 60;
    state.examStartTime = Date.now();
    state.examResult = null;
    state.reviewFilter = "all";
    state.showExamReview = false;
    state.view = "exam-run";
    updateNavActive();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });

    state.examTimer = setInterval(() => {
      state.examSecondsLeft--;
      const timerText = document.getElementById("exam-timer-text");
      const timerBox = document.getElementById("exam-timer-val");
      if (timerText) {
        timerText.textContent = formatTime(state.examSecondsLeft);
      }
      if (timerBox && state.examSecondsLeft <= 180) {
        timerBox.classList.add("urgent");
      }
      if (state.examSecondsLeft <= 0) {
        submitExam(true);
      }
    }, 1000);
  }

  function formatTime(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function renderExamRun() {
    const ex = getExams().find((e) => e.id === state.examId);
    if (!ex) return navigate("exams");
    const qs = ex.questions;
    const q = qs[state.examIndex];
    const chosen = state.examAnswers[q.id];
    const answeredCount = Object.keys(state.examAnswers).length;
    const isFlagged = !!state.examFlags[q.id];
    const qPct = Math.round(((state.examIndex + 1) / qs.length) * 100);

    root.innerHTML = `
      <div class="view-header">
        <div>
          <div class="breadcrumb">Đề thi tổng hợp #${pad2(ex.number)} • ${difficultyPill(ex.difficulty)}</div>
          <h1>${esc(ex.title)}</h1>
        </div>
        <div class="toolbar-group">
          <div class="timer-badge ${state.examSecondsLeft <= 180 ? "urgent" : ""}" id="exam-timer-val">
            ${ICONS.clock} <span id="exam-timer-text">${formatTime(state.examSecondsLeft)}</span>
          </div>
          <button class="btn btn-primary" id="btn-submit-exam">${ICONS.check} Nộp bài (${answeredCount}/${qs.length})</button>
        </div>
      </div>

      <div class="quiz-layout">
        <div class="question-card">
          <div class="q-progress-track"><div class="q-progress-fill" style="width:${qPct}%"></div></div>
          <div class="question-meta">
            <div class="toolbar-group">
              <span class="q-num">Câu ${pad2(state.examIndex + 1)} / ${pad2(qs.length)}</span>
              <span class="pill">Chương ${q.chapter}</span>
            </div>
            <button class="btn btn-outline btn-sm" id="btn-exam-flag">
              ${isFlagged ? `${ICONS.flagFill} Đã gắn cờ` : `${ICONS.flag} Gắn cờ xem lại`}
            </button>
          </div>

          <p class="q-text">${esc(q.q)}</p>
          ${renderDiagram(q.diagram, q.diagramCaption)}

          <div class="options-list">
            ${q.options
              .map(
                (opt, idx) => `
              <button class="option-btn ${idx === chosen ? "selected" : ""}" data-exam-opt="${idx}">
                <span class="option-letter">${LETTERS[idx]}</span>
                <span>${esc(opt)}</span>
              </button>
            `
              )
              .join("")}
          </div>

          <div class="question-footer">
            <button class="btn btn-outline" id="btn-exam-prev" ${state.examIndex === 0 ? "disabled" : ""}>${ICONS.arrowLeft} Câu trước</button>
            <button class="btn btn-primary" id="btn-exam-next" ${state.examIndex === qs.length - 1 ? "disabled" : ""}>Câu tiếp ${ICONS.arrowRight}</button>
          </div>
        </div>

        <aside class="nav-panel">
          <div class="nav-panel-title">
            <span>Phiếu trả lời</span>
            <span class="section-sub" style="font-family:var(--font-mono)">${answeredCount}/${qs.length}</span>
          </div>
          <div class="legend">
            <span><i class="swatch" style="background:var(--primary)"></i>Đã chọn</span>
            <span><i class="swatch" style="background:var(--warn)"></i>Gắn cờ</span>
          </div>
          <div class="q-grid">
            ${qs
              .map((item, i) => {
                let cls = "q-dot";
                if (i === state.examIndex) cls += " current";
                if (state.examAnswers[item.id] !== undefined) cls += " answered";
                if (state.examFlags[item.id]) cls += " flagged";
                return `<button class="${cls}" data-exam-jump="${i}">${i + 1}</button>`;
              })
              .join("")}
          </div>
          <button class="btn btn-primary" style="width:100%" id="btn-submit-exam-side">${ICONS.check} Nộp bài thi</button>
        </aside>
      </div>
    `;

    root.querySelectorAll("[data-exam-opt]").forEach((btn) =>
      btn.addEventListener("click", () => {
        state.examAnswers[q.id] = Number(btn.dataset.examOpt);
        renderExamRun();
      })
    );
    root.querySelectorAll("[data-exam-jump]").forEach((btn) =>
      btn.addEventListener("click", () => {
        state.examIndex = Number(btn.dataset.examJump);
        renderExamRun();
      })
    );
    document.getElementById("btn-exam-prev").addEventListener("click", () => {
      if (state.examIndex > 0) {
        state.examIndex--;
        renderExamRun();
      }
    });
    document.getElementById("btn-exam-next").addEventListener("click", () => {
      if (state.examIndex < qs.length - 1) {
        state.examIndex++;
        renderExamRun();
      }
    });
    document.getElementById("btn-exam-flag").addEventListener("click", () => {
      state.examFlags[q.id] = !state.examFlags[q.id];
      renderExamRun();
    });
    const doSubmit = () => {
      const unanswered = qs.length - Object.keys(state.examAnswers).length;
      if (unanswered > 0 && !confirm(`Bạn còn ${unanswered} câu chưa chọn. Vẫn nộp bài ngay?`)) return;
      submitExam(false);
    };
    document.getElementById("btn-submit-exam").addEventListener("click", doSubmit);
    document.getElementById("btn-submit-exam-side").addEventListener("click", doSubmit);
  }

  function submitExam(autoTimeout) {
    stopExamTimer();
    const ex = getExams().find((e) => e.id === state.examId);
    if (!ex) return;
    const elapsedSec = Math.min(
      ex.durationMinutes * 60,
      Math.max(1, Math.round((Date.now() - state.examStartTime) / 1000))
    );
    let correct = 0;
    const byChapter = {};
    ex.questions.forEach((q) => {
      if (!byChapter[q.chapter]) byChapter[q.chapter] = { total: 0, correct: 0 };
      byChapter[q.chapter].total++;
      if (state.examAnswers[q.id] === q.answer) {
        correct++;
        byChapter[q.chapter].correct++;
      }
    });
    const score = Number(((correct / ex.questions.length) * 10).toFixed(2));
    state.examResult = {
      correct,
      total: ex.questions.length,
      score,
      elapsedSec,
      byChapter,
      autoTimeout
    };

    const prev = progress.examBest[ex.id];
    if (!prev || score >= prev.score) {
      progress.examBest[ex.id] = { score, correct, total: ex.questions.length };
      saveProgress();
    }

    state.view = "exam-result";
    state.reviewFilter = "all";
    state.showExamReview = true;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderExamResult() {
    const ex = getExams().find((e) => e.id === state.examId);
    const res = state.examResult;
    if (!ex || !res) return navigate("exams");
    const chapters = getChapters();

    const pctTotal = Math.round((res.correct / res.total) * 100);
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const dashOffset = circumference * (1 - pctTotal / 100);
    const ringColor = res.score >= 8 ? "var(--success)" : res.score >= 5 ? "var(--primary)" : "var(--danger)";
    const tierLabel =
      res.score >= 8.5
        ? "Xuất sắc"
        : res.score >= 7
        ? "Khá tốt"
        : res.score >= 5
        ? "Đạt yêu cầu"
        : "Cần ôn tập thêm";
    const tierClass =
      res.score >= 8.5
        ? "pill-easy"
        : res.score >= 7
        ? "pill-medium"
        : res.score >= 5
        ? "pill-hard"
        : "pill-pro";

    const reviewItems = ex.questions
      .map((q, idx) => ({ q, idx, chosen: state.examAnswers[q.id], isCorrect: state.examAnswers[q.id] === q.answer }))
      .filter((item) => {
        if (state.reviewFilter === "wrong") return !item.isCorrect;
        if (state.reviewFilter === "correct") return item.isCorrect;
        return true;
      });

    root.innerHTML = `
      <div class="result-hero">
        <div class="card-meta">${res.autoTimeout ? "Hết giờ làm bài" : "Hoàn thành bài thi"} • ${esc(ex.title)}</div>
        <div class="score-ring-wrap">
          <svg class="score-ring-svg" viewBox="0 0 144 144">
            <circle class="score-ring-bg" cx="72" cy="72" r="${radius}"></circle>
            <circle class="score-ring-fg" cx="72" cy="72" r="${radius}" style="stroke:${ringColor};stroke-dasharray:${circumference};stroke-dashoffset:${dashOffset}"></circle>
          </svg>
          <div class="score-ring-center">
            <div class="score-big">${res.score}</div>
            <div class="score-sub">thang 10</div>
          </div>
        </div>
        <div style="margin-bottom:8px"><span class="pill ${tierClass}"><span class="pill-dot"></span>${tierLabel}</span></div>
        <h2 style="margin:0 0 6px;letter-spacing:-0.02em">Đúng ${res.correct} / ${res.total} câu (${pctTotal}%)</h2>
        <p class="section-sub" style="margin:0 0 20px">Thời gian hoàn thành: <strong style="font-family:var(--font-mono)">${formatTime(res.elapsedSec)}</strong></p>
        <div class="toolbar-group" style="justify-content:center">
          <button class="btn btn-primary" id="btn-retry-exam">${ICONS.refresh} Làm lại đề này</button>
          <button class="btn btn-outline" onclick="window.__csdlNav('exams')">${ICONS.fileText} Chọn đề khác</button>
          <button class="btn btn-soft" onclick="window.__csdlNav('home')">Về tổng quan</button>
        </div>
      </div>

      <div class="section-head">
        <div>
          <div class="section-kicker">Thống kê chi tiết</div>
          <h2>Phân tích kết quả theo từng chương</h2>
        </div>
      </div>
      <div class="breakdown-grid">
        ${Object.keys(res.byChapter)
          .sort((a, b) => Number(a) - Number(b))
          .map((chNum) => {
            const info = res.byChapter[chNum];
            const chObj = chapters.find((c) => c.number === Number(chNum));
            const pct = Math.round((info.correct / info.total) * 100);
            return `
              <div class="breakdown-item">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px">
                  <strong>Chương ${chNum}: ${esc(chObj ? chObj.shortTitle : "")}</strong>
                  <span class="pill ${pct >= 70 ? "pill-easy" : pct >= 40 ? "pill-hard" : "pill-pro"}">${info.correct}/${info.total} (${pct}%)</span>
                </div>
                <div class="progress-wrap">
                  <div class="progress-bar"><div class="progress-fill" style="width:${pct}%;background:${pct >= 70 ? "var(--success)" : pct >= 40 ? "var(--warn)" : "var(--danger)"}"></div></div>
                  ${
                    chObj
                      ? `<button class="btn btn-outline btn-sm" data-review-theory="${chObj.id}">Ôn lý thuyết</button>`
                      : ""
                  }
                </div>
              </div>
            `;
          })
          .join("")}
      </div>

      <div class="section-head">
        <div>
          <div class="section-kicker">Đáp án &amp; giải thích</div>
          <h2>Xem lại chi tiết (${ex.questions.length} câu)</h2>
        </div>
        <div class="filter-tabs" style="margin:0">
          <button class="filter-tab ${state.reviewFilter === "all" ? "active" : ""}" data-rev-filter="all">Tất cả (${ex.questions.length})</button>
          <button class="filter-tab ${state.reviewFilter === "wrong" ? "active" : ""}" data-rev-filter="wrong">Câu sai (${res.total - res.correct})</button>
          <button class="filter-tab ${state.reviewFilter === "correct" ? "active" : ""}" data-rev-filter="correct">Câu đúng (${res.correct})</button>
        </div>
      </div>
      <div class="review-list">
        ${reviewItems
          .map(({ q, idx, chosen, isCorrect }) => {
            return `
              <div class="question-card">
                <div class="question-meta">
                  <div class="toolbar-group">
                    <span class="q-num">Câu ${pad2(idx + 1)}</span>
                    <span class="pill">Chương ${q.chapter}</span>
                  </div>
                  <span class="pill ${isCorrect ? "pill-easy" : "pill-pro"}">
                    <span class="pill-dot"></span>${chosen === undefined ? "Chưa chọn" : isCorrect ? "Đúng" : "Sai"}
                  </span>
                </div>
                <p class="q-text" style="font-size:15.5px">${esc(q.q)}</p>
                ${renderDiagram(q.diagram, q.diagramCaption)}
                <div class="options-list">
                  ${q.options
                    .map((opt, oi) => {
                      let cls = "option-btn";
                      if (oi === q.answer) cls += " correct";
                      else if (oi === chosen && chosen !== q.answer) cls += " wrong";
                      return `
                        <button class="${cls}" disabled>
                          <span class="option-letter">${LETTERS[oi]}</span>
                          <span>${esc(opt)}</span>
                        </button>
                      `;
                    })
                    .join("")}
                </div>
                <div class="explain-box ${isCorrect ? "is-correct" : "is-wrong"}">
                  <div class="explain-title">Đáp án đúng: ${LETTERS[q.answer]}</div>
                  <div>${esc(q.explain)}</div>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;

    document.getElementById("btn-retry-exam").addEventListener("click", () => startExam(ex.id));
    root.querySelectorAll("[data-review-theory]").forEach((b) =>
      b.addEventListener("click", () => navigate("theory", { chapterId: b.dataset.reviewTheory }))
    );
    root.querySelectorAll("[data-rev-filter]").forEach((b) =>
      b.addEventListener("click", () => {
        state.reviewFilter = b.dataset.revFilter;
        renderExamResult();
      })
    );
  }

  /* ================= CODE SQL STUDIO ================= */
  const SQL_KEYWORDS = new Set([
    "SELECT", "FROM", "WHERE", "AND", "OR", "NOT", "IN", "IS", "NULL", "AS",
    "ORDER", "BY", "ASC", "DESC", "GROUP", "HAVING", "DISTINCT", "LIMIT", "TOP",
    "INNER", "LEFT", "RIGHT", "FULL", "OUTER", "JOIN", "ON", "UNION", "ALL",
    "INTERSECT", "EXCEPT", "MINUS", "EXISTS", "ANY", "BETWEEN", "LIKE",
    "CASE", "WHEN", "THEN", "ELSE", "END",
    "CREATE", "TABLE", "ALTER", "ADD", "DROP", "TRUNCATE", "VIEW", "INDEX",
    "PRIMARY", "FOREIGN", "KEY", "REFERENCES", "UNIQUE", "CHECK", "DEFAULT",
    "CASCADE", "DELETE", "UPDATE", "SET", "INSERT", "INTO", "VALUES",
    "BEGIN", "START", "TRANSACTION", "COMMIT", "ROLLBACK", "SAVEPOINT",
    "GRANT", "REVOKE", "PRIVILEGES", "OPTION", "WITH", "TO", "IF", "COLUMN",
    "INT", "VARCHAR", "NVARCHAR", "DECIMAL", "DATE", "CHAR"
  ]);

  const SQL_FUNCS = new Set(["COUNT", "SUM", "AVG", "MIN", "MAX", "ROUND", "COALESCE", "YEAR", "MONTH", "DAY"]);

  function highlightSQL(code) {
    const tokenRe = /(--[^\n]*|N?'(?:''|[^'])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
    let out = "";
    let lastIndex = 0;
    let match;
    while ((match = tokenRe.exec(code)) !== null) {
      out += esc(code.slice(lastIndex, match.index));
      const tok = match[0];
      if (tok.startsWith("--")) {
        out += `<span class="hl-cmt">${esc(tok)}</span>`;
      } else if (tok.startsWith("'") || tok.startsWith("N'")) {
        out += `<span class="hl-str">${esc(tok)}</span>`;
      } else if (/^\d/.test(tok)) {
        out += `<span class="hl-num">${esc(tok)}</span>`;
      } else {
        const up = tok.toUpperCase();
        if (SQL_KEYWORDS.has(up)) {
          out += `<span class="hl-kw">${esc(tok)}</span>`;
        } else if (SQL_FUNCS.has(up)) {
          out += `<span class="hl-fn">${esc(tok)}</span>`;
        } else {
          out += esc(tok);
        }
      }
      lastIndex = tokenRe.lastIndex;
    }
    out += esc(code.slice(lastIndex));
    return out;
  }

  let sqlCopyStore = [];

  function renderSqlCodeBlock(code, label = "SQL") {
    const idx = sqlCopyStore.length;
    sqlCopyStore.push(code);
    return `
      <div class="sql-code-block">
        <div class="sql-code-head">
          <span class="sql-code-lang">${ICONS.code} ${esc(label)}</span>
          <button class="sql-copy-btn" data-copy-sql="${idx}">${ICONS.copy} <span>Sao chép</span></button>
        </div>
        <pre class="sql-code-pre"><code>${highlightSQL(code)}</code></pre>
      </div>
    `;
  }

  function bindSqlCopyButtons() {
    root.querySelectorAll("[data-copy-sql]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const text = sqlCopyStore[Number(btn.dataset.copySql)] || "";
        const markCopied = () => {
          btn.classList.add("copied");
          const span = btn.querySelector("span");
          if (span) span.textContent = "Đã chép!";
          setTimeout(() => {
            btn.classList.remove("copied");
            if (span) span.textContent = "Sao chép";
          }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(markCopied).catch(() => {});
        } else {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); markCopied(); } catch (_) {}
          ta.remove();
        }
      });
    });
  }

  function renderSqlSchemaCard(schema) {
    return `
      <section class="schema-card">
        <div class="schema-header" id="toggle-sql-schema">
          <div class="schema-header-left">
            ${ICONS.database}
            <strong>Lược đồ CSDL mẫu:</strong>
            <span class="schema-badge">${esc(schema.name)}</span>
            <span class="section-sub" style="margin:0">(${schema.tables.length} bảng • dùng chung cho mọi ví dụ bên dưới)</span>
          </div>
          <button class="btn btn-outline btn-sm" type="button">
            ${state.sqlSchemaOpen ? "Thu gọn lược đồ" : "Mở xem lược đồ & dữ liệu mẫu"}
          </button>
        </div>
        ${
          state.sqlSchemaOpen
            ? `
          <div class="schema-body">
            <div class="schema-grid">
              ${schema.tables
                .map(
                  (t) => `
                <div class="schema-table-card">
                  <div class="schema-table-head">
                    <span>${esc(t.name)}</span>
                    <span style="color:var(--text-soft);font-weight:500">${t.sampleRows.length} dòng mẫu</span>
                  </div>
                  <div class="schema-cols">
                    ${t.columns
                      .map((c) => {
                        const cls = c.key.includes("PK") ? "is-pk" : c.key.includes("FK") ? "is-fk" : "";
                        return `<span class="schema-col-chip ${cls}" title="${esc(c.type)}">${esc(c.name)}${c.key ? ` (${esc(c.key)})` : ""}</span>`;
                      })
                      .join("")}
                  </div>
                  <div class="schema-sample-wrap">
                    <table class="schema-mini-table">
                      <thead>
                        <tr>${t.columns.map((c) => `<th>${esc(c.name)}</th>`).join("")}</tr>
                      </thead>
                      <tbody>
                        ${t.sampleRows
                          .map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`)
                          .join("")}
                      </tbody>
                    </table>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        `
            : ""
        }
      </section>
    `;
  }

  /* ================= SQL JUDGE ENGINE (ALASQL) ================= */
  function createJudgeDB() {
    const practice = window.CSDL_DATA?.sqlPractice;
    if (!practice || typeof window.alasql === "undefined") {
      throw new Error("Không thể khởi tạo trình biên dịch SQL (AlaSQL).");
    }
    const db = new window.alasql.Database();
    db.exec("CREATE TABLE KHOA (MaKhoa STRING, TenKhoa STRING, NamThanhLap INT)");
    db.exec("CREATE TABLE SINHVIEN (MaSV STRING, HoTen STRING, NamSinh INT, GioiTinh STRING, MaKhoa STRING, HocBong INT)");
    db.exec("CREATE TABLE MONHOC (MaMH STRING, TenMH STRING, SoTinChi INT)");
    db.exec("CREATE TABLE KETQUA (MaSV STRING, MaMH STRING, Diem NUMBER)");
    db.tables.KHOA.data = practice.seedData.KHOA.map((r) => ({ ...r }));
    db.tables.SINHVIEN.data = practice.seedData.SINHVIEN.map((r) => ({ ...r }));
    db.tables.MONHOC.data = practice.seedData.MONHOC.map((r) => ({ ...r }));
    db.tables.KETQUA.data = practice.seedData.KETQUA.map((r) => ({ ...r }));
    return db;
  }

  function normalizeSqlInput(sql) {
    return String(sql || "")
      .replace(/\bN'((?:''|[^'])*)'/g, "'$1'")
      .replace(/\bNVARCHAR\b/gi, "VARCHAR")
      .trim();
  }

  function stripSqlComments(sql) {
    return String(sql || "")
      .replace(/--[^\n]*/g, " ")
      .replace(/\/\*[\s\S]*?\*\//g, " ");
  }

  function runDdlOnFreshDB(rawSql, ex) {
    const cleaned = normalizeSqlInput(rawSql);
    if (!cleaned) {
      return { ok: false, error: "Bạn chưa nhập câu lệnh SQL nào." };
    }
    try {
      const db = createJudgeDB();
      // Split statements by ';' and execute sequentially so multi-table CREATE TABLE works reliably
      const stmts = cleaned
        .split(";")
        .map((s) => s.trim())
        .filter(Boolean);
      if (stmts.length === 0) {
        return { ok: false, error: "Bạn chưa nhập câu lệnh SQL nào." };
      }
      for (const st of stmts) {
        // Strip ON DELETE/UPDATE actions before AlaSQL parse (still checked by gradeDdlResult on original SQL)
        const execStmt = st.replace(/\bON\s+(?:DELETE|UPDATE)\s+(?:CASCADE|SET\s+NULL|RESTRICT|NO\s+ACTION)\b/gi, "");
        db.exec(execStmt);
      }

      // Build case-insensitive table map
      const tableMap = {};
      Object.keys(db.tables).forEach((tName) => {
        tableMap[tName.toLowerCase()] = { realName: tName, tbl: db.tables[tName] };
      });

      const spec = ex.ddlSpec || {};
      const summaryRows = [];

      // Collect schema summary of target tables (or dropped tables)
      if (spec.tables && spec.tables.length) {
        for (const reqT of spec.tables) {
          const hit = tableMap[reqT.name.toLowerCase()];
          if (hit) {
            const cols = (hit.tbl.columns || []).map((c) => c.columnid);
            summaryRows.push({
              Bang: hit.realName,
              SoCot: cols.length,
              CacCot: cols.join(", "),
              SoDong: (hit.tbl.data || []).length
            });
          }
        }
      } else if (spec.droppedTables && spec.droppedTables.length) {
        for (const dt of spec.droppedTables) {
          const stillExists = !!tableMap[dt.toLowerCase()];
          summaryRows.push({
            Bang: dt,
            TrangThai: stillExists ? "Vẫn còn tồn tại" : "Đã xóa khỏi CSDL"
          });
        }
      }

      return { ok: true, db, tableMap, rows: summaryRows, cleaned };
    } catch (err) {
      return { ok: false, error: err && err.message ? err.message : String(err) };
    }
  }

  function gradeDdlResult(execRes, ex) {
    const spec = ex.ddlSpec || {};
    const tableMap = execRes.tableMap || {};
    const codeNoComments = stripSqlComments(execRes.cleaned);

    // 1. Check required created/altered tables & columns
    if (spec.tables && spec.tables.length) {
      for (const reqT of spec.tables) {
        const hit = tableMap[reqT.name.toLowerCase()];
        if (!hit) {
          return {
            pass: false,
            reason: `Không tìm thấy bảng "${reqT.name}". Hãy kiểm tra lại tên bảng trong lệnh CREATE TABLE.`
          };
        }
        const actualCols = new Set((hit.tbl.columns || []).map((c) => String(c.columnid).toLowerCase()));
        const missingCols = (reqT.columns || []).filter((c) => !actualCols.has(c.toLowerCase()));
        if (missingCols.length > 0) {
          return {
            pass: false,
            reason: `Bảng "${reqT.name}" bị thiếu cột: ${missingCols.join(", ")}.`
          };
        }
      }
    }

    // 2. Check forbidden (dropped) columns
    if (spec.forbiddenColumns && spec.forbiddenColumns.length) {
      for (const fc of spec.forbiddenColumns) {
        const hit = tableMap[fc.table.toLowerCase()];
        if (hit) {
          const cols = new Set((hit.tbl.columns || []).map((c) => String(c.columnid).toLowerCase()));
          if (cols.has(fc.column.toLowerCase())) {
            return {
              pass: false,
              reason: `Cột "${fc.column}" vẫn còn trong bảng "${fc.table}" (hãy dùng ALTER TABLE ${fc.table} DROP COLUMN ${fc.column};).`
            };
          }
        }
      }
    }

    // 3. Check dropped tables
    if (spec.droppedTables && spec.droppedTables.length) {
      for (const dt of spec.droppedTables) {
        if (tableMap[dt.toLowerCase()]) {
          return {
            pass: false,
            reason: `Bảng "${dt}" vẫn còn tồn tại trong CSDL (hãy dùng DROP TABLE ${dt};).`
          };
        }
      }
    }

    // 3. Check minRows if INSERT was required
    if (spec.minRows) {
      const hit = tableMap[spec.minRows.table.toLowerCase()];
      const count = hit && hit.tbl.data ? hit.tbl.data.length : 0;
      if (count < spec.minRows.count) {
        return {
          pass: false,
          reason: `Bảng "${spec.minRows.table}" cần có ít nhất ${spec.minRows.count} dòng dữ liệu (hiện có ${count} dòng).`
        };
      }
    }

    // 4. Check required SQL constraints / clauses
    if (spec.requiredKeywords && spec.requiredKeywords.length) {
      for (const rule of spec.requiredKeywords) {
        const re = new RegExp(rule.pattern, "i");
        if (!re.test(codeNoComments)) {
          return {
            pass: false,
            reason: `Thiếu hoặc viết chưa đúng yêu cầu: ${rule.label}.`
          };
        }
      }
    }

    return {
      pass: true,
      reason: "Chính xác! Cấu trúc bảng và toàn bộ ràng buộc DDL đều đạt yêu cầu."
    };
  }

  function runAndGradeTcl(rawSql, ex) {
    const cleaned = normalizeSqlInput(rawSql);
    if (!cleaned) return { ok: false, error: "Bạn chưa nhập câu lệnh SQL nào." };
    const noComments = stripSqlComments(cleaned);

    // Strip transaction control statements so AlaSQL can execute & validate the inner DML statements
    const stmts = noComments
      .split(";")
      .map((s) => s.trim())
      .filter(Boolean);
    const dmlStmts = stmts.filter(
      (s) => !/^(BEGIN(\s+TRANSACTION)?|START\s+TRANSACTION|COMMIT(\s+TRANSACTION)?|ROLLBACK(\s+TO(\s+SAVEPOINT)?\s+\w+)?|SAVEPOINT\s+\w+)$/i.test(s)
    );

    // Check required TCL keywords
    for (const rule of ex.requiredKeywords || []) {
      if (!new RegExp(rule.pattern, "i").test(noComments)) {
        return {
          ok: true,
          pass: false,
          message: `Thiếu hoặc sai cú pháp giao dịch: cần có ${rule.label}.`,
          rows: [{ TrangThai: "Thiếu mệnh đề TCL", ChiTiet: rule.label }]
        };
      }
    }

    if (dmlStmts.length === 0) {
      return { ok: false, error: "Chưa có câu lệnh thao tác dữ liệu (INSERT/UPDATE/DELETE) bên trong giao dịch." };
    }

    try {
      const db = createJudgeDB();
      if (ex.tclMode === "commit") {
        for (const st of dmlStmts) execDmlCompat(db, st);
        const userRows = db.exec(ex.checkQuery);
        // Run reference solution DML
        const refDb = createJudgeDB();
        const refDml = stripSqlComments(normalizeSqlInput(ex.solution))
          .split(";")
          .map((s) => s.trim())
          .filter((s) => s && !/^(BEGIN|START|COMMIT|ROLLBACK|SAVEPOINT)/i.test(s));
        for (const st of refDml) execDmlCompat(refDb, st);
        const expRows = refDb.exec(ex.checkQuery);
        const cmp = compareResultSets(userRows, expRows, false);
        return { ok: true, pass: cmp.pass, message: cmp.pass ? "Chính xác! Giao dịch đã thực thi đúng và xác nhận COMMIT." : cmp.reason, rows: userRows, expectedRows: expRows };
      } else {
        // ROLLBACK / SAVEPOINT: validate inner DML syntax on fresh DB, then confirm rollback state
        for (const st of dmlStmts) execDmlCompat(db, st);
        return {
          ok: true,
          pass: true,
          message:
            ex.tclMode === "savepoint"
              ? "Chính xác! Đã tạo SAVEPOINT sp1, hoàn tác phần lỗi bằng ROLLBACK TO sp1 và xác nhận phần đúng bằng COMMIT."
              : "Chính xác! Giao dịch đã hoàn tác (ROLLBACK) an toàn, dữ liệu bảng được giữ nguyên như ban đầu.",
          rows: [
            {
              GiaoDich: ex.tclMode === "savepoint" ? "SAVEPOINT + ROLLBACK TO + COMMIT" : "BEGIN ... ROLLBACK",
              SoLenhDML: dmlStmts.length,
              TrangThai: "Đạt yêu cầu ACID (Atomicity)"
            }
          ]
        };
      }
    } catch (err) {
      return { ok: false, error: err && err.message ? err.message : String(err) };
    }
  }

  function runAndGradeDcl(rawSql, ex) {
    const cleaned = stripSqlComments(normalizeSqlInput(rawSql)).replace(/;+\s*$/, "").trim();
    if (!cleaned) return { ok: false, error: "Bạn chưa nhập câu lệnh SQL nào." };

    const spec = ex.dclSpec;
    const isGrant = spec.action === "GRANT";
    const re = isGrant
      ? /^GRANT\s+(.+?)\s+ON\s+(?:TABLE\s+)?([A-Za-z_][A-Za-z0-9_]*)\s+TO\s+([A-Za-z_][A-Za-z0-9_]*)(\s+WITH\s+GRANT\s+OPTION)?$/i
      : /^REVOKE\s+(.+?)\s+ON\s+(?:TABLE\s+)?([A-Za-z_][A-Za-z0-9_]*)\s+FROM\s+([A-Za-z_][A-Za-z0-9_]*)(\s+(?:CASCADE|RESTRICT))?$/i;

    const m = cleaned.match(re);
    if (!m) {
      return {
        ok: true,
        pass: false,
        message: isGrant
          ? "Sai cú pháp GRANT. Chuẩn: GRANT <quyền> ON <tên_bảng> TO <người_dùng> [WITH GRANT OPTION];"
          : "Sai cú pháp REVOKE. Chuẩn: REVOKE <quyền> ON <tên_bảng> FROM <người_dùng> [CASCADE];",
        rows: [{ Lenh: cleaned, TrangThai: "Sai cú pháp DCL" }]
      };
    }

    const rawPrivs = m[1]
      .split(",")
      .map((p) => p.trim().toUpperCase().replace(/\s+PRIVILEGES$/i, ""))
      .filter(Boolean);
    const tbl = m[2];
    const usr = m[3];
    const optClause = (m[4] || "").trim().toUpperCase();

    const expPrivs = spec.privileges.map((p) => p.toUpperCase()).sort();
    const gotPrivs = Array.from(new Set(rawPrivs)).sort();

    if (tbl.toLowerCase() !== spec.table.toLowerCase()) {
      return { ok: true, pass: false, message: `Sai tên bảng: bạn ghi "${tbl}", đề yêu cầu "${spec.table}".`, rows: [{ Lenh: spec.action, Bang: tbl, NguoiDung: usr }] };
    }
    if (usr.toLowerCase() !== spec.user.toLowerCase()) {
      return { ok: true, pass: false, message: `Sai tên người dùng: bạn ghi "${usr}", đề yêu cầu "${spec.user}".`, rows: [{ Lenh: spec.action, Bang: tbl, NguoiDung: usr }] };
    }
    if (expPrivs.join(",") !== gotPrivs.join(",")) {
      return { ok: true, pass: false, message: `Danh sách quyền chưa khớp: bạn ghi [${gotPrivs.join(", ")}], đề yêu cầu [${expPrivs.join(", ")}].`, rows: [{ Lenh: spec.action, Quyen: gotPrivs.join(", "), Bang: tbl, NguoiDung: usr }] };
    }
    if (spec.withGrantOption && !/WITH\s+GRANT\s+OPTION/i.test(optClause)) {
      return { ok: true, pass: false, message: "Thiếu mệnh đề WITH GRANT OPTION ở cuối câu lệnh GRANT.", rows: [{ Lenh: spec.action, Quyen: gotPrivs.join(", "), Bang: tbl, NguoiDung: usr }] };
    }
    if (spec.cascade && !/CASCADE/i.test(optClause)) {
      return { ok: true, pass: false, message: "Thiếu từ khóa CASCADE ở cuối câu lệnh REVOKE.", rows: [{ Lenh: spec.action, Quyen: gotPrivs.join(", "), Bang: tbl, NguoiDung: usr }] };
    }

    return {
      ok: true,
      pass: true,
      message: `Chính xác! Đã ${isGrant ? "cấp" : "thu hồi"} quyền [${gotPrivs.join(", ")}] trên bảng ${tbl} ${isGrant ? "cho" : "từ"} ${usr}${optClause ? ` (${optClause})` : ""}.`,
      rows: [
        {
          Lenh: spec.action,
          Quyen: gotPrivs.join(", "),
          Bang: tbl.toUpperCase(),
          NguoiDung: usr,
          TuyChon: optClause || "Mặc định",
          TrangThai: "Thành công"
        }
      ]
    };
  }

  function splitTopLevelCommas(str) {
    const parts = [];
    let cur = "";
    let depth = 0;
    let inQuote = false;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === "'") {
        inQuote = !inQuote;
        cur += ch;
      } else if (!inQuote && ch === "(") {
        depth++;
        cur += ch;
      } else if (!inQuote && ch === ")") {
        depth = Math.max(0, depth - 1);
        cur += ch;
      } else if (!inQuote && depth === 0 && ch === ",") {
        parts.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) parts.push(cur.trim());
    return parts;
  }

  function execDmlCompat(db, rawSql) {
    const stmts = stripSqlComments(rawSql)
      .split(";")
      .map((s) => s.trim())
      .filter(Boolean);
    for (let st of stmts) {
      // 1. AlaSQL compat: INSERT INTO T (c1, c2, ...) SELECT e1, e2, ... FROM ... requires AS aliases on literals
      const insMatch = st.match(/^INSERT\s+INTO\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(([^)]+)\)\s+SELECT\s+([\s\S]+?)\s+FROM\s+([\s\S]+)$/i);
      if (insMatch) {
        const [, tbl, colStr, selStr, rest] = insMatch;
        const cols = colStr.split(",").map((c) => c.trim()).filter(Boolean);
        const exprs = splitTopLevelCommas(selStr);
        if (cols.length === exprs.length) {
          const aliased = exprs.map((e, idx) => (/\bAS\s+[A-Za-z_]/i.test(e) ? e : `${e} AS ${cols[idx]}`));
          st = `INSERT INTO ${tbl} (${cols.join(", ")}) SELECT ${aliased.join(", ")} FROM ${rest}`;
        }
      }

      // 2. AlaSQL compat: DELETE ... NOT IN (SELECT ...) throws internal "p is not defined" -> pre-evaluate subquery
      if (/^DELETE\b/i.test(st) && /\bNOT\s+IN\s*\(\s*SELECT\b/i.test(st)) {
        st = st.replace(/\bNOT\s+IN\s*\(\s*(SELECT[\s\S]+?)\)/gi, (_, subSql) => {
          const subRows = db.exec(subSql);
          const vals = (Array.isArray(subRows) ? subRows : [])
            .map((r) => {
              const firstKey = Object.keys(r)[0];
              return firstKey !== undefined ? r[firstKey] : undefined;
            })
            .filter((v) => v !== null && v !== undefined);
          if (vals.length === 0) return "NOT IN (NULL)";
          const litList = vals
            .map((v) => (typeof v === "number" ? String(v) : `'${String(v).replace(/'/g, "''")}'`))
            .join(", ");
          return `NOT IN (${litList})`;
        });
      }

      db.exec(st);
    }
  }

  function runSqlOnFreshDB(rawSql, ex) {
    const cleaned = normalizeSqlInput(rawSql);
    if (!cleaned) {
      return { ok: false, error: "Bạn chưa nhập câu lệnh SQL nào." };
    }
    try {
      const db = createJudgeDB();
      let rows;
      if (ex.type === "dml") {
        execDmlCompat(db, cleaned);
        rows = db.exec(ex.checkQuery);
      } else {
        const res = db.exec(cleaned);
        if (Array.isArray(res) && res.length > 0 && Array.isArray(res[res.length - 1])) {
          rows = res[res.length - 1];
        } else {
          rows = res;
        }
      }
      if (!Array.isArray(rows)) {
        return { ok: false, error: "Câu lệnh không trả về bảng dữ liệu (hãy kiểm tra lại cú pháp SELECT)." };
      }
      return { ok: true, rows };
    } catch (err) {
      return { ok: false, error: err && err.message ? err.message : String(err) };
    }
  }

  function normalizeCell(val) {
    if (val === null || val === undefined) return "__NULL__";
    if (typeof val === "number") {
      if (Number.isNaN(val)) return "__NAN__";
      return Math.round(val * 100) / 100;
    }
    const s = String(val).trim();
    if (s !== "" && !Number.isNaN(Number(s)) && /^-?\d+(\.\d+)?$/.test(s)) {
      return Math.round(Number(s) * 100) / 100;
    }
    return s;
  }

  function rowToNormalizedArray(row) {
    return Object.keys(row).map((k) => normalizeCell(row[k]));
  }

  function compareResultSets(userRows, expectedRows, orderMatters) {
    if (userRows.length !== expectedRows.length) {
      return {
        pass: false,
        reason: `Sai số dòng kết quả: câu lệnh của bạn trả về ${userRows.length} dòng, nhưng đáp án mong đợi là ${expectedRows.length} dòng.`
      };
    }
    if (expectedRows.length === 0) return { pass: true, reason: "Chính xác!" };

    const uCols = Object.keys(userRows[0]).length;
    const eCols = Object.keys(expectedRows[0]).length;
    if (uCols !== eCols) {
      return {
        pass: false,
        reason: `Sai số cột: bạn đang chọn ${uCols} cột, nhưng đề bài yêu cầu ${eCols} cột (${Object.keys(expectedRows[0]).join(", ")}).`
      };
    }

    const uNorm = userRows.map(rowToNormalizedArray);
    const eNorm = expectedRows.map(rowToNormalizedArray);

    const rowsEqual = (a, b) => {
      if (a.length !== b.length) return false;
      for (let i = 0; i < a.length; i++) {
        if (typeof a[i] === "number" && typeof b[i] === "number") {
          if (Math.abs(a[i] - b[i]) > 0.015) return false;
        } else if (a[i] !== b[i]) {
          return false;
        }
      }
      return true;
    };

    if (orderMatters) {
      for (let i = 0; i < uNorm.length; i++) {
        if (!rowsEqual(uNorm[i], eNorm[i])) {
          return {
            pass: false,
            reason: `Dữ liệu hoặc thứ tự sắp xếp ở dòng ${i + 1} chưa khớp với kết quả mong đợi (hãy kiểm tra lại điều kiện lọc và mệnh đề ORDER BY).`
          };
        }
      }
      return { pass: true, reason: "Tuyệt vời! Kết quả khớp hoàn toàn về dữ liệu lẫn thứ tự sắp xếp." };
    } else {
      const used = new Array(eNorm.length).fill(false);
      for (let i = 0; i < uNorm.length; i++) {
        let found = false;
        for (let j = 0; j < eNorm.length; j++) {
          if (!used[j] && rowsEqual(uNorm[i], eNorm[j])) {
            used[j] = true;
            found = true;
            break;
          }
        }
        if (!found) {
          return {
            pass: false,
            reason: "Giá trị dữ liệu trả về chưa khớp với đáp án mong đợi. Hãy đối chiếu bảng Kết quả của bạn và Kết quả mong đợi bên dưới."
          };
        }
      }
      return { pass: true, reason: "Chính xác! Câu lệnh SQL của bạn trả về đúng hoàn toàn kết quả mong đợi." };
    }
  }

  function renderResultTableHtml(rows, title) {
    if (!rows || rows.length === 0) {
      return `
        <div class="sql-result-wrap">
          <div class="sql-result-label">
            <span style="display:inline-flex;align-items:center;gap:6px">${ICONS.table} ${esc(title)}</span>
            <span>0 dòng</span>
          </div>
          <div style="padding:14px;font-size:13px;color:var(--text-soft);text-align:center">Không có dòng dữ liệu nào được trả về.</div>
        </div>
      `;
    }
    const cols = Object.keys(rows[0]);
    return `
      <div class="sql-result-wrap">
        <div class="sql-result-label">
          <span style="display:inline-flex;align-items:center;gap:6px">${ICONS.table} ${esc(title)}</span>
          <span>${rows.length} dòng</span>
        </div>
        <div style="overflow-x:auto">
          <table class="sql-result-table">
            <thead>
              <tr>${cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (r) =>
                    `<tr>${cols
                      .map((c) => {
                        const v = r[c];
                        if (v === null || v === undefined) {
                          return `<td style="color:var(--text-soft);font-style:italic">NULL</td>`;
                        }
                        return `<td>${esc(v)}</td>`;
                      })
                      .join("")}</tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function buildPracticeSchemaObject(practice) {
    return {
      name: `QL_SINHVIEN (Dữ liệu thực hành ${practice.exercises.length} bài)`,
      tables: practice.tablesMeta.map((t) => ({
        name: t.name,
        columns: t.columns,
        sampleRows: practice.seedData[t.name].map((row) =>
          t.columns.map((c) => (row[c.name] === null || row[c.name] === undefined ? "NULL" : String(row[c.name])))
        )
      }))
    };
  }

  function renderSqlLab(options = {}) {
    const lab = window.CSDL_DATA?.sqlLab;
    const practice = window.CSDL_DATA?.sqlPractice;
    if (!lab) {
      root.innerHTML = `<div class="loading-state">Không tìm thấy dữ liệu Code SQL.</div>`;
      return;
    }
    const prevJudgeList = root.querySelector(".judge-list");
    const savedJudgeScroll = options.resetListScroll ? 0 : (prevJudgeList ? prevJudgeList.scrollTop : 0);
    sqlCopyStore = [];

    const totalPractice = practice ? practice.exercises.length : 0;
    const solvedCount = practice
      ? practice.exercises.filter((e) => !!progress.sqlSolved[e.id]).length
      : 0;
    const solvedPct = totalPractice ? Math.round((solvedCount / totalPractice) * 100) : 0;

    const levels = ["Tất cả", "Cơ bản", "Trung bình", "Nâng cao"];
    const filteredExamples =
      state.sqlLevelFilter === "Tất cả"
        ? lab.examples
        : lab.examples.filter((ex) => ex.level === state.sqlLevelFilter);

    const activeSchema =
      state.sqlTab === "practice" && practice ? buildPracticeSchemaObject(practice) : lab.schema;

    let practiceContent = "";
    if (state.sqlTab === "practice" && practice) {
      const exList = practice.exercises;
      const judgeLevels = ["Tất cả", "Dễ", "Trung bình", "Khó", "Tạo bảng (DDL)", "INSERT/DELETE", "ALTER/DROP", "TCL/DCL"];
      const filterByMode = (list, mode) => {
        if (mode === "Tất cả") return list;
        if (mode === "Tạo bảng (DDL)") return list.filter((e) => e.type === "ddl" && e.number <= 80);
        if (mode === "INSERT/DELETE") return list.filter((e) => e.topic === "INSERT" || e.topic === "DELETE");
        if (mode === "ALTER/DROP") return list.filter((e) => e.topic === "ALTER" || e.topic === "DROP");
        if (mode === "TCL/DCL") return list.filter((e) => e.type === "tcl" || e.type === "dcl");
        return list.filter((e) => e.level === mode);
      };
      const filteredList = filterByMode(exList, state.judgeLevelFilter);
      const currentEx = exList[state.judgeIndex] || exList[0];
      const isSolved = !!progress.sqlSolved[currentEx.id];
      const currentCode = progress.sqlCode[currentEx.id] || "";
      const lastRun = state.judgeLastRun;

      let verdictHtml = "";
      if (lastRun) {
        if (lastRun.error) {
          verdictHtml = `
            <div class="judge-verdict is-fail">
              <div class="judge-verdict-title">${ICONS.xCircle} Lỗi cú pháp / thực thi SQL</div>
              <div style="font-family:var(--font-mono);font-size:12.5px">${esc(lastRun.error)}</div>
            </div>
          `;
        } else if (lastRun.mode === "run") {
          verdictHtml = `
            <div class="judge-verdict is-info">
              <div class="judge-verdict-title">${ICONS.play} Chạy thử thành công (${lastRun.userRows.length} dòng)</div>
              <div>Bấm <strong>Chấm bài</strong> để hệ thống đối chiếu kết quả với đáp án chuẩn.</div>
            </div>
            ${renderResultTableHtml(lastRun.userRows, "Kết quả chạy thử của bạn")}
          `;
        } else if (lastRun.pass) {
          verdictHtml = `
            <div class="judge-verdict is-pass">
              <div class="judge-verdict-title">${ICONS.checkCircle} CHÍNH XÁC (PASS) — Bạn đã vượt qua Bài ${pad2(currentEx.number)}!</div>
              <div>${esc(lastRun.message)}</div>
            </div>
            ${renderResultTableHtml(lastRun.userRows, "Kết quả của bạn (Khớp 100%)")}
          `;
        } else {
          verdictHtml = `
            <div class="judge-verdict is-fail">
              <div class="judge-verdict-title">${ICONS.xCircle} CHƯA ĐÚNG (FAIL)</div>
              <div>${esc(lastRun.message)}</div>
            </div>
            ${
              lastRun.isDdl
                ? renderResultTableHtml(lastRun.userRows, "Cấu trúc bảng hiện tại sau khi chạy lệnh của bạn")
                : `<div class="judge-compare-grid">
                    ${renderResultTableHtml(lastRun.userRows, "Kết quả của bạn")}
                    ${renderResultTableHtml(lastRun.expectedRows, "Kết quả mong đợi")}
                  </div>`
            }
          `;
        }
      }

      practiceContent = `
        <div class="judge-layout ${state.judgeSidebarOpen ? "" : "sidebar-hidden"}">
          <aside class="judge-sidebar">
            <div class="judge-progress-head">
              <span>Tiến độ thực hành</span>
              <div style="display:inline-flex;align-items:center;gap:8px">
                <span style="font-family:var(--font-mono);color:var(--primary)">${solvedCount}/${totalPractice} (${solvedPct}%)</span>
                <button class="btn btn-outline btn-sm" id="judge-hide-sidebar" style="padding:2px 6px" title="Ẩn danh sách bài">${ICONS.close}</button>
              </div>
            </div>
            <div class="progress-bar"><div class="progress-fill" style="width:${solvedPct}%;background:var(--success)"></div></div>
            <div class="judge-filter-row">
              ${judgeLevels
                .map(
                  (lv) =>
                    `<button class="judge-filter-btn ${state.judgeLevelFilter === lv ? "active" : ""}" data-judge-filter="${esc(lv)}">${esc(lv)}</button>`
                )
                .join("")}
            </div>
            <div class="judge-list">
              ${filteredList
                .map((item) => {
                  const idx = exList.findIndex((x) => x.id === item.id);
                  const solved = !!progress.sqlSolved[item.id];
                  const active = idx === state.judgeIndex;
                  const lvlCls = item.level === "Dễ" ? "lvl-easy" : item.level === "Trung bình" ? "lvl-medium" : "lvl-hard";
                  return `
                    <button class="judge-item ${active ? "active" : ""} ${solved ? "solved" : ""}" data-judge-select="${idx}" title="Bài ${item.number}: ${esc(item.title)}">
                      <span class="judge-item-num">${solved ? "✓" : pad2(item.number)}</span>
                      <span class="judge-item-title">${esc(item.title)}</span>
                      <span class="judge-item-lvl ${lvlCls}" title="${esc(item.level)}"></span>
                    </button>
                  `;
                })
                .join("")}
            </div>
          </aside>

          <div class="judge-main">
            <div class="judge-card">
              <div class="sql-ex-head">
                <div>
                  <div class="sql-ex-badges">
                    <span class="exam-num-badge" style="margin:0">BÀI ${pad2(currentEx.number)} / ${totalPractice}</span>
                    ${difficultyPill(currentEx.level)}
                    <span class="pill">${esc(currentEx.topic)}</span>
                    ${isSolved ? `<span class="pill pill-easy">${ICONS.check} Đã vượt qua</span>` : ""}
                  </div>
                  <h3 class="sql-ex-title">${esc(currentEx.title)}</h3>
                </div>
                <div class="toolbar-group">
                  <button class="btn btn-outline btn-sm" id="judge-toggle-sidebar">
                    ${state.judgeSidebarOpen ? `${ICONS.eyeOff} Ẩn danh sách` : `${ICONS.layers} Hiện danh sách (${solvedCount}/${totalPractice})`}
                  </button>
                  <button class="btn btn-outline btn-sm" id="judge-prev" ${state.judgeIndex === 0 ? "disabled" : ""}>${ICONS.arrowLeft} Bài trước</button>
                  <button class="btn btn-outline btn-sm" id="judge-next" ${state.judgeIndex === exList.length - 1 ? "disabled" : ""}>Bài tiếp ${ICONS.arrowRight}</button>
                </div>
              </div>

              <p class="sql-ex-problem"><strong>Yêu cầu:</strong> ${esc(currentEx.prompt)}</p>

              <div class="toolbar-group">
                <button class="btn btn-outline btn-sm" id="judge-toggle-hint">${ICONS.bulb} ${state.judgeShowHint ? "Ẩn gợi ý" : "Xem gợi ý"}</button>
                <button class="btn btn-outline btn-sm" id="judge-toggle-sol">${state.judgeShowSolution ? `${ICONS.eyeOff} Ẩn lời giải mẫu` : `${ICONS.eye} Xem lời giải mẫu`}</button>
              </div>

              ${
                state.judgeShowHint
                  ? `<div class="judge-hint-box"><strong>Gợi ý:</strong> ${esc(currentEx.hint)}</div>`
                  : ""
              }

              ${
                state.judgeShowSolution
                  ? renderSqlCodeBlock(currentEx.solution, `Lời giải mẫu • Bài ${pad2(currentEx.number)}`)
                  : ""
              }

              <div class="judge-editor-wrap">
                <div class="judge-editor-bar">
                  <span>SQL EDITOR • ${esc(currentEx.type === "ddl" ? "DDL (CREATE / ALTER / DROP)" : currentEx.type === "tcl" ? "TCL (COMMIT / ROLLBACK)" : currentEx.type === "dcl" ? "DCL (GRANT / REVOKE)" : currentEx.type === "dml" ? "DML (INSERT / UPDATE / DELETE)" : "DQL (SELECT)")}</span>
                  <span>Ctrl + Enter để Chấm bài</span>
                </div>
                <textarea class="judge-textarea" id="judge-sql-input" spellcheck="false" placeholder="${currentEx.type === "ddl" ? "-- Nhập câu lệnh DDL tạo/sửa/xóa bảng...\nCREATE TABLE ..." : currentEx.type === "tcl" ? "-- Nhập giao dịch SQL...\nBEGIN TRANSACTION;\n...\nCOMMIT;" : currentEx.type === "dcl" ? "-- Nhập câu lệnh phân quyền DCL...\nGRANT ... ON ... TO ...;" : "-- Nhập câu lệnh SQL của bạn tại đây...\nSELECT ..."}">${esc(currentCode)}</textarea>
              </div>

              <div class="judge-actions">
                <div class="toolbar-group">
                  <button class="btn btn-primary" id="judge-btn-grade">${ICONS.check} Chấm bài</button>
                  <button class="btn btn-outline" id="judge-btn-run">${ICONS.play} Chạy thử</button>
                </div>
                <button class="btn btn-danger-outline btn-sm" id="judge-btn-clear">${ICONS.refresh} Xóa code</button>
              </div>

              ${verdictHtml}
            </div>
          </div>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="view-header">
        <div>
          <div class="breadcrumb"><a href="#" onclick="window.__csdlNav('home');return false;">Tổng quan</a> / <span>Code SQL</span></div>
          <h1>Code SQL — Lý thuyết, Ví dụ &amp; ${totalPractice} Bài chấm code</h1>
        </div>
        <div class="sql-mode-tabs" style="margin:0">
          <button class="sql-mode-btn ${state.sqlTab === "theory" ? "active" : ""}" data-sql-tab="theory">
            ${ICONS.book} Lý thuyết (${lab.theory.length})
          </button>
          <button class="sql-mode-btn ${state.sqlTab === "examples" ? "active" : ""}" data-sql-tab="examples">
            ${ICONS.table} Ví dụ (${lab.examples.length})
          </button>
          <button class="sql-mode-btn ${state.sqlTab === "practice" ? "active" : ""}" data-sql-tab="practice">
            ${ICONS.code} Thực hành chấm code (${solvedCount}/${totalPractice})
          </button>
        </div>
      </div>

      ${renderSqlSchemaCard(activeSchema)}

      ${
        state.sqlTab === "theory"
          ? `
        <div class="theory-layout">
          <aside class="theory-toc" aria-label="Mục lục SQL">
            <div class="toc-title">8 Chủ đề Code SQL</div>
            <nav class="toc-list">
              ${lab.theory
                .map(
                  (sec, idx) =>
                    `<a class="toc-link" href="#${sec.id}"><strong>${pad2(idx + 1)}.</strong> ${esc(sec.tag)} — ${esc(sec.title.replace(/^\d+\.\s*/, ""))}</a>`
                )
                .join("")}
            </nav>
          </aside>

          <div class="theory-list">
            ${lab.theory
              .map(
                (sec) => `
              <section class="theory-card" id="${sec.id}">
                <h3>
                  <span class="theory-num">${esc(sec.tag)}</span>
                  <span>${esc(sec.title)}</span>
                </h3>
                <p class="card-desc" style="margin-bottom:12px">${esc(sec.summary)}</p>
                <ul>
                  ${sec.points.map((p) => `<li>${p}</li>`).join("")}
                </ul>
                ${renderSqlCodeBlock(sec.syntax, `Cú pháp mẫu • ${sec.tag}`)}
                ${
                  sec.tip
                    ? `<div class="example-box"><span class="example-label">${ICONS.bulb} Lưu ý quan trọng:</span>${esc(sec.tip)}</div>`
                    : ""
                }
              </section>
            `
              )
              .join("")}

            <div class="section-head" style="margin-top:8px">
              <button class="btn btn-outline" onclick="window.__csdlNav('home')">${ICONS.arrowLeft} Về tổng quan</button>
              <button class="btn btn-primary" id="sql-jump-practice">Thực hành ngay 50 bài chấm code ${ICONS.arrowRight}</button>
            </div>
          </div>
        </div>
      `
          : state.sqlTab === "examples"
          ? `
        <div class="quiz-toolbar">
          <div class="filter-tabs" style="margin:0">
            ${levels
              .map(
                (lv) =>
                  `<button class="filter-tab ${state.sqlLevelFilter === lv ? "active" : ""}" data-sql-level="${esc(lv)}">${esc(lv)}</button>`
              )
              .join("")}
          </div>
          <label class="toggle-chip">
            <input type="checkbox" id="chk-sql-practice" ${state.sqlPracticeMode ? "checked" : ""} />
            Chế độ tự luyện (ẩn lời giải trước)
          </label>
        </div>

        <div class="sql-examples-list">
          ${filteredExamples
            .map((ex) => {
              const showSol = !state.sqlPracticeMode || !!state.sqlExpandedExamples[ex.id];
              const draft = state.sqlDrafts[ex.id] || "";
              return `
                <article class="sql-example-card">
                  <div class="sql-ex-head">
                    <div>
                      <div class="sql-ex-badges">
                        <span class="exam-num-badge" style="margin:0">BÀI ${pad2(ex.number)}</span>
                        ${difficultyPill(ex.level)}
                        <span class="pill">${esc(ex.topic)}</span>
                      </div>
                      <h3 class="sql-ex-title">${esc(ex.title)}</h3>
                    </div>
                    <button class="btn btn-outline btn-sm" data-toggle-sol="${ex.id}">
                      ${showSol ? `${ICONS.eyeOff} Ẩn lời giải` : `${ICONS.eye} Xem lời giải &amp; kết quả`}
                    </button>
                  </div>

                  <p class="sql-ex-problem"><strong>Đề bài:</strong> ${esc(ex.problem)}</p>

                  ${
                    state.sqlPracticeMode
                      ? `<textarea class="sql-scratchpad" data-sql-draft="${ex.id}" placeholder="-- Thử tự viết câu lệnh SQL của bạn tại đây trước khi xem lời giải...">${esc(draft)}</textarea>`
                      : ""
                  }

                  ${
                    showSol
                      ? `
                    <div class="sql-solution-box">
                      ${renderSqlCodeBlock(ex.sql, `Lời giải SQL • Bài ${pad2(ex.number)}`)}
                      <div class="sql-result-wrap">
                        <div class="sql-result-label">
                          <span style="display:inline-flex;align-items:center;gap:6px">${ICONS.table} Bảng kết quả đầu ra</span>
                          <span>${ex.output.rows.length} dòng</span>
                        </div>
                        <div style="overflow-x:auto">
                          <table class="sql-result-table">
                            <thead>
                              <tr>${ex.output.columns.map((col) => `<th>${esc(col)}</th>`).join("")}</tr>
                            </thead>
                            <tbody>
                              ${ex.output.rows
                                .map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`)
                                .join("")}
                            </tbody>
                          </table>
                        </div>
                      </div>
                      <div class="sql-explain">
                        <strong>Giải thích:</strong> ${esc(ex.explanation)}
                      </div>
                    </div>
                  `
                      : ""
                  }
                </article>
              `;
            })
            .join("")}
        </div>
      `
          : practiceContent
      }
    `;

    document.getElementById("toggle-sql-schema").addEventListener("click", () => {
      state.sqlSchemaOpen = !state.sqlSchemaOpen;
      renderSqlLab();
    });

    root.querySelectorAll("[data-sql-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.sqlTab = btn.dataset.sqlTab;
        updateNavActive();
        renderSqlLab();
      });
    });

    const jumpPractice = document.getElementById("sql-jump-practice");
    if (jumpPractice) {
      jumpPractice.addEventListener("click", () => {
        state.sqlTab = "practice";
        renderSqlLab();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    root.querySelectorAll("[data-sql-level]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.sqlLevelFilter = btn.dataset.sqlLevel;
        renderSqlLab();
      });
    });

    const practiceChk = document.getElementById("chk-sql-practice");
    if (practiceChk) {
      practiceChk.addEventListener("change", (e) => {
        state.sqlPracticeMode = e.target.checked;
        if (state.sqlPracticeMode) state.sqlExpandedExamples = {};
        renderSqlLab();
      });
    }

    root.querySelectorAll("[data-toggle-sol]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleSol;
        if (!state.sqlPracticeMode) {
          state.sqlPracticeMode = true;
          lab.examples.forEach((item) => {
            state.sqlExpandedExamples[item.id] = item.id !== id;
          });
        } else {
          state.sqlExpandedExamples[id] = !state.sqlExpandedExamples[id];
        }
        renderSqlLab();
      });
    });

    root.querySelectorAll("[data-sql-draft]").forEach((ta) => {
      ta.addEventListener("input", () => {
        state.sqlDrafts[ta.dataset.sqlDraft] = ta.value;
      });
    });

    /* Bind SQL Judge (80 Exercises) events */
    if (state.sqlTab === "practice" && practice) {
      const nextJudgeList = root.querySelector(".judge-list");
      if (nextJudgeList) {
        nextJudgeList.scrollTop = savedJudgeScroll;
        if (options.ensureActiveVisible) {
          const activeItem = nextJudgeList.querySelector(".judge-item.active");
          if (activeItem) activeItem.scrollIntoView({ block: "nearest" });
        }
      }

      const exList = practice.exercises;
      const currentEx = exList[state.judgeIndex] || exList[0];

      const selectExercise = (idx, ensureVisible = false) => {
        state.judgeIndex = idx;
        state.judgeShowHint = false;
        state.judgeShowSolution = false;
        state.judgeLastRun = null;
        renderSqlLab({ ensureActiveVisible: ensureVisible });
      };

      root.querySelectorAll("[data-judge-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.judgeLevelFilter = btn.dataset.judgeFilter;
          const nextFiltered =
            state.judgeLevelFilter === "Tất cả"
              ? exList
              : state.judgeLevelFilter === "Tạo bảng (DDL)"
              ? exList.filter((e) => e.type === "ddl" && e.number <= 80)
              : state.judgeLevelFilter === "INSERT/DELETE"
              ? exList.filter((e) => e.topic === "INSERT" || e.topic === "DELETE")
              : state.judgeLevelFilter === "ALTER/DROP"
              ? exList.filter((e) => e.topic === "ALTER" || e.topic === "DROP")
              : state.judgeLevelFilter === "TCL/DCL"
              ? exList.filter((e) => e.type === "tcl" || e.type === "dcl")
              : exList.filter((e) => e.level === state.judgeLevelFilter);
          if (nextFiltered.length && !nextFiltered.some((e) => e.id === exList[state.judgeIndex]?.id)) {
            state.judgeIndex = exList.findIndex((x) => x.id === nextFiltered[0].id);
            state.judgeShowHint = false;
            state.judgeShowSolution = false;
            state.judgeLastRun = null;
          }
          renderSqlLab({ resetListScroll: true });
        });
      });

      root.querySelectorAll("[data-judge-select]").forEach((btn) => {
        btn.addEventListener("click", () => selectExercise(Number(btn.dataset.judgeSelect), false));
      });

      const toggleJudgeSidebar = () => {
        state.judgeSidebarOpen = !state.judgeSidebarOpen;
        renderSqlLab();
      };
      const toggleSideBtn = document.getElementById("judge-toggle-sidebar");
      if (toggleSideBtn) toggleSideBtn.addEventListener("click", toggleJudgeSidebar);
      const hideSideBtn = document.getElementById("judge-hide-sidebar");
      if (hideSideBtn) hideSideBtn.addEventListener("click", toggleJudgeSidebar);

      document.getElementById("judge-prev").addEventListener("click", () => {
        if (state.judgeIndex > 0) selectExercise(state.judgeIndex - 1, true);
      });
      document.getElementById("judge-next").addEventListener("click", () => {
        if (state.judgeIndex < exList.length - 1) selectExercise(state.judgeIndex + 1, true);
      });
      document.getElementById("judge-toggle-hint").addEventListener("click", () => {
        state.judgeShowHint = !state.judgeShowHint;
        renderSqlLab();
      });
      document.getElementById("judge-toggle-sol").addEventListener("click", () => {
        state.judgeShowSolution = !state.judgeShowSolution;
        renderSqlLab();
      });

      const sqlInput = document.getElementById("judge-sql-input");
      sqlInput.addEventListener("input", () => {
        progress.sqlCode[currentEx.id] = sqlInput.value;
        saveProgress();
      });
      sqlInput.addEventListener("keydown", (e) => {
        if (e.key === "Tab") {
          e.preventDefault();
          const start = sqlInput.selectionStart;
          const end = sqlInput.selectionEnd;
          sqlInput.value = sqlInput.value.substring(0, start) + "  " + sqlInput.value.substring(end);
          sqlInput.selectionStart = sqlInput.selectionEnd = start + 2;
          progress.sqlCode[currentEx.id] = sqlInput.value;
          saveProgress();
        } else if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
          e.preventDefault();
          document.getElementById("judge-btn-grade").click();
        }
      });

      document.getElementById("judge-btn-run").addEventListener("click", () => {
        if (currentEx.type === "ddl") {
          const res = runDdlOnFreshDB(sqlInput.value, currentEx);
          state.judgeLastRun = res.ok
            ? { mode: "run", isDdl: true, userRows: res.rows }
            : { mode: "run", isDdl: true, error: res.error };
          renderSqlLab();
          return;
        }
        if (currentEx.type === "tcl" || currentEx.type === "dcl") {
          const res = currentEx.type === "tcl" ? runAndGradeTcl(sqlInput.value, currentEx) : runAndGradeDcl(sqlInput.value, currentEx);
          state.judgeLastRun = !res.ok
            ? { mode: "run", isDdl: true, error: res.error }
            : { mode: "run", isDdl: true, userRows: res.rows };
          renderSqlLab();
          return;
        }
        const res = runSqlOnFreshDB(sqlInput.value, currentEx);
        if (!res.ok) {
          state.judgeLastRun = { mode: "run", error: res.error };
        } else {
          state.judgeLastRun = { mode: "run", userRows: res.rows };
        }
        renderSqlLab();
      });

      document.getElementById("judge-btn-grade").addEventListener("click", () => {
        if (currentEx.type === "ddl") {
          const execRes = runDdlOnFreshDB(sqlInput.value, currentEx);
          if (!execRes.ok) {
            state.judgeLastRun = { mode: "grade", isDdl: true, pass: false, error: execRes.error };
            renderSqlLab();
            return;
          }
          const cmp = gradeDdlResult(execRes, currentEx);
          if (cmp.pass) {
            progress.sqlSolved[currentEx.id] = true;
            saveProgress();
          }
          state.judgeLastRun = {
            mode: "grade",
            isDdl: true,
            pass: cmp.pass,
            message: cmp.reason,
            userRows: execRes.rows
          };
          renderSqlLab();
          return;
        }
        if (currentEx.type === "tcl" || currentEx.type === "dcl") {
          const res = currentEx.type === "tcl" ? runAndGradeTcl(sqlInput.value, currentEx) : runAndGradeDcl(sqlInput.value, currentEx);
          if (!res.ok) {
            state.judgeLastRun = { mode: "grade", isDdl: true, pass: false, error: res.error };
            renderSqlLab();
            return;
          }
          if (res.pass) {
            progress.sqlSolved[currentEx.id] = true;
            saveProgress();
          }
          state.judgeLastRun = {
            mode: "grade",
            isDdl: !res.expectedRows,
            pass: res.pass,
            message: res.message,
            userRows: res.rows,
            expectedRows: res.expectedRows
          };
          renderSqlLab();
          return;
        }
        const userRes = runSqlOnFreshDB(sqlInput.value, currentEx);
        if (!userRes.ok) {
          state.judgeLastRun = { mode: "grade", pass: false, error: userRes.error };
          renderSqlLab();
          return;
        }
        const expRes = runSqlOnFreshDB(currentEx.solution, currentEx);
        const cmp = compareResultSets(userRes.rows, expRes.rows, !!currentEx.orderMatters);
        if (cmp.pass) {
          progress.sqlSolved[currentEx.id] = true;
          saveProgress();
        }
        state.judgeLastRun = {
          mode: "grade",
          pass: cmp.pass,
          message: cmp.reason,
          userRows: userRes.rows,
          expectedRows: expRes.rows
        };
        renderSqlLab();
      });

      document.getElementById("judge-btn-clear").addEventListener("click", () => {
        progress.sqlCode[currentEx.id] = "";
        saveProgress();
        state.judgeLastRun = null;
        renderSqlLab();
      });
    }

    bindSqlCopyButtons();
  }

  /* ================= SEPARATE 350-QUESTION BANK (10 EXAMS x 35 Q) ================= */
  function renderBank350List() {
    const exams = getBank350Exams();
    const totalQs = exams.reduce((s, e) => s + e.questions.length, 0);
    const doneCount = exams.filter((e) => !!progress.bank350Best[e.id]).length;
    const bestScores = exams.map((e) => progress.bank350Best[e.id]?.score).filter((v) => v !== undefined);
    const maxScore = bestScores.length ? Math.max(...bestScores) : 0;

    const qFilter = (state.b350Search || "").trim().toLowerCase();
    const filtered = qFilter
      ? exams.filter(
          (e) =>
            e.title.toLowerCase().includes(qFilter) ||
            e.rangeLabel.toLowerCase().includes(qFilter) ||
            `b350-${pad2(e.number)}`.includes(qFilter)
        )
      : exams;

    root.innerHTML = `
      <div class="stat-box-grid">
        <div class="stat-box">
          <div>
            <div class="stat-box-label">Tổng số đề</div>
            <div class="stat-box-val">${exams.length}</div>
          </div>
          <span class="stat-box-icon">${ICONS.layers}</span>
        </div>
        <div class="stat-box">
          <div>
            <div class="stat-box-label">Tổng câu hỏi</div>
            <div class="stat-box-val">${totalQs}</div>
          </div>
          <span class="stat-box-icon is-blue">${ICONS.fileText}</span>
        </div>
        <div class="stat-box">
          <div>
            <div class="stat-box-label">Đã hoàn thành</div>
            <div class="stat-box-val">${doneCount}/${exams.length}</div>
          </div>
          <span class="stat-box-icon is-green">${ICONS.checkCircle}</span>
        </div>
        <div class="stat-box">
          <div>
            <div class="stat-box-label">Điểm cao nhất</div>
            <div class="stat-box-val">${maxScore ? `${maxScore}/10` : "—"}</div>
          </div>
          <span class="stat-box-icon is-amber">${ICONS.trophy}</span>
        </div>
      </div>

      <div class="list-toolbar">
        <div class="search-box">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input class="search-input" id="b350-search-input" type="text" placeholder="Tìm theo tên đề, khoảng câu (vd: B350-01, 1–35)..." value="${esc(state.b350Search || "")}" />
        </div>
      </div>

      <div class="dblab-list">
        ${filtered
          .map((ex) => {
            const best = progress.bank350Best[ex.id];
            return `
              <div class="dblab-row">
                <div class="dblab-row-main">
                  <div class="dblab-row-top">
                    <span class="dblab-code">B350-${pad2(ex.number)}</span>
                    <span class="dblab-row-title">${esc(ex.title)}</span>
                    <span class="pill">${esc(ex.rangeLabel)}</span>
                    ${best ? `<span class="pill pill-easy"><span class="pill-dot"></span>Đã làm (${best.score}/10)</span>` : ""}
                  </div>
                  <div class="dblab-row-meta">
                    <span>${ICONS.fileText} ${ex.questions.length} câu hỏi</span>
                    <span>${ICONS.clock} ${ex.durationMinutes} phút</span>
                    <span>Nguồn: CSDL Trắc nghiệm 350 câu.pdf</span>
                  </div>
                </div>
                <div class="dblab-row-actions">
                  <button class="tag-blue" data-b350-practice="${ex.id}">${ICONS.book} Luyện ngay</button>
                  <button class="tag-green" data-b350-exam="${ex.id}">${ICONS.play} Thi ${ex.durationMinutes}p</button>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;

    const bSearch = document.getElementById("b350-search-input");
    if (bSearch) {
      bSearch.addEventListener("input", () => {
        state.b350Search = bSearch.value;
        const pos = bSearch.selectionStart;
        renderBank350List();
        const nextInput = document.getElementById("b350-search-input");
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }
    root.querySelectorAll("[data-b350-exam]").forEach((btn) =>
      btn.addEventListener("click", () => startBank350Exam(btn.dataset.b350Exam, false))
    );
    root.querySelectorAll("[data-b350-practice]").forEach((btn) =>
      btn.addEventListener("click", () => startBank350Exam(btn.dataset.b350Practice, true))
    );
  }

  /* ================= DEDICATED FINAL REAL EXAM (FROM 30 PHOTOS) ================= */
  function renderFinalRealView() {
    const ex = getFinalRealExam();
    if (!ex) {
      root.innerHTML = `<div class="loading-state">Chưa tải được dữ liệu Đề thi thật.</div>`;
      return;
    }
    const best = progress.finalRealBest;
    const diagramCount = ex.questions.filter((q) => !!q.diagram).length;

    root.innerHTML = `
      <div class="stat-box-grid">
        <div class="stat-box">
          <div>
            <div class="stat-box-label">Số câu hỏi</div>
            <div class="stat-box-val">${ex.questions.length}</div>
          </div>
          <span class="stat-box-icon">${ICONS.fileText}</span>
        </div>
        <div class="stat-box">
          <div>
            <div class="stat-box-label">Câu có sơ đồ ER/EER</div>
            <div class="stat-box-val">${diagramCount}</div>
          </div>
          <span class="stat-box-icon is-blue">${ICONS.diagram}</span>
        </div>
        <div class="stat-box">
          <div>
            <div class="stat-box-label">Thời gian chuẩn</div>
            <div class="stat-box-val">${ex.durationMinutes}p</div>
          </div>
          <span class="stat-box-icon is-amber">${ICONS.clock}</span>
        </div>
        <div class="stat-box">
          <div>
            <div class="stat-box-label">Điểm cao nhất</div>
            <div class="stat-box-val">${best ? `${best.score}/10` : "—"}</div>
          </div>
          <span class="stat-box-icon is-green">${ICONS.trophy}</span>
        </div>
      </div>

      <div class="dblab-list">
        <div class="dblab-row">
          <div class="dblab-row-main">
            <div class="dblab-row-top">
              <span class="dblab-code">FINAL-REAL</span>
              <span class="dblab-row-title">${esc(ex.title)}</span>
              <span class="pill pill-pro"><span class="pill-dot"></span>Đề thi thật</span>
              ${best ? `<span class="pill pill-easy"><span class="pill-dot"></span>Cao nhất: ${best.score}/10 (${best.correct}/${best.total})</span>` : ""}
            </div>
            <div class="dblab-row-meta">
              <span>${ICONS.fileText} ${ex.questions.length} câu hỏi (Câu 1 → ${ex.questions.length})</span>
              <span>${ICONS.diagram} ${diagramCount} sơ đồ ER/EER tương tác (bấm phóng to)</span>
              <span>${ICONS.clock} ${ex.durationMinutes} phút</span>
            </div>
          </div>
          <div class="dblab-row-actions">
            <button class="tag-blue" id="btn-final-real-practice">${ICONS.book} Luyện ngay</button>
            <button class="tag-green" id="btn-final-real-exam">${ICONS.play} Thi ${ex.durationMinutes}p</button>
          </div>
        </div>
      </div>

      <div class="card" style="margin-top:14px">
        <h3 class="card-title" style="margin:0">Nội dung trọng tâm trong đề này</h3>
        <p class="card-desc">
          Gồm trọn bộ ${ex.questions.length} câu hỏi thực chiến trích từ 30 ảnh đề thi cuối kỳ (ảnh 3 &amp; 4 là cùng Câu 3 nên đã gộp thành 1 câu hoàn chỉnh): ánh xạ ER/EER (liên kết bậc 3 Supply, thực thể yếu Transcript, đa trị phức hợp, ISA Overlapping, Clinic–Doctor M:N, Airline–Flight–Airport), Đại số quan hệ, Bao đóng thuộc tính, Tìm khóa dự bị, Chuẩn hóa 2NF/3NF/BCNF, B-Tree/Index, ACID &amp; Isolation Level.
        </p>
      </div>
    `;

    document.getElementById("btn-final-real-practice").addEventListener("click", () => startBank350Exam(ex.id, true));
    document.getElementById("btn-final-real-exam").addEventListener("click", () => startBank350Exam(ex.id, false));
  }

  function startBank350Exam(examId, instantMode = false) {
    const ex = findStandaloneExam(examId);
    if (!ex) return;
    stopExamTimer();
    state.bank350ExamId = ex.id;
    state.b350Answers = {};
    state.b350Flags = {};
    state.b350Index = 0;
    state.b350InstantMode = !!instantMode;
    state.b350SecondsLeft = ex.durationMinutes * 60;
    state.b350StartTime = Date.now();
    state.b350Result = null;
    state.b350ReviewFilter = "all";
    state.view = "bank350-run";
    updateNavActive();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (!state.b350InstantMode) {
      state.examTimer = setInterval(() => {
        state.b350SecondsLeft--;
        const timerText = document.getElementById("b350-timer-text");
        const timerBox = document.getElementById("b350-timer-val");
        if (timerText) timerText.textContent = formatTime(state.b350SecondsLeft);
        if (timerBox && state.b350SecondsLeft <= 180) timerBox.classList.add("urgent");
        if (state.b350SecondsLeft <= 0) {
          submitBank350Exam(true);
        }
      }, 1000);
    }
  }

  function renderBank350Run() {
    const ex = findStandaloneExam(state.bank350ExamId);
    const isFinalReal = state.bank350ExamId === "final_real_exam";
    const backView = isFinalReal ? "final-real" : "bank350";
    const backLabel = isFinalReal ? "Đề thi thật (Cuối kỳ)" : "Bộ 350 câu";
    if (!ex) return navigate(backView);
    const qs = ex.questions;
    const q = qs[state.b350Index];
    const chosen = state.b350Answers[q.id];
    const answeredCount = Object.keys(state.b350Answers).length;
    const isFlagged = !!state.b350Flags[q.id];
    const revealed = state.b350InstantMode && chosen !== undefined;
    const qPct = Math.round(((state.b350Index + 1) / qs.length) * 100);

    root.innerHTML = `
      <div class="view-header">
        <div>
          <div class="breadcrumb">
            <a href="#" onclick="window.__csdlNav('${backView}');return false;">${backLabel}</a> /
            <span>${esc(ex.rangeLabel)} • ${state.b350InstantMode ? "Chế độ luyện tập" : "Chế độ thi tính giờ"}</span>
          </div>
          <h1>${esc(ex.title)}</h1>
        </div>
        <div class="toolbar-group">
          ${
            !state.b350InstantMode
              ? `<div class="timer-badge ${state.b350SecondsLeft <= 180 ? "urgent" : ""}" id="b350-timer-val">
                  ${ICONS.clock} <span id="b350-timer-text">${formatTime(state.b350SecondsLeft)}</span>
                </div>`
              : `<span class="pill pill-medium">Hiện đáp án ngay</span>`
          }
          <button class="btn btn-primary" id="btn-submit-b350">${ICONS.check} Nộp bài (${answeredCount}/${qs.length})</button>
        </div>
      </div>

      <div class="quiz-layout">
        <div class="question-card">
          <div class="q-progress-track"><div class="q-progress-fill" style="width:${qPct}%"></div></div>
          <div class="question-meta">
            <div class="toolbar-group">
              <span class="q-num">Câu ${pad2(state.b350Index + 1)} / ${pad2(qs.length)}</span>
              <span class="pill">Câu gốc #${q.origNum}</span>
            </div>
            <button class="btn btn-outline btn-sm" id="btn-b350-flag">
              ${isFlagged ? `${ICONS.flagFill} Đã gắn cờ` : `${ICONS.flag} Gắn cờ xem lại`}
            </button>
          </div>

          <p class="q-text">${esc(q.q)}</p>
          ${renderDiagram(q.diagram, q.diagramCaption)}

          <div class="options-list">
            ${q.options
              .map((opt, idx) => {
                let cls = "option-btn";
                if (revealed) {
                  if (idx === q.answer) cls += " correct";
                  else if (idx === chosen && chosen !== q.answer) cls += " wrong";
                } else if (idx === chosen) {
                  cls += " selected";
                }
                return `
                  <button class="${cls}" data-b350-opt="${idx}">
                    <span class="option-letter">${LETTERS[idx]}</span>
                    <span>${esc(opt)}</span>
                  </button>
                `;
              })
              .join("")}
          </div>

          ${
            revealed
              ? `
            <div class="explain-box ${chosen === q.answer ? "is-correct" : "is-wrong"}">
              <div class="explain-title">
                ${chosen === q.answer ? `${ICONS.checkCircle} Chính xác!` : `${ICONS.xCircle} Chưa đúng — Đáp án đúng là ${LETTERS[q.answer]}`}
              </div>
              <div>${esc(q.explain)}</div>
            </div>
          `
              : ""
          }

          <div class="question-footer">
            <button class="btn btn-outline" id="btn-b350-prev" ${state.b350Index === 0 ? "disabled" : ""}>${ICONS.arrowLeft} Câu trước</button>
            <button class="btn btn-primary" id="btn-b350-next" ${state.b350Index === qs.length - 1 ? "disabled" : ""}>Câu tiếp ${ICONS.arrowRight}</button>
          </div>
        </div>

        <aside class="nav-panel">
          <div class="nav-panel-title">
            <span>Phiếu trả lời</span>
            <span class="section-sub" style="font-family:var(--font-mono)">${answeredCount}/${qs.length}</span>
          </div>
          <div class="legend">
            ${
              state.b350InstantMode
                ? `<span><i class="swatch" style="background:var(--success)"></i>Đúng</span>
                   <span><i class="swatch" style="background:var(--danger)"></i>Sai</span>`
                : `<span><i class="swatch" style="background:var(--primary)"></i>Đã chọn</span>`
            }
            <span><i class="swatch" style="background:var(--warn)"></i>Gắn cờ</span>
          </div>
          <div class="q-grid">
            ${qs
              .map((item, i) => {
                const a = state.b350Answers[item.id];
                let cls = "q-dot";
                if (i === state.b350Index) cls += " current";
                if (a !== undefined) {
                  if (state.b350InstantMode) {
                    cls += a === item.answer ? " correct" : " wrong";
                  } else {
                    cls += " answered";
                  }
                }
                if (state.b350Flags[item.id]) cls += " flagged";
                return `<button class="${cls}" data-b350-jump="${i}">${i + 1}</button>`;
              })
              .join("")}
          </div>
          <button class="btn btn-primary" style="width:100%" id="btn-submit-b350-side">${ICONS.check} Nộp bài &amp; Chấm điểm</button>
        </aside>
      </div>
    `;

    root.querySelectorAll("[data-b350-opt]").forEach((btn) =>
      btn.addEventListener("click", () => {
        state.b350Answers[q.id] = Number(btn.dataset.b350Opt);
        renderBank350Run();
      })
    );
    root.querySelectorAll("[data-b350-jump]").forEach((btn) =>
      btn.addEventListener("click", () => {
        state.b350Index = Number(btn.dataset.b350Jump);
        renderBank350Run();
      })
    );
    document.getElementById("btn-b350-prev").addEventListener("click", () => {
      if (state.b350Index > 0) {
        state.b350Index--;
        renderBank350Run();
      }
    });
    document.getElementById("btn-b350-next").addEventListener("click", () => {
      if (state.b350Index < qs.length - 1) {
        state.b350Index++;
        renderBank350Run();
      }
    });
    document.getElementById("btn-b350-flag").addEventListener("click", () => {
      state.b350Flags[q.id] = !state.b350Flags[q.id];
      renderBank350Run();
    });
    const doSubmit = () => {
      const unanswered = qs.length - Object.keys(state.b350Answers).length;
      if (unanswered > 0 && !confirm(`Bạn còn ${unanswered} câu chưa chọn. Vẫn nộp bài ngay?`)) return;
      submitBank350Exam(false);
    };
    document.getElementById("btn-submit-b350").addEventListener("click", doSubmit);
    document.getElementById("btn-submit-b350-side").addEventListener("click", doSubmit);
  }

  function submitBank350Exam(autoTimeout) {
    stopExamTimer();
    const ex = findStandaloneExam(state.bank350ExamId);
    if (!ex) return;
    const elapsedSec = Math.max(1, Math.round((Date.now() - state.b350StartTime) / 1000));
    let correct = 0;
    ex.questions.forEach((q) => {
      if (state.b350Answers[q.id] === q.answer) correct++;
    });
    const score = Number(((correct / ex.questions.length) * 10).toFixed(2));
    state.b350Result = {
      correct,
      total: ex.questions.length,
      score,
      elapsedSec,
      autoTimeout
    };

    if (ex.id === "final_real_exam") {
      const prev = progress.finalRealBest;
      if (!prev || score >= prev.score) {
        progress.finalRealBest = { score, correct, total: ex.questions.length };
        saveProgress();
      }
    } else {
      const prev = progress.bank350Best[ex.id];
      if (!prev || score >= prev.score) {
        progress.bank350Best[ex.id] = { score, correct, total: ex.questions.length };
        saveProgress();
      }
    }

    state.view = "bank350-result";
    state.b350ReviewFilter = "all";
    updateNavActive();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderBank350Result() {
    const ex = findStandaloneExam(state.bank350ExamId);
    const res = state.b350Result;
    const isFinalReal = state.bank350ExamId === "final_real_exam";
    const backView = isFinalReal ? "final-real" : "bank350";
    if (!ex || !res) return navigate(backView);

    const pctTotal = Math.round((res.correct / res.total) * 100);
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const dashOffset = circumference * (1 - pctTotal / 100);
    const ringColor = res.score >= 8 ? "var(--success)" : res.score >= 5 ? "var(--primary)" : "var(--danger)";
    const tierLabel =
      res.score >= 8.5 ? "Xuất sắc" : res.score >= 7 ? "Khá tốt" : res.score >= 5 ? "Đạt yêu cầu" : "Cần ôn tập thêm";
    const tierClass =
      res.score >= 8.5 ? "pill-easy" : res.score >= 7 ? "pill-medium" : res.score >= 5 ? "pill-hard" : "pill-pro";

    const reviewItems = ex.questions
      .map((q, idx) => ({ q, idx, chosen: state.b350Answers[q.id], isCorrect: state.b350Answers[q.id] === q.answer }))
      .filter((item) => {
        if (state.b350ReviewFilter === "wrong") return !item.isCorrect;
        if (state.b350ReviewFilter === "correct") return item.isCorrect;
        return true;
      });

    root.innerHTML = `
      <div class="result-hero">
        <div class="card-meta">BỘ 350 CÂU • ${res.autoTimeout ? "Hết giờ làm bài" : "Hoàn thành bài thi"} • ${esc(ex.title)}</div>
        <div class="score-ring-wrap">
          <svg class="score-ring-svg" viewBox="0 0 144 144">
            <circle class="score-ring-bg" cx="72" cy="72" r="${radius}"></circle>
            <circle class="score-ring-fg" cx="72" cy="72" r="${radius}" style="stroke:${ringColor};stroke-dasharray:${circumference};stroke-dashoffset:${dashOffset}"></circle>
          </svg>
          <div class="score-ring-center">
            <div class="score-big">${res.score}</div>
            <div class="score-sub">thang 10</div>
          </div>
        </div>
        <div style="margin-bottom:8px"><span class="pill ${tierClass}"><span class="pill-dot"></span>${tierLabel}</span></div>
        <h2 style="margin:0 0 6px;letter-spacing:-0.02em">Đúng ${res.correct} / ${res.total} câu (${pctTotal}%)</h2>
        <p class="section-sub" style="margin:0 0 20px">Thời gian hoàn thành: <strong style="font-family:var(--font-mono)">${formatTime(res.elapsedSec)}</strong></p>
        <div class="toolbar-group" style="justify-content:center">
          <button class="btn btn-primary" id="btn-retry-b350">${ICONS.refresh} Làm lại đề này</button>
          <button class="btn btn-outline" onclick="window.__csdlNav('${backView}')">${ICONS.layers} ${isFinalReal ? "Quay lại Đề thi thật" : "Chọn đề khác (Bộ 350 câu)"}</button>
          <button class="btn btn-soft" onclick="window.__csdlNav('home')">Về tổng quan</button>
        </div>
      </div>

      <div class="section-head">
        <div>
          <div class="section-kicker">Đáp án &amp; giải thích</div>
          <h2>Xem lại chi tiết (${ex.questions.length} câu)</h2>
        </div>
        <div class="filter-tabs" style="margin:0">
          <button class="filter-tab ${state.b350ReviewFilter === "all" ? "active" : ""}" data-b350-rev="all">Tất cả (${ex.questions.length})</button>
          <button class="filter-tab ${state.b350ReviewFilter === "wrong" ? "active" : ""}" data-b350-rev="wrong">Câu sai (${res.total - res.correct})</button>
          <button class="filter-tab ${state.b350ReviewFilter === "correct" ? "active" : ""}" data-b350-rev="correct">Câu đúng (${res.correct})</button>
        </div>
      </div>

      <div class="review-list">
        ${reviewItems
          .map(({ q, idx, chosen, isCorrect }) => `
            <div class="question-card">
              <div class="question-meta">
                <div class="toolbar-group">
                  <span class="q-num">Câu ${pad2(idx + 1)}</span>
                  <span class="pill">Câu gốc #${q.origNum}</span>
                </div>
                <span class="pill ${isCorrect ? "pill-easy" : "pill-pro"}">
                  <span class="pill-dot"></span>${chosen === undefined ? "Chưa chọn" : isCorrect ? "Đúng" : "Sai"}
                </span>
              </div>
              <p class="q-text" style="font-size:15.5px">${esc(q.q)}</p>
              ${renderDiagram(q.diagram, q.diagramCaption)}
              <div class="options-list">
                ${q.options
                  .map((opt, oi) => {
                    let cls = "option-btn";
                    if (oi === q.answer) cls += " correct";
                    else if (oi === chosen && chosen !== q.answer) cls += " wrong";
                    return `
                      <button class="${cls}" disabled>
                        <span class="option-letter">${LETTERS[oi]}</span>
                        <span>${esc(opt)}</span>
                      </button>
                    `;
                  })
                  .join("")}
              </div>
              <div class="explain-box ${isCorrect ? "is-correct" : "is-wrong"}">
                <div class="explain-title">Đáp án đúng: ${LETTERS[q.answer]}</div>
                <div>${esc(q.explain)}</div>
              </div>
            </div>
          `)
          .join("")}
      </div>
    `;

    document.getElementById("btn-retry-b350").addEventListener("click", () => startBank350Exam(ex.id, state.b350InstantMode));
    root.querySelectorAll("[data-b350-rev]").forEach((b) =>
      b.addEventListener("click", () => {
        state.b350ReviewFilter = b.dataset.b350Rev;
        renderBank350Result();
      })
    );
  }

  /* ================= KEYBOARD SHORTCUTS ================= */
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const modal = document.getElementById("csdl-diagram-modal");
      if (modal) { modal.remove(); return; }
    }
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (state.view === "chapter-quiz") {
      const k = e.key.toLowerCase();
      const idxMap = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
      if (k in idxMap) {
        const btn = root.querySelector(`[data-opt="${idxMap[k]}"]`);
        if (btn) btn.click();
      } else if (e.key === "ArrowLeft") {
        const btn = document.getElementById("btn-prev");
        if (btn && !btn.disabled) btn.click();
      } else if (e.key === "ArrowRight") {
        const btn = document.getElementById("btn-next");
        if (btn && !btn.disabled) btn.click();
      }
    } else if (state.view === "exam-run") {
      const k = e.key.toLowerCase();
      const idxMap = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
      if (k in idxMap) {
        const btn = root.querySelector(`[data-exam-opt="${idxMap[k]}"]`);
        if (btn) btn.click();
      } else if (e.key === "ArrowLeft") {
        const btn = document.getElementById("btn-exam-prev");
        if (btn && !btn.disabled) btn.click();
      } else if (e.key === "ArrowRight") {
        const btn = document.getElementById("btn-exam-next");
        if (btn && !btn.disabled) btn.click();
      }
    } else if (state.view === "bank350-run") {
      const k = e.key.toLowerCase();
      const idxMap = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
      if (k in idxMap) {
        const btn = root.querySelector(`[data-b350-opt="${idxMap[k]}"]`);
        if (btn) btn.click();
      } else if (e.key === "ArrowLeft") {
        const btn = document.getElementById("btn-b350-prev");
        if (btn && !btn.disabled) btn.click();
      } else if (e.key === "ArrowRight") {
        const btn = document.getElementById("btn-b350-next");
        if (btn && !btn.disabled) btn.click();
      }
    }
  });

  function render() {
    switch (state.view) {
      case "home":
        renderHome();
        break;
      case "chapters":
        renderChaptersList();
        break;
      case "sql":
        renderSqlLab();
        break;
      case "exams":
        renderExamsList();
        break;
      case "bank350":
        renderBank350List();
        break;
      case "final-real":
        renderFinalRealView();
        break;
      case "bank350-run":
        renderBank350Run();
        break;
      case "bank350-result":
        renderBank350Result();
        break;
      case "theory":
        renderTheory();
        break;
      case "chapter-quiz":
        renderChapterQuiz();
        break;
      case "exam-run":
        renderExamRun();
        break;
      case "exam-result":
        renderExamResult();
        break;
      default:
        renderHome();
    }
  }

  /* ================= GENTLE WINTER SNOWFALL & FROST TOGGLE ================= */
  function initWinterSnow() {
    const WINTER_KEY = "csdl_nhom5_winter";
    const canvas = document.getElementById("snow-canvas");
    const toggleBtn = document.getElementById("snow-toggle");
    const labelEl = document.getElementById("snow-label");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let enabled = localStorage.getItem(WINTER_KEY) !== "off";
    let rafId = null;
    let lastTs = 0;
    let width = 0;
    let height = 0;
    const FLAKE_COUNT = 52;
    let flakes = [];
    let shards = [];
    let cracks = [];

    function resize() {
      // DPR = 1 keeps fullscreen canvas 4x lighter -> buttery 60fps with zero lag
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    }

    function createFlake(randomY) {
      return {
        x: Math.random() * (width || window.innerWidth),
        y: randomY ? Math.random() * (height || window.innerHeight) : -8,
        r: 1.1 + Math.random() * 2.2,
        speed: 1.35 + Math.random() * 1.85,
        drift: (Math.random() - 0.5) * 0.55,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.35 + Math.random() * 0.52
      };
    }

    function seedFlakes() {
      flakes = [];
      for (let i = 0; i < FLAKE_COUNT; i++) {
        flakes.push(createFlake(true));
      }
    }

    function spawnIceShatter(rect, cx, cy) {
      if (!enabled) return;
      const originX = cx || rect.left + rect.width / 2;
      const originY = cy || rect.top + rect.height / 2;

      const rays = [];
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI * 2 * i) / 6 + (Math.random() - 0.5) * 0.45;
        const len = 24 + Math.random() * 38;
        rays.push({
          x1: originX,
          y1: originY,
          xm: originX + Math.cos(ang + 0.12) * (len * 0.5),
          ym: originY + Math.sin(ang + 0.12) * (len * 0.5),
          x2: originX + Math.cos(ang) * len,
          y2: originY + Math.sin(ang) * len
        });
      }
      cracks.push({ rays, alpha: 0.9 });

      for (let i = 0; i < 18; i++) {
        const sx = rect.left + Math.random() * rect.width;
        const sy = rect.top + Math.random() * rect.height;
        const dx = sx - originX;
        const dy = sy - originY;
        const dist = Math.hypot(dx, dy) || 1;
        const burst = 2.6 + Math.random() * 4.2;
        const size = 4 + Math.random() * 6;
        const pts = [];
        for (let v = 0; v < 3; v++) {
          const a = (Math.PI * 2 * v) / 3 + (Math.random() - 0.5) * 0.5;
          const rad = size * (0.6 + Math.random() * 0.5);
          pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        shards.push({
          x: sx,
          y: sy,
          vx: (dx / dist) * burst + (Math.random() - 0.5) * 2.2,
          vy: (dy / dist) * burst - (2.0 + Math.random() * 2.4),
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.22,
          pts,
          alpha: 0.95,
          decay: 0.025 + Math.random() * 0.015
        });
      }
      if (!rafId) {
        lastTs = performance.now();
        rafId = requestAnimationFrame(draw);
      }
    }

    function draw(ts) {
      if (!enabled || document.hidden) {
        rafId = null;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.008, (ts - (lastTs || ts)) / 1000));
      const frameScale = dt * 60;
      lastTs = ts;

      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const baseColor = isLight ? "56, 189, 248" : "224, 242, 254";

      // 1. Faster, smooth snowflakes
      ctx.fillStyle = `rgba(${baseColor}, 0.72)`;
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += 0.02 * frameScale;
        f.y += f.speed * frameScale;
        f.x += (Math.sin(f.phase) * 0.55 + f.drift) * frameScale;

        if (f.y > height + 8) {
          flakes[i] = createFlake(false);
          continue;
        }
        if (f.x < -10) f.x = width + 10;
        if (f.x > width + 10) f.x = -10;

        ctx.globalAlpha = f.opacity;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 2. Radial ice crack flashes
      for (let i = cracks.length - 1; i >= 0; i--) {
        const c = cracks[i];
        ctx.save();
        ctx.strokeStyle = `rgba(224, 242, 254, ${c.alpha})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        for (const r of c.rays) {
          ctx.moveTo(r.x1, r.y1);
          ctx.lineTo(r.xm, r.ym);
          ctx.lineTo(r.x2, r.y2);
        }
        ctx.stroke();
        ctx.restore();
        c.alpha -= 0.08 * frameScale;
        if (c.alpha <= 0) cracks.splice(i, 1);
      }

      // 5. Flying crystalline ice shards
      for (let i = shards.length - 1; i >= 0; i--) {
        const s = shards[i];
        s.x += s.vx * frameScale;
        s.y += s.vy * frameScale;
        s.vy += 0.3 * frameScale;
        s.vx *= 0.985;
        s.rot += s.vrot * frameScale;
        s.alpha -= s.decay * frameScale;

        if (s.alpha <= 0) {
          shards.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rot);
        ctx.beginPath();
        ctx.moveTo(s.pts[0][0], s.pts[0][1]);
        for (let p = 1; p < s.pts.length; p++) {
          ctx.lineTo(s.pts[p][0], s.pts[p][1]);
        }
        ctx.closePath();
        ctx.fillStyle = `rgba(186, 230, 253, ${s.alpha * 0.65})`;
        ctx.strokeStyle = `rgba(248, 250, 252, ${s.alpha * 0.95})`;
        ctx.lineWidth = 1;
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      rafId = requestAnimationFrame(draw);
    }

    // Intercept clicks on frozen rows/KPI cards to shatter ice right before navigating!
    document.addEventListener(
      "click",
      (e) => {
        if (!enabled) return;
        if (e.__iceBypass) return;
        const target = e.target.closest(".dash-row, .kpi-cell, .dblab-row");
        if (!target) return;

        // Trigger shatter immediately
        const rect = target.getBoundingClientRect();
        target.classList.remove("ice-shattering");
        void target.offsetWidth;
        target.classList.add("ice-shattering");
        spawnIceShatter(rect, e.clientX, e.clientY);

        // If user clicked a navigating item (.dash-row, .kpi-cell, or button inside .dblab-row),
        // briefly pause 230ms so the ice-shatter burst is clearly visible before switching view!
        const actionEl = e.target.closest("button, [role='button']");
        if (actionEl && target.contains(actionEl)) {
          e.preventDefault();
          e.stopPropagation();
          setTimeout(() => {
            const synthetic = new MouseEvent("click", { bubbles: true, cancelable: true });
            synthetic.__iceBypass = true;
            actionEl.dispatchEvent(synthetic);
          }, 230);
        }
      },
      true
    );

    function applyWinterState() {
      document.documentElement.setAttribute("data-winter", enabled ? "on" : "off");
      if (labelEl) labelEl.textContent = enabled ? "Giáng Sinh: Bật" : "Giáng Sinh: Tắt";
      if (enabled) {
        if (!rafId) rafId = requestAnimationFrame(draw);
      } else {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        ctx.clearRect(0, 0, width, height);
      }
    }

    resize();
    seedFlakes();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && enabled && !rafId) {
        rafId = requestAnimationFrame(draw);
      }
    });

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        enabled = !enabled;
        localStorage.setItem(WINTER_KEY, enabled ? "on" : "off");
        applyWinterState();
      });
    }

    applyWinterState();
  }

  window.__csdlNav = navigate;
  initTheme();
  render();
  initWinterSnow();
})();
