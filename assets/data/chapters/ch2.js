/** Chapter 2 quiz bank. */
window.CTFL_CH2_QUIZ = {
  id: "ch2",
  title: "Chapter 2 Quiz: Testing Throughout the SDLC",
  passPercent: 65,
  questions: [
    {
      id: "q1",
      text: "In a strictly sequential (waterfall-style) development model, when does test execution for the whole system typically occur?",
      choices: [
        "Continuously from the very first day of the project, in parallel with requirements gathering",
        "Mostly after a complete phase of development has finished, close to the end of the project",
        "Only during production, after the system has already been released",
        "Sequential models do not include any testing activities"
      ],
      correctIndices: [1],
      explanation: "In sequential models, each phase generally completes before the next begins, so dedicated test execution often happens later, after development of that increment is largely done."
    },
    {
      id: "q2",
      text: "What is a defining characteristic of iterative and incremental development models with respect to testing?",
      choices: [
        "All testing is deferred until every feature in the entire product is built",
        "Software is built and tested in a series of smaller cycles, each adding or refining functionality, allowing earlier and more frequent feedback",
        "Testers are excluded from early iterations",
        "Only acceptance testing is performed, and no other test level is used"
      ],
      correctIndices: [1],
      explanation: "Iterative/incremental approaches deliver working slices of the system repeatedly, enabling testing to start earlier and happen continuously."
    },
    {
      id: "q3",
      text: "Which statement reflects a common testing practice in Agile methods such as Scrum?",
      choices: [
        "Testers write test cases only after the entire product has shipped to customers",
        "Testing is integrated throughout each short iteration, with close collaboration between testers, developers, and business representatives",
        "Agile teams never automate tests",
        "Agile explicitly forbids any form of regression testing"
      ],
      correctIndices: [1],
      explanation: "Agile teams typically weave testing into every iteration/sprint, with frequent collaboration and fast feedback rather than a separate end-of-project test phase."
    },
    {
      id: "q4",
      text: "For good testing to happen throughout the software development lifecycle regardless of the chosen model, which practice is essential?",
      choices: [
        "Test activities should be aligned with and integrated into the corresponding development activities for each phase or iteration",
        "Testing should always be outsourced to a separate company",
        "Test planning should be done only once, at the very end of the project",
        "Unit testing should be eliminated to save time"
      ],
      correctIndices: [0],
      explanation: "Regardless of the lifecycle model, testing work should correspond to and be synchronized with development work at each stage."
    },
    {
      id: "q5",
      text: "A tester is verifying that an individual function correctly calculates a discount in isolation from the rest of the application, often using stubs for its dependencies. Which test level is this?",
      choices: [
        "Acceptance testing",
        "System testing",
        "Component (unit) testing",
        "Integration testing"
      ],
      correctIndices: [2],
      explanation: "Component testing focuses on individual software units in isolation, frequently performed by developers with the help of test doubles such as stubs."
    },
    {
      id: "q6",
      text: "Which test level primarily focuses on verifying the interfaces and interactions between integrated components or systems?",
      choices: [
        "Component testing",
        "Integration testing",
        "User acceptance testing",
        "Maintenance testing"
      ],
      correctIndices: [1],
      explanation: "Integration testing targets the interfaces and interactions between combined components, subsystems, or systems."
    },
    {
      id: "q7",
      text: "A test team exercises the complete, end-to-end application, including its interaction with external systems, to check overall behavior against the requirements specification. Which test level is this?",
      choices: [
        "Component testing",
        "System testing",
        "Component integration testing",
        "Unit testing"
      ],
      correctIndices: [1],
      explanation: "System testing evaluates the complete, integrated system's behavior against the specified requirements, typically including end-to-end business scenarios."
    },
    {
      id: "q8",
      text: "Business representatives and real end users try out the nearly finished software in a realistic environment to decide whether it is ready for release. Which test level does this describe?",
      choices: [
        "Acceptance testing",
        "Component testing",
        "Integration testing",
        "Static testing"
      ],
      correctIndices: [0],
      explanation: "Acceptance testing is typically performed to determine whether a system satisfies acceptance criteria and to give stakeholders confidence to release or accept it."
    },
    {
      id: "q9",
      text: "A typical entry criterion for system testing is that:",
      choices: [
        "No code has been written yet",
        "The individual components have already been integration tested and a stable, sufficiently complete build is available",
        "The production environment must already be decommissioned",
        "Acceptance tests must already have passed"
      ],
      correctIndices: [1],
      explanation: "System testing usually begins once components are integrated and a stable enough build exists to exercise end-to-end behavior meaningfully."
    },
    {
      id: "q10",
      text: "Which of the following is classified as a non-functional test type?",
      choices: [
        "Verifying that a 'submit order' button correctly places an order",
        "Assessing how the application performs under a heavy simulated user load",
        "Checking that an internal calculation function returns the correct sum",
        "Reviewing source code structure using a white-box technique"
      ],
      correctIndices: [1],
      explanation: "Performance testing evaluates quality characteristics like speed and scalability under load, which is a non-functional concern rather than what the system does."
    },
    {
      id: "q11",
      text: "A tester designs test cases purely from the documented requirements, without looking at the source code, to check whether the software behaves as specified. Which general test approach is this?",
      choices: [
        "White-box testing",
        "Black-box testing",
        "Maintenance testing",
        "Change-related testing"
      ],
      correctIndices: [1],
      explanation: "Black-box testing derives tests from external specifications such as requirements, without reference to the internal code structure."
    },
    {
      id: "q12",
      text: "A tester writes test cases specifically designed to exercise every branch inside a function's source code. Which general test approach is this?",
      choices: [
        "Black-box testing",
        "Acceptance testing",
        "White-box testing",
        "Non-functional testing"
      ],
      correctIndices: [2],
      explanation: "White-box testing derives test cases based on the internal structure of the code, such as statements or branches."
    },
    {
      id: "q13",
      text: "After fixing a defect in the payment module, the team re-runs the exact test that originally failed to confirm the fix worked, and separately re-runs a broader suite of previously passing tests to ensure nothing else broke. What are these two activities called, respectively?",
      choices: [
        "Smoke testing and exploratory testing",
        "Retesting (confirmation testing) and regression testing",
        "Component testing and system testing",
        "Static testing and dynamic testing"
      ],
      correctIndices: [1],
      explanation: "Retesting (confirmation testing) confirms that a specific previously failed test now passes, while regression testing checks that unchanged areas still work as before."
    },
    {
      id: "q14",
      text: "After a production system is modified to fix an operational defect, the team analyzes which existing areas of the system could be affected by the change before deciding what to retest. This activity is known as:",
      choices: [
        "Exploratory testing",
        "Impact analysis",
        "Acceptance testing",
        "Pesticide paradox mitigation"
      ],
      correctIndices: [1],
      explanation: "Impact analysis, commonly performed during maintenance testing, identifies which parts of a system may be affected by a change so that appropriate regression testing can be planned."
    }
  ]
};
