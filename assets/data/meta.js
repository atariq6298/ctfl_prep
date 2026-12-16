/**
 * meta.js — static metadata about chapters/exams used by the dashboard & nav
 * to compute aggregate progress. Keep in sync with chapters/*.html quiz ids
 * and mock-exams/*.html exam ids.
 */
window.CTFL_META = {
  chapters: [
    { id: "ch1", title: "1. Fundamentals of Testing", href: "chapters/chapter1.html", quizId: "ch1" },
    { id: "ch2", title: "2. Testing Throughout the SDLC", href: "chapters/chapter2.html", quizId: "ch2" },
    { id: "ch3", title: "3. Static Testing", href: "chapters/chapter3.html", quizId: "ch3" },
    { id: "ch4", title: "4. Test Analysis and Design", href: "chapters/chapter4.html", quizId: "ch4" },
    { id: "ch5", title: "5. Managing the Test Activities", href: "chapters/chapter5.html", quizId: "ch5" },
    { id: "ch6", title: "6. Test Tools", href: "chapters/chapter6.html", quizId: "ch6" },
  ],
  mockExams: [
    { id: "exam1", title: "Mock Exam 1", href: "mock-exams/exam1.html" },
    { id: "exam2", title: "Mock Exam 2", href: "mock-exams/exam2.html" },
    { id: "exam3", title: "Mock Exam 3", href: "mock-exams/exam3.html" },
  ],
  totalPlanDays: 30,
};
