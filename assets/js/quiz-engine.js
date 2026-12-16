/**
 * quiz-engine.js — shared renderer/scorer for chapter quizzes and mock exams.
 *
 * Quiz definition shape:
 * {
 *   id: "ch1-quiz",
 *   title: "Chapter 1 Quiz",
 *   passPercent: 65,              // optional, defaults to 65
 *   timeLimitMinutes: 65,         // optional; if set, renders as a timed exam
 *   questions: [
 *     {
 *       id: "q1",
 *       text: "...",
 *       choices: ["a", "b", "c", "d"],
 *       correctIndices: [0],      // 1 item = single choice, >1 = multi-select
 *       explanation: "..."
 *     }, ...
 *   ]
 * }
 *
 * options: { kind: "quiz" | "exam", storageId: "ch1" }
 */
(function (global) {
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => {
        if (k === "class") node.className = attrs[k];
        else if (k === "html") node.innerHTML = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach((c) => {
      if (c) node.appendChild(c);
    });
    return node;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function renderQuiz(container, quizDef, options) {
    options = options || {};
    const kind = options.kind || "quiz";
    const storageId = options.storageId || quizDef.id;
    const passPercent = quizDef.passPercent || 65;
    container.innerHTML = "";

    const formWrap = el("div", { class: "quiz" });
    const header = el("div", { class: "quiz-header" }, [
      el("h2", {}, [document.createTextNode(quizDef.title)]),
      el("p", { class: "quiz-meta" }, [
        document.createTextNode(
          `${quizDef.questions.length} questions` +
            (quizDef.timeLimitMinutes ? ` · ${quizDef.timeLimitMinutes} min` : "") +
            ` · pass mark ${passPercent}%`
        ),
      ]),
    ]);
    formWrap.appendChild(header);

    let timerEl = null;
    let timeRemaining = quizDef.timeLimitMinutes ? quizDef.timeLimitMinutes * 60 : null;
    let timerHandle = null;
    const startTime = Date.now();

    if (timeRemaining !== null) {
      timerEl = el("div", { class: "quiz-timer" });
      formWrap.appendChild(timerEl);
      updateTimerDisplay();
      timerHandle = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        if (timeRemaining <= 0) {
          clearInterval(timerHandle);
          submitQuiz(true);
        }
      }, 1000);
    }

    function updateTimerDisplay() {
      const m = Math.floor(timeRemaining / 60);
      const s = timeRemaining % 60;
      timerEl.textContent = `Time remaining: ${m}:${String(s).padStart(2, "0")}`;
      if (timeRemaining <= 60) timerEl.classList.add("quiz-timer-low");
    }

    const questionsEl = el("div", { class: "quiz-questions" });
    quizDef.questions.forEach((q, qi) => {
      const multi = q.correctIndices.length > 1;
      const qEl = el("fieldset", { class: "quiz-question", "data-qid": q.id }, [
        el("legend", {}, [document.createTextNode(`${qi + 1}. ${q.text}`)]),
      ]);
      const choicesWrap = el("div", { class: "quiz-choices" });
      q.choices.forEach((choiceText, ci) => {
        const inputId = `${quizDef.id}-${q.id}-c${ci}`;
        const input = el("input", {
          type: multi ? "checkbox" : "radio",
          name: multi ? inputId : `${quizDef.id}-${q.id}`,
          id: inputId,
          value: String(ci),
        });
        const label = el("label", { for: inputId, class: "quiz-choice" }, [
          input,
          document.createTextNode(" " + choiceText),
        ]);
        choicesWrap.appendChild(label);
      });
      qEl.appendChild(choicesWrap);
      const feedback = el("div", { class: "quiz-feedback", style: "display:none" });
      qEl.appendChild(feedback);
      questionsEl.appendChild(qEl);
    });
    formWrap.appendChild(questionsEl);

    const submitBtn = el("button", { type: "button", class: "btn btn-primary quiz-submit" }, [
      document.createTextNode(kind === "exam" ? "Submit Exam" : "Submit Quiz"),
    ]);
    formWrap.appendChild(submitBtn);

    const resultsEl = el("div", { class: "quiz-results", style: "display:none" });
    formWrap.appendChild(resultsEl);

    submitBtn.addEventListener("click", () => submitQuiz(false));
    container.appendChild(formWrap);

    function submitQuiz(timedOut) {
      if (timerHandle) clearInterval(timerHandle);
      submitBtn.disabled = true;
      submitBtn.textContent = "Submitted";

      let correctCount = 0;
      const answers = {};
      quizDef.questions.forEach((q) => {
        const qEl = questionsEl.querySelector(`[data-qid="${CSS.escape(q.id)}"]`);
        const inputs = qEl.querySelectorAll("input");
        const selected = [];
        inputs.forEach((input) => {
          if (input.checked) selected.push(Number(input.value));
        });
        answers[q.id] = selected;
        const correctSet = new Set(q.correctIndices);
        const selSet = new Set(selected);
        const isCorrect =
          correctSet.size === selSet.size &&
          [...correctSet].every((v) => selSet.has(v));
        if (isCorrect) correctCount++;

        const feedback = qEl.querySelector(".quiz-feedback");
        feedback.style.display = "block";
        feedback.classList.add(isCorrect ? "feedback-correct" : "feedback-incorrect");
        const correctText = q.correctIndices.map((i) => q.choices[i]).join(", ");
        feedback.innerHTML =
          (isCorrect ? "✅ Correct. " : `❌ Incorrect. Correct answer: ${correctText}. `) +
          (q.explanation ? q.explanation : "");
        inputs.forEach((input) => (input.disabled = true));
      });

      const total = quizDef.questions.length;
      const percent = Math.round((correctCount / total) * 100);
      const passed = percent >= passPercent;
      const timeTakenSec = Math.round((Date.now() - startTime) / 1000);

      const result = {
        score: correctCount,
        total,
        percent,
        passed,
        timestamp: Date.now(),
        answers,
        timedOut: !!timedOut,
        timeTakenSec,
      };

      if (kind === "exam" && global.CtflStorage) {
        global.CtflStorage.recordMockExam(storageId, result);
      } else if (global.CtflStorage) {
        global.CtflStorage.recordQuiz(storageId, result);
      }

      resultsEl.style.display = "block";
      resultsEl.innerHTML = `
        <h3>${passed ? "🎉 Passed" : "Not yet — keep practicing"}</h3>
        <p>Score: <strong>${correctCount} / ${total}</strong> (${percent}%) ·
           Pass mark: ${passPercent}%${timedOut ? " · ⏱️ time expired" : ""}</p>
      `;
      resultsEl.scrollIntoView({ behavior: "smooth", block: "start" });
      if (typeof options.onComplete === "function") options.onComplete(result);
    }
  }

  global.CtflQuizEngine = { renderQuiz, shuffle };
})(window);
