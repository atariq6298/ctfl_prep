# CTFL Prep

A self-contained, mobile-friendly study app for the **ISTQB&reg; Certified Tester Foundation
Level (CTFL) v4.0.1** exam, built as a static site (plain HTML/CSS/JS, no build step) so it can
be hosted directly on GitHub Pages.

The app is designed to get you from zero to exam-ready in **30 days**, without ever needing to
leave the app to look something up.

## Features

- **Dashboard** (`index.html`) — tracks your overall progress across the study plan, chapter
  quizzes, and mock exams.
- **30-Day Study Plan** (`study-plan.html`) — a day-by-day checklist weighted toward the
  highest-value exam topics, with progress saved in your browser.
- **6 chapter pages** (`chapters/chapter1.html` … `chapter6.html`) — original study notes,
  worked examples (equivalence partitioning, boundary value analysis, decision tables, state
  transition testing, coverage math, etc.), and a quiz at the end of each chapter.
- **Glossary** (`glossary.html`) — a searchable, filterable glossary of key testing terms.
- **Flashcards** (`flashcards.html`) — a flip-card deck with "know it / still learning" tracking
  and chapter filtering, for quick recall drills.
- **3 full mock exams** (`mock-exams/exam1.html` … `exam3.html`) — 40 questions each, 65-minute
  timer, 65% pass mark, mirroring the real exam format, with instant scoring and answer review.
- **Resources & cheat-sheets** (`resources.html`) — exam format facts, exam-day tips, and
  quick-reference cheat-sheets for every test technique and key concept.

All progress (plan checkboxes, quiz/exam scores, flashcard status) is stored locally in your
browser via `localStorage` — there is no backend, account, or server component.

## Copyright note

This app does **not** reproduce the official ISTQB&reg; syllabus text or official sample exam
papers, which are copyrighted. All study notes, glossary definitions, flashcards, and
quiz/mock-exam questions are **original content**, written to cover the same publicly-known
topics, structure, and exam format (40 questions / 65 minutes / 65% pass mark) as the CTFL
v4.0.1 syllabus. This project is not affiliated with or endorsed by ISTQB&reg;.

## Running locally

No build step is required — just serve the folder statically, e.g.:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deploying to GitHub Pages

Because this is a plain static site, you don't need a custom build workflow. Enable Pages
directly from the branch:

1. In the repository, go to **Settings &rarr; Pages**.
2. Under **Build and deployment &rarr; Source**, choose **Deploy from a branch**.
3. Select the `main` branch and the `/ (root)` folder, then save.
4. GitHub will publish the site at `https://<your-username>.github.io/<repo-name>/` within a
   few minutes of each push to `main`.