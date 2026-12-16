/**
 * app.js — dashboard & study-plan rendering logic. Loaded on index.html and
 * study-plan.html (after storage.js, meta.js, plan.js, nav.js).
 */
(function () {
  function pct(n, d) {
    if (!d) return 0;
    return Math.round((n / d) * 100);
  }

  function renderDashboard() {
    const el = document.getElementById("dashboard-root");
    if (!el) return;
    const state = CtflStorage.getState();
    const meta = window.CTFL_META;
    const plan = window.CTFL_PLAN;

    const daysDone = Object.values(state.planDays).filter(Boolean).length;
    const planPct = pct(daysDone, meta.totalPlanDays);

    const chaptersDone = meta.chapters.filter(
      (c) => state.quizzes[c.quizId] && state.quizzes[c.quizId].passed
    ).length;
    const chaptersPct = pct(chaptersDone, meta.chapters.length);

    const examsTaken = meta.mockExams.filter((e) => state.mockExams[e.id]).length;
    const bestExamPercent = meta.mockExams.reduce((best, e) => {
      const r = state.mockExams[e.id];
      return r ? Math.max(best, r.percent) : best;
    }, 0);

    let html = "";
    html += `<div class="card">
      <h2>Overall study-plan progress</h2>
      <div class="progress-bar"><div class="progress-bar-fill" style="width:${planPct}%"></div></div>
      <p>${daysDone} / ${meta.totalPlanDays} days complete (${planPct}%)</p>
      <a class="btn" href="study-plan.html">Go to today's plan</a>
    </div>`;

    html += `<div class="card">
      <h2>Chapter quizzes passed</h2>
      <div class="progress-bar"><div class="progress-bar-fill" style="width:${chaptersPct}%"></div></div>
      <p>${chaptersDone} / ${meta.chapters.length} chapters passed (65%+)</p>
      <div class="grid grid-3">`;
    meta.chapters.forEach((c) => {
      const r = state.quizzes[c.quizId];
      const badge = r
        ? r.passed
          ? `<span class="badge badge-done">${r.percent}%</span>`
          : `<span class="badge badge-pending">${r.percent}% — retry</span>`
        : `<span class="badge">not started</span>`;
      html += `<div><a href="${c.href}">${c.title}</a><br>${badge}</div>`;
    });
    html += `</div></div>`;

    html += `<div class="card">
      <h2>Mock exams</h2>
      <p>${examsTaken} / ${meta.mockExams.length} attempted` +
      (bestExamPercent ? ` · best score: ${bestExamPercent}%` : ``) +
      `</p>
      <div class="grid grid-3">`;
    meta.mockExams.forEach((e) => {
      const r = state.mockExams[e.id];
      const badge = r
        ? r.passed
          ? `<span class="badge badge-done">${r.percent}% — passed</span>`
          : `<span class="badge badge-pending">${r.percent}% — not yet</span>`
        : `<span class="badge">not attempted</span>`;
      html += `<div><a href="${e.href}">${e.title}</a><br>${badge}</div>`;
    });
    html += `</div></div>`;

    html += `<div class="card">
      <h2>Quick links</h2>
      <p>
        <a class="btn btn-secondary" href="glossary.html">Glossary</a>
        &nbsp; <a class="btn btn-secondary" href="flashcards.html">Flashcards</a>
        &nbsp; <a class="btn btn-secondary" href="resources.html">Resources &amp; cheat-sheets</a>
      </p>
    </div>`;

    el.innerHTML = html;
  }

  function renderStudyPlan() {
    const el = document.getElementById("plan-root");
    if (!el) return;
    const plan = window.CTFL_PLAN;
    let html = "";
    plan.forEach((d) => {
      const done = CtflStorage.isPlanDayDone(d.day);
      html += `<div class="plan-day ${done ? "done" : ""}" data-day="${d.day}">
        <input type="checkbox" id="day-${d.day}" ${done ? "checked" : ""} aria-label="Mark day ${d.day} complete">
        <div>
          <div class="plan-day-title"><strong>Day ${d.day}: ${d.title}</strong> <span class="badge">${d.focus}</span></div>
          <ul>${d.tasks.map((t) => `<li>${t}</li>`).join("")}</ul>
        </div>
      </div>`;
    });
    el.innerHTML = html;

    el.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener("change", () => {
        const dayEl = cb.closest(".plan-day");
        const day = dayEl.getAttribute("data-day");
        CtflStorage.togglePlanDay(day);
        dayEl.classList.toggle("done", cb.checked);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderDashboard();
    renderStudyPlan();
  });
})();
