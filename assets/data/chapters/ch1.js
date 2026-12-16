/** Chapter 1 quiz bank. */
window.CTFL_CH1_QUIZ = {
  id: "ch1",
  title: "Chapter 1 Quiz: Fundamentals of Testing",
  passPercent: 65,
  questions: [
    {
      id: "q1",
      text: "Which of the following best describes a typical objective of testing during a project?",
      choices: [
        "To prove that the software contains zero defects",
        "To build confidence in the quality of the component or system and find defects before release",
        "To replace the need for any code review activity",
        "To eliminate the need for requirements documentation"
      ],
      correctIndices: [1],
      explanation: "Testing aims to build stakeholder confidence and to uncover defects, not to prove the absence of all defects."
    },
    {
      id: "q2",
      text: "What is the key difference between testing and debugging?",
      choices: [
        "Testing and debugging are two names for the same activity",
        "Debugging finds failures, while testing locates and fixes their root cause",
        "Testing aims to reveal failures, while debugging is the developer activity of locating, analyzing, and fixing the underlying defect",
        "Debugging is performed only by testers, while testing is performed only by developers"
      ],
      correctIndices: [2],
      explanation: "Testing reveals failures caused by defects; debugging is the subsequent diagnostic and repair work usually done by developers."
    },
    {
      id: "q3",
      text: "A test team spends a week running every possible input combination through a simple login form and still cannot guarantee it is defect-free. Which testing principle explains this?",
      choices: [
        "Pesticide paradox",
        "Exhaustive testing is impossible",
        "Absence-of-errors fallacy",
        "Testing is context dependent"
      ],
      correctIndices: [1],
      explanation: "Except for trivial cases, the number of possible input combinations is too large to test exhaustively, so risk-based prioritization is used instead."
    },
    {
      id: "q4",
      text: "A team has run the same automated regression suite, unchanged, for two years and it rarely finds new defects anymore. What principle is illustrated?",
      choices: [
        "Defect clustering",
        "Early testing saves time and money",
        "Pesticide paradox",
        "Testing shows the presence of defects"
      ],
      correctIndices: [2],
      explanation: "Repeating identical tests over time tends to stop finding new defects, similar to pests building resistance to the same pesticide; tests must be reviewed and varied periodically."
    },
    {
      id: "q5",
      text: "Analysis of historical defect reports shows that a small number of modules account for most of the defects found in a system. This observation reflects which principle?",
      choices: [
        "Defect clustering",
        "Absence-of-errors fallacy",
        "Pesticide paradox",
        "Exhaustive testing is impossible"
      ],
      correctIndices: [0],
      explanation: "Defects are rarely spread evenly; they tend to cluster in a small number of modules or functions, which should be tested more intensively."
    },
    {
      id: "q6",
      text: "A development team fixed every defect reported by testers, yet the released product still failed to satisfy users because it did not meet their actual needs. Which principle explains this outcome?",
      choices: [
        "Pesticide paradox",
        "Defect clustering",
        "Absence-of-errors fallacy",
        "Early testing saves time and money"
      ],
      correctIndices: [2],
      explanation: "Fixing defects is not sufficient if the resulting system does not fulfill the user's real requirements and expectations; this is the absence-of-errors fallacy."
    },
    {
      id: "q7",
      text: "Why is it generally cheaper to find a requirements defect during a review rather than after the system has gone live?",
      choices: [
        "Because reviews require no tester effort",
        "Because the principle of early testing shows that defect-fixing cost typically rises the later a defect is found and fixed",
        "Because requirements defects cannot be found after release",
        "Because live defects are always easier to reproduce"
      ],
      correctIndices: [1],
      explanation: "Static activities such as reviews catch defects earlier in the lifecycle, when they are typically far less costly to correct than after deployment."
    },
    {
      id: "q8",
      text: "A safety-critical medical device project and a simple internal prototype will usually require testing approaches that differ in rigor and documentation. This reflects which principle?",
      choices: [
        "Testing is context dependent",
        "Pesticide paradox",
        "Defect clustering",
        "Exhaustive testing is impossible"
      ],
      correctIndices: [0],
      explanation: "The amount, type, and rigor of testing should be tailored to the context, such as the domain, risk level, and regulatory requirements of the product."
    },
    {
      id: "q9",
      text: "Which activity belongs to the test planning stage of the fundamental test process?",
      choices: [
        "Executing test cases and logging results",
        "Defining the test objectives and approach, and estimating the resources and schedule needed",
        "Comparing actual results against expected results",
        "Archiving the test environment configuration"
      ],
      correctIndices: [1],
      explanation: "Test planning establishes objectives, scope, approach, and resourcing before the other process activities take place."
    },
    {
      id: "q10",
      text: "During which fundamental test process activity are test conditions identified from a test basis such as a requirements document?",
      choices: [
        "Test implementation",
        "Test monitoring and control",
        "Test analysis",
        "Test completion"
      ],
      correctIndices: [2],
      explanation: "Test analysis involves examining the test basis to identify what to test, expressed as test conditions."
    },
    {
      id: "q11",
      text: "Organizing test cases into test procedures, preparing test data, and setting up the test environment are primarily part of which activity?",
      choices: [
        "Test design",
        "Test implementation",
        "Test analysis",
        "Test monitoring and control"
      ],
      correctIndices: [1],
      explanation: "Test implementation turns test design outputs into executable test procedures, including arranging data and environments."
    },
    {
      id: "q12",
      text: "Which of the following is a typical output of the test completion activity?",
      choices: [
        "Test conditions derived from requirements",
        "A test summary report capturing lessons learned and reusable test artifacts",
        "The initial test plan and schedule",
        "The first set of test cases designed for the project"
      ],
      correctIndices: [1],
      explanation: "Test completion consolidates results, finalizes reporting, and captures lessons learned and reusable artifacts for future projects."
    },
    {
      id: "q13",
      text: "Why might a tester be expected to behave differently in mindset from a developer when examining the same piece of code?",
      choices: [
        "Because testers are not allowed to communicate with developers",
        "Because a tester benefits from a critical, questioning mindset that looks for ways the software could fail, complementing the developer's constructive mindset",
        "Because testers only check cosmetic issues like spelling",
        "Because developers are legally prohibited from testing their own code"
      ],
      correctIndices: [1],
      explanation: "An independent, critical mindset helps testers notice assumptions and risks that someone focused on building the solution may overlook."
    },
    {
      id: "q14",
      text: "A tester discovers a serious defect close to a release deadline and is pressured by a manager to downplay it in the report. According to a reasonable code of ethics for testers, what should the tester do?",
      choices: [
        "Quietly fix the defect themselves without telling anyone",
        "Report the finding honestly and transparently, respecting confidentiality where appropriate, rather than misrepresenting the facts",
        "Ignore the defect since the deadline is more important than quality",
        "Only disclose the defect to competitors to protect the company's reputation"
      ],
      correctIndices: [1],
      explanation: "Ethical testing calls for honesty, objectivity, and transparency in reporting findings, even under schedule or management pressure."
    }
  ]
};
