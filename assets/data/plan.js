/**
 * plan.js — the 30-day CTFL study schedule.
 * Each day: { day, title, focus, tasks: [{label, href}] }
 */
window.CTFL_PLAN = [
  { day: 1, title: "Orientation & Exam Overview", focus: "Setup",
    tasks: [
      "Read the Resources page: exam format, 40 Qs / 65 min / 65% pass mark.",
      "Skim Chapter 1 page to preview Fundamentals of Testing.",
      "Add 2-3 daily study-time slots to your calendar for the next 30 days.",
    ]},
  { day: 2, title: "Fundamentals of Testing I", focus: "Chapter 1",
    tasks: [
      "Study Chapter 1 sections 1.1-1.3 (what is testing, why needed, testing principles).",
      "Review the 7 testing principles flashcards.",
    ]},
  { day: 3, title: "Fundamentals of Testing II", focus: "Chapter 1",
    tasks: [
      "Study Chapter 1 sections 1.4-1.6 (test process, psychology, ethics).",
      "Take the Chapter 1 quiz. Aim for 80%+; review wrong answers.",
    ]},
  { day: 4, title: "Testing Throughout the SDLC I", focus: "Chapter 2",
    tasks: [
      "Study Chapter 2 sections 2.1-2.2 (SDLC models, test levels).",
    ]},
  { day: 5, title: "Testing Throughout the SDLC II", focus: "Chapter 2",
    tasks: [
      "Study Chapter 2 sections 2.3-2.4 (test types, maintenance testing).",
      "Take the Chapter 2 quiz.",
    ]},
  { day: 6, title: "Static Testing I", focus: "Chapter 3",
    tasks: [
      "Study Chapter 3 sections 3.1-3.2 (static testing basics, feedback/review process).",
    ]},
  { day: 7, title: "Static Testing II", focus: "Chapter 3",
    tasks: [
      "Study Chapter 3 section 3.3 (review types) in depth.",
      "Take the Chapter 3 quiz.",
    ]},
  { day: 8, title: "Checkpoint: Review Ch 1-3", focus: "Review",
    tasks: [
      "Flashcard sweep: filter to chapters 1-3 and clear all 'unknown' cards.",
      "Re-read glossary terms tagged ch1/ch2/ch3.",
    ]},
  { day: 9, title: "Mock Exam 1 (Diagnostic)", focus: "Mock Exam",
    tasks: [
      "Take Mock Exam 1 under full timed conditions (65 min, no notes).",
      "Review every wrong answer's explanation before moving on.",
    ]},
  { day: 10, title: "Test Analysis & Design I", focus: "Chapter 4",
    tasks: [
      "Study Chapter 4 sections 4.1-4.2 (test development process, test basis, test conditions).",
    ]},
  { day: 11, title: "Test Analysis & Design II", focus: "Chapter 4",
    tasks: [
      "Study Chapter 4 section 4.3 black-box techniques: equivalence partitioning & boundary value analysis.",
      "Practice 2-3 EP/BVA examples on paper or in the Resources cheat-sheet.",
    ]},
  { day: 12, title: "Test Analysis & Design III", focus: "Chapter 4",
    tasks: [
      "Study Chapter 4 section 4.3 continued: decision tables & state transition testing.",
    ]},
  { day: 13, title: "Test Analysis & Design IV", focus: "Chapter 4",
    tasks: [
      "Study Chapter 4 sections 4.4-4.5 (white-box techniques, experience-based techniques).",
      "Take the Chapter 4 quiz (the longest one — this chapter carries the most exam weight).",
    ]},
  { day: 14, title: "Checkpoint: Review Ch 4", focus: "Review",
    tasks: [
      "Redo any Chapter 4 quiz questions you missed.",
      "Flashcard sweep: filter to chapter 4 (test techniques) until all known.",
    ]},
  { day: 15, title: "Mock Exam 2", focus: "Mock Exam",
    tasks: [
      "Take Mock Exam 2 under full timed conditions.",
      "Log your weak topics for the review days ahead.",
    ]},
  { day: 16, title: "Managing the Test Activities I", focus: "Chapter 5",
    tasks: [
      "Study Chapter 5 sections 5.1-5.2 (test planning, estimation, strategy/approach).",
    ]},
  { day: 17, title: "Managing the Test Activities II", focus: "Chapter 5",
    tasks: [
      "Study Chapter 5 sections 5.3-5.4 (risk-based testing, test monitoring & control).",
    ]},
  { day: 18, title: "Managing the Test Activities III", focus: "Chapter 5",
    tasks: [
      "Study Chapter 5 sections 5.5-5.6 (configuration management, defect management).",
    ]},
  { day: 19, title: "Managing the Test Activities IV", focus: "Chapter 5",
    tasks: [
      "Take the Chapter 5 quiz.",
      "Review the risk-based testing cheat-sheet in Resources.",
    ]},
  { day: 20, title: "Test Tools", focus: "Chapter 6",
    tasks: [
      "Study Chapter 6 (tool categories, benefits/risks of automation, tool selection).",
      "Take the Chapter 6 quiz.",
    ]},
  { day: 21, title: "Full Glossary & Flashcard Sweep", focus: "Review",
    tasks: [
      "Go through the full glossary end-to-end once.",
      "Clear the entire flashcard deck to 'known' (repeat unknowns until clear).",
    ]},
  { day: 22, title: "Weak-Area Review I", focus: "Review",
    tasks: [
      "Re-take the chapter quiz for your lowest-scoring chapter so far.",
      "Re-read that chapter's key-term call-outs.",
    ]},
  { day: 23, title: "Weak-Area Review II", focus: "Review",
    tasks: [
      "Re-take the chapter quiz for your second-lowest-scoring chapter.",
      "Flashcard sweep on that chapter's terms.",
    ]},
  { day: 24, title: "Weak-Area Review III", focus: "Review",
    tasks: [
      "Review all Mock Exam 1 & 2 wrong answers again — confirm you now understand each.",
    ]},
  { day: 25, title: "Technique Deep-Dive", focus: "Chapter 4 focus",
    tasks: [
      "Re-work the EP, BVA, decision table, and state transition cheat-sheets from memory.",
      "Re-take the Chapter 4 quiz if you scored under 85% the first time.",
    ]},
  { day: 26, title: "Mock Exam 3", focus: "Mock Exam",
    tasks: [
      "Take Mock Exam 3 under full timed conditions.",
    ]},
  { day: 27, title: "Mock Exam 3 Review", focus: "Review",
    tasks: [
      "Go through every Mock Exam 3 answer explanation, right or wrong.",
      "Update your weak-topics list.",
    ]},
  { day: 28, title: "Final Flashcard & Glossary Pass", focus: "Review",
    tasks: [
      "One more full pass through flashcards (all chapters).",
      "Skim the entire glossary once more.",
    ]},
  { day: 29, title: "Final Full-Syllabus Review", focus: "Review",
    tasks: [
      "Re-read every chapter's key-term call-outs (not the full text) for a fast refresher.",
      "Review the Resources cheat-sheets one last time.",
    ]},
  { day: 30, title: "Final Mock Exam Retake & Rest", focus: "Exam Ready",
    tasks: [
      "Re-take any mock exam you scored lowest on to confirm improvement.",
      "Get a good night's sleep — you're ready!",
    ]},
];
