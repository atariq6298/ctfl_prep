/**
 * storage.js — localStorage wrapper for all CTFL Prep app progress.
 * Everything is client-side only; no backend/server is used.
 */
(function (global) {
  const KEY = "ctflPrepStateV1";

  function defaultState() {
    return {
      planDays: {},      // { "1": true, "2": true, ... }
      quizzes: {},       // { ch1: { score, total, percent, timestamp, answers } }
      flashcards: {},    // { "fc-1": "known" | "unknown" }
      mockExams: {},      // { exam1: { score, total, percent, passed, timestamp, answers, timeTakenSec } }
    };
  }

  function load() {
    try {
      const raw = global.localStorage.getItem(KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (e) {
      console.warn("ctflPrep storage: failed to parse state, resetting.", e);
      return defaultState();
    }
  }

  function save(state) {
    global.localStorage.setItem(KEY, JSON.stringify(state));
  }

  const Storage = {
    getState() {
      return load();
    },

    resetAll() {
      save(defaultState());
    },

    togglePlanDay(day) {
      const state = load();
      const k = String(day);
      state.planDays[k] = !state.planDays[k];
      save(state);
      return state;
    },

    isPlanDayDone(day) {
      const state = load();
      return !!state.planDays[String(day)];
    },

    recordQuiz(quizId, result) {
      const state = load();
      state.quizzes[quizId] = result;
      save(state);
      return state;
    },

    getQuiz(quizId) {
      const state = load();
      return state.quizzes[quizId] || null;
    },

    setFlashcardStatus(cardId, status) {
      const state = load();
      state.flashcards[cardId] = status;
      save(state);
      return state;
    },

    getFlashcardStatus(cardId) {
      const state = load();
      return state.flashcards[cardId] || null;
    },

    recordMockExam(examId, result) {
      const state = load();
      state.mockExams[examId] = result;
      save(state);
      return state;
    },

    getMockExam(examId) {
      const state = load();
      return state.mockExams[examId] || null;
    },
  };

  global.CtflStorage = Storage;
})(window);
