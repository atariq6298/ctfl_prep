/**
 * nav.js — renders the shared responsive header/nav on every page.
 * Expects <body data-base="./" data-active="dashboard"> (base = relative path to site root).
 */
(function () {
  const body = document.body;
  const base = body.getAttribute("data-base") || "./";
  const active = body.getAttribute("data-active") || "";

  const links = [
    { id: "dashboard", href: `${base}index.html`, label: "Dashboard" },
    { id: "plan", href: `${base}study-plan.html`, label: "30-Day Plan" },
    { id: "ch1", href: `${base}chapters/chapter1.html`, label: "1. Fundamentals" },
    { id: "ch2", href: `${base}chapters/chapter2.html`, label: "2. SDLC" },
    { id: "ch3", href: `${base}chapters/chapter3.html`, label: "3. Static Testing" },
    { id: "ch4", href: `${base}chapters/chapter4.html`, label: "4. Test Design" },
    { id: "ch5", href: `${base}chapters/chapter5.html`, label: "5. Managing Tests" },
    { id: "ch6", href: `${base}chapters/chapter6.html`, label: "6. Test Tools" },
    { id: "glossary", href: `${base}glossary.html`, label: "Glossary" },
    { id: "flashcards", href: `${base}flashcards.html`, label: "Flashcards" },
    { id: "exam1", href: `${base}mock-exams/exam1.html`, label: "Mock Exam 1" },
    { id: "exam2", href: `${base}mock-exams/exam2.html`, label: "Mock Exam 2" },
    { id: "exam3", href: `${base}mock-exams/exam3.html`, label: "Mock Exam 3" },
    { id: "resources", href: `${base}resources.html`, label: "Resources" },
  ];

  const header = document.createElement("header");
  header.className = "site-header";

  const inner = document.createElement("div");
  inner.className = "site-header-inner";

  const brand = document.createElement("a");
  brand.className = "brand";
  brand.href = `${base}index.html`;
  brand.textContent = "🧪 CTFL Prep";

  const toggle = document.createElement("button");
  toggle.className = "nav-toggle";
  toggle.setAttribute("aria-label", "Toggle navigation menu");
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = "☰ Menu";

  inner.appendChild(brand);
  inner.appendChild(toggle);
  header.appendChild(inner);

  const nav = document.createElement("nav");
  nav.className = "site-nav";
  nav.id = "site-nav";

  links.forEach((l) => {
    const a = document.createElement("a");
    a.href = l.href;
    a.textContent = l.label;
    if (l.id === active) a.classList.add("active");
    nav.appendChild(a);
  });
  header.appendChild(nav);

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.body.insertBefore(header, document.body.firstChild);

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `CTFL Prep &mdash; original study notes &amp; practice questions covering the ISTQB&reg; CTFL v4.0.1 syllabus topics. Not affiliated with or endorsed by ISTQB&reg;.`;
  document.body.appendChild(footer);
})();
