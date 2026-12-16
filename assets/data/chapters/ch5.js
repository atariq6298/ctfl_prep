/** Chapter 5 quiz bank. */
window.CTFL_CH5_QUIZ = {
  id: "ch5",
  title: "Chapter 5 Quiz: Managing the Test Activities",
  passPercent: 65,
  questions: [
    {
      id: "q1",
      text: "What is the primary purpose of a test plan?",
      choices: [
        "To record every individual defect found during execution",
        "To describe the scope, objectives, approach, resources, and schedule for the testing effort",
        "To list the source code modules that require refactoring",
        "To define the coding standards developers must follow"
      ],
      correctIndices: [1],
      explanation: "A test plan documents the scope, objectives, approach, and resourcing/scheduling for the testing work, giving stakeholders a shared understanding of how testing will be carried out."
    },
    {
      id: "q2",
      text: "A company defines a document stating 'all testing on all projects will use risk-based techniques, defects will be logged in the central tracker, and test levels will follow a V-model pattern.' This is best described as a:",
      choices: [
        "Test plan",
        "Test strategy",
        "Defect report",
        "Test case specification"
      ],
      correctIndices: [1],
      explanation: "A test strategy is a high-level, often organization-wide description of the general testing approach, independent of any single project; a test plan applies it to a specific project."
    },
    {
      id: "q3",
      text: "Which statement correctly distinguishes a 'test approach' from a 'test strategy'?",
      choices: [
        "They are identical concepts with different names",
        "A test approach is the implementation of a test strategy, tailored to the specific project context and constraints",
        "A test strategy only applies to automated testing",
        "A test approach is always written before the test strategy exists"
      ],
      correctIndices: [1],
      explanation: "The test approach takes the general strategy and adapts it to the specifics of the project — its risks, timeline, and available resources."
    },
    {
      id: "q4",
      text: "What is the purpose of defining 'entry criteria' for a test activity?",
      choices: [
        "To describe the final report format for stakeholders",
        "To specify the conditions that must be satisfied before a given test activity can productively begin",
        "To determine which tester performs the activity",
        "To calculate the budget for the test phase"
      ],
      correctIndices: [1],
      explanation: "Entry criteria define the preconditions needed to start a test activity efficiently, such as having a stable build or completed test environment."
    },
    {
      id: "q5",
      text: "Which of the following is a typical 'exit criterion' for a test level?",
      choices: [
        "The names of testers who will perform the work",
        "A defined percentage of planned test cases executed and no open critical defects remaining",
        "The programming language used by developers",
        "The vendor who supplied the test management tool"
      ],
      correctIndices: [1],
      explanation: "Exit criteria determine when to stop testing, commonly expressed as coverage achieved, defect density thresholds, or no unresolved high-severity defects."
    },
    {
      id: "q6",
      text: "The 'test pyramid' concept is most useful for illustrating:",
      choices: [
        "The order in which defects should be fixed",
        "A recommended relative proportion of automated tests at different levels, favoring many fast unit tests and fewer slow end-to-end tests",
        "The hierarchy of job titles on a test team",
        "The sequence of static review types"
      ],
      correctIndices: [1],
      explanation: "The test pyramid suggests building a larger base of fast, cheap unit tests, a smaller layer of integration tests, and few slow, costly end-to-end/UI tests at the top."
    },
    {
      id: "q7",
      text: "In test estimation, 'metrics-based' estimation primarily relies on:",
      choices: [
        "Guesses made without any supporting data",
        "Historical data from similar past projects or tasks (e.g., past effort per test case)",
        "A single expert's gut feeling only",
        "Random sampling of unrelated industries"
      ],
      correctIndices: [1],
      explanation: "Metrics-based (or analogy-based) estimation uses measured historical data from comparable previous work to project future effort."
    },
    {
      id: "q8",
      text: "'Expert-based' test estimation most closely resembles which practice?",
      choices: [
        "Running a static code analyzer",
        "Asking the people who will perform or who are knowledgeable about the task to estimate the effort, e.g., via Wideband Delphi or planning poker",
        "Reading the defect density of the previous release",
        "Measuring cyclomatic complexity automatically"
      ],
      correctIndices: [1],
      explanation: "Expert-based estimation gathers judgment from experienced individuals or teams, often through structured group techniques, rather than from historical measurements alone."
    },
    {
      id: "q9",
      text: "A team decides to test the payment-processing module before the 'about us' page because a failure in payments would be far more damaging. This decision is primarily driven by:",
      choices: [
        "Test case numbering order",
        "Risk-based test prioritization, considering impact",
        "Alphabetical ordering of module names",
        "The order developers finished coding"
      ],
      correctIndices: [1],
      explanation: "Risk-based prioritization orders testing so that areas with higher potential impact (and/or likelihood) of failure are tested earlier and more thoroughly."
    },
    {
      id: "q10",
      text: "Which best distinguishes 'product risk' from 'project risk'?",
      choices: [
        "Product risk relates to potential failures of the system under test itself; project risk relates to the project's ability to achieve its objectives (e.g., schedule, staffing)",
        "Product risk and project risk are two terms for the same thing",
        "Project risk only concerns hardware; product risk only concerns software",
        "Product risk is managed by HR, while project risk is managed by testers"
      ],
      correctIndices: [0],
      explanation: "Product risks concern the quality of the deliverable (e.g., a feature might fail in a specific scenario), while project risks concern management/organizational factors threatening the project's success, like staff turnover or delayed requirements."
    },
    {
      id: "q11",
      text: "In risk-based testing, how is the 'level of risk' typically determined?",
      choices: [
        "By multiplying likelihood of occurrence by the impact should it occur",
        "By counting only the number of test cases written",
        "By measuring the lines of code in the module",
        "By checking how many testers are assigned"
      ],
      correctIndices: [0],
      explanation: "Risk level is commonly assessed as a function of the likelihood of a problem occurring and the impact (harm) if it does occur."
    },
    {
      id: "q12",
      text: "A tester reports a dashboard widget shows the wrong currency symbol, labeling it as 'Severity: Low'. Developers, however, mark the ticket 'Priority: High' because it must be fixed before an upcoming client demo. This illustrates that:",
      choices: [
        "Severity and priority always have the same value",
        "Severity reflects the technical/business impact of the defect, while priority reflects the urgency of fixing it relative to other work",
        "Only testers may set severity; only project managers may set a defect's title",
        "Priority is set automatically by the test management tool and cannot be changed"
      ],
      correctIndices: [1],
      explanation: "Severity describes how serious the defect's consequences are, whereas priority describes how urgently it should be addressed; the two can diverge, as a cosmetic bug can still be urgent for business reasons."
    },
    {
      id: "q13",
      text: "Which of the following is a core field typically expected in a well-written defect report?",
      choices: [
        "The tester's personal performance review score",
        "Clear steps to reproduce the failure, the observed result, and the expected result",
        "The vendor invoice number for the test tool license",
        "The office location where the defect was discovered"
      ],
      correctIndices: [1],
      explanation: "A useful defect report includes a summary, environment, precise reproduction steps, and the observed versus expected results, so the issue can be understood, reproduced, and fixed."
    },
    {
      id: "q14",
      text: "What does 'test monitoring' primarily involve?",
      choices: [
        "Writing new test cases from requirements",
        "Collecting and reviewing information about test progress, such as metrics on coverage, defects found, and time/effort spent, to compare against the plan",
        "Installing the test environment hardware",
        "Deciding on the overall release date for the product"
      ],
      correctIndices: [1],
      explanation: "Test monitoring gathers status information (metrics, progress data) during testing so it can be compared to the planned targets and exit criteria."
    },
    {
      id: "q15",
      text: "Why is configuration management important for testing?",
      choices: [
        "It ensures test items (requirements, code, test cases, test data, test environment) are uniquely identified, version-controlled, and traceable, so results can be correctly attributed and reproduced",
        "It replaces the need for defect management entirely",
        "It is only relevant to hardware manufacturing, not software",
        "It determines who is allowed to attend daily stand-up meetings"
      ],
      correctIndices: [0],
      explanation: "Configuration management keeps track of versions of all testware and the system under test so that test results can be reliably linked to the exact version tested and repeated later."
    },
    {
      id: "q16",
      text: "What is a typical lifecycle status progression for a logged defect?",
      choices: [
        "New -> Confirmed/Assigned -> Fixed -> Retested -> Closed (or Reopened if the fix fails)",
        "Closed -> New -> Fixed",
        "Fixed -> New -> Closed -> Assigned",
        "There is no typical lifecycle; defects remain in a single unchanging state"
      ],
      correctIndices: [0],
      explanation: "Defect reports typically move through states as they are triaged, fixed, and verified, with the possibility of reopening if the retest shows the fix did not work."
    }

  ]
};
