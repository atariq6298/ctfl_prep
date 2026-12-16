/** Chapter 6 quiz bank. */
window.CTFL_CH6_QUIZ = {
  id: "ch6",
  title: "Chapter 6 Quiz: Test Tools",
  passPercent: 65,
  questions: [
    {
      id: "q1",
      text: "A tool that tracks test cases, links them to requirements, and generates progress reports is best classified as a:",
      choices: [
        "Static analysis tool",
        "Test management tool",
        "Performance monitoring tool",
        "Test data preparation tool"
      ],
      correctIndices: [1],
      explanation: "Test management tools support planning, tracking, and reporting of testing activities, including traceability between requirements and test cases."
    },
    {
      id: "q2",
      text: "Which type of tool examines source code for issues such as unreachable code or violations of coding standards WITHOUT executing the program?",
      choices: [
        "Test execution tool",
        "Static analysis tool",
        "Performance test tool",
        "Configuration management tool"
      ],
      correctIndices: [1],
      explanation: "Static analysis tools inspect code (or related artifacts) without running it, flagging rule violations, complexity issues, and potential defects early."
    },
    {
      id: "q3",
      text: "A tool that automatically creates large, realistic sets of input records for a test database is an example of a:",
      choices: [
        "Test data preparation tool",
        "Debugging tool",
        "Build/CI tool",
        "Coverage measurement tool"
      ],
      correctIndices: [0],
      explanation: "Test data preparation tools generate or extract/mask data so testers have suitable, realistic datasets to exercise the system under test."
    },
    {
      id: "q4",
      text: "A tool that replays recorded or scripted user interactions against an application and compares actual to expected results is primarily a:",
      choices: [
        "Test execution (test automation) tool",
        "Requirements management tool",
        "Static analysis tool",
        "Risk register tool"
      ],
      correctIndices: [0],
      explanation: "Test execution tools, including automation frameworks, run predefined test scripts against the system and report pass/fail outcomes."
    },
    {
      id: "q5",
      text: "Which is a genuine BENEFIT commonly attributed to test automation?",
      choices: [
        "It guarantees the software has zero remaining defects",
        "It eliminates the need for any human testers going forward",
        "It can execute repetitive regression tests quickly and consistently, freeing testers for more exploratory and analytical work",
        "It removes the need to maintain test scripts over time"
      ],
      correctIndices: [2],
      explanation: "Automation's core benefit is fast, repeatable, objective execution of regression-style checks, which frees skilled testers for higher-value analysis and exploratory testing."
    },
    {
      id: "q6",
      text: "Which is a realistic RISK of introducing test automation?",
      choices: [
        "Automated scripts require ongoing maintenance as the application changes, and unrealistic expectations can create a false sense of security",
        "Automation makes exploratory testing unnecessary and impossible to perform",
        "Automated tests can never produce false positives or false negatives",
        "Automation tools never need to be learned or configured"
      ],
      correctIndices: [0],
      explanation: "Automated suites need upkeep as the product evolves, and if stakeholders assume 'automated = fully tested,' a false sense of security about overall quality can result."
    },
    {
      id: "q7",
      text: "Before rolling out a new test automation tool organization-wide, which practice is recommended?",
      choices: [
        "Skip evaluation and purchase the most expensive option available",
        "Run a pilot project or proof-of-concept on a representative, smaller scope first, to validate fit and estimate ROI before wide adoption",
        "Immediately replace all manual testers with the tool on day one",
        "Avoid any staff training, since tools are assumed to be self-explanatory"
      ],
      correctIndices: [1],
      explanation: "A pilot or proof-of-concept lets an organization validate that a tool fits its context, processes, and technical environment, and estimate real return on investment, before a costly full rollout."
    },
    {
      id: "q8",
      text: "A team sets up a system where every code commit automatically triggers a build and a suite of automated tests, with results visible to the whole team within minutes. This primarily involves:",
      choices: [
        "A defect triage meeting",
        "CI/CD and build tools integrated with test execution tooling",
        "A static review checklist",
        "A manual exploratory testing charter"
      ],
      correctIndices: [1],
      explanation: "Continuous integration/continuous delivery pipelines automatically build and run tests on each change, giving rapid feedback to the team; this relies on build and test-execution tool integration."
    }
  ]
};
