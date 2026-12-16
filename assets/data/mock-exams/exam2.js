/** Mock Exam 2 — 40 original questions, ISTQB CTFL v4.0.1 style. */
window.CTFL_EXAM2 = {
  "id": "exam2",
  "title": "Mock Exam 2",
  "timeLimitMinutes": 65,
  "passPercent": 65,
  "questions": [
    {
      "id": "q1",
      "text": "A company releases software that passed all planned tests with no defects found, yet customers report the software does not meet their actual business needs. Which testing principle explains this gap?",
      "choices": [
        "Defect clustering",
        "Absence-of-errors fallacy",
        "The pesticide paradox",
        "Exhaustive testing is impossible"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "The absence-of-errors fallacy highlights that finding no defects does not mean the software is fit for purpose if it doesn't meet the real needs of users and stakeholders."
    },
    {
      "id": "q2",
      "text": "Why do different projects (e.g., a safety-critical medical device vs. a casual mobile game) typically apply very different testing approaches?",
      "choices": [
        "Testing is context dependent, so the approach should reflect factors like risk, regulations, and application domain",
        "All projects must use exactly the same testing process regardless of domain",
        "Mobile games never require any testing",
        "Safety-critical systems do not require any documentation"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Testing is context dependent: the techniques, rigor, and level of testing applied should be tailored to factors such as domain, regulatory requirements, risk, and project constraints."
    },
    {
      "id": "q3",
      "text": "Which of the following is an example of quality assurance (QA) rather than quality control (testing)?",
      "choices": [
        "Executing a set of test cases against the built application",
        "Defining and improving the organization's development process to help prevent defects before they occur",
        "Logging a defect found during exploratory testing",
        "Comparing actual results of a test to expected results"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Quality assurance is focused on process-oriented activities aimed at preventing defects by improving how work is done, while quality control (testing) focuses on evaluating a specific product."
    },
    {
      "id": "q4",
      "text": "Which best explains why testing can only provide a degree of confidence rather than a complete guarantee about software quality?",
      "choices": [
        "Testing can show the presence of defects but cannot prove their complete absence, since not every condition can be tested",
        "Testers are generally untrustworthy and need outside auditing",
        "Software quality cannot be measured in any way",
        "Testing always finds 100% of defects if given enough time"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Testing reduces risk and provides confidence by revealing defects, but it cannot prove the complete absence of defects since exhaustive testing of every condition is generally impossible."
    },
    {
      "id": "q5",
      "text": "Which activity is most representative of a test's \"static\" nature as opposed to its \"dynamic\" nature?",
      "choices": [
        "Executing the application and observing its output",
        "Reviewing a requirements document without executing any code",
        "Running automated regression tests overnight",
        "Performing load testing on a production-like environment"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Static testing techniques, such as reviews, evaluate work products like documents without executing the code, in contrast to dynamic testing which involves running the software."
    },
    {
      "id": "q6",
      "text": "A tester notices the same type of off-by-one defect appearing repeatedly across many different modules written by different developers. This is best explained by which concept?",
      "choices": [
        "Defect clustering only applies to a single module, so this cannot be clustering",
        "Common human error patterns can lead to similar defects (errors) recurring across different parts of a system",
        "This indicates the pesticide paradox",
        "This indicates exhaustive testing has been achieved"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Certain types of human mistakes (errors) are common and can recur across different developers and modules, which is why experience-based techniques like error guessing can be effective."
    },
    {
      "id": "q7",
      "text": "Which statement best reflects good communication practice when a tester reports a defect to a developer?",
      "choices": [
        "Phrase the defect report factually and objectively, focusing on the product rather than criticizing the person",
        "Avoid providing any evidence so the developer has to investigate from scratch",
        "Always copy senior management on every minor defect to apply pressure",
        "Wait until the final week of the project to report any defects found"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Good defect reporting focuses on facts about the product (steps to reproduce, expected vs actual results) in an objective, non-confrontational tone, which supports constructive collaboration."
    },
    {
      "id": "q8",
      "text": "Which of the following best describes the purpose of integration testing as a test level?",
      "choices": [
        "To test the interactions and interfaces between integrated components or systems",
        "To test a single function in isolation with no other components involved",
        "To verify that business stakeholders accept the final product",
        "To evaluate the project's budget and schedule performance"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Integration testing focuses on the interfaces and interactions between components or systems that have been combined, rather than testing a component or the complete system in isolation."
    },
    {
      "id": "q9",
      "text": "In the V-model, which test level is most closely associated with validating the system against high-level business requirements and user needs?",
      "choices": [
        "Component testing",
        "Integration testing",
        "System testing",
        "Acceptance testing"
      ],
      "correctIndices": [
        3
      ],
      "explanation": "Acceptance testing is typically focused on validating that the system meets business/user needs and requirements, often corresponding to the business requirements phase in the V-model."
    },
    {
      "id": "q10",
      "text": "What distinguishes test-driven development (TDD) as a development/testing approach?",
      "choices": [
        "Tests are written only after the entire system is complete and deployed",
        "A failing automated test is written before the minimal code needed to make it pass is implemented, then the code is refactored",
        "TDD forbids the use of any automated testing tools",
        "TDD requires that all testing be performed manually by business users"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "In test-driven development, a developer writes a small failing test first, then writes just enough code to make it pass, followed by refactoring, repeating this short cycle incrementally."
    },
    {
      "id": "q11",
      "text": "Which of the following is typically a type of testing performed to assess a non-functional characteristic?",
      "choices": [
        "Testing that a login form correctly validates a username and password combination",
        "Testing how many concurrent users the system can support before response times degrade (performance testing)",
        "Testing that an order total is calculated correctly",
        "Testing that clicking \"Submit\" saves a new customer record"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Performance testing evaluates a non-functional characteristic (how well the system performs under load), whereas the other options describe functional behavior checks."
    },
    {
      "id": "q12",
      "text": "Maintenance testing is primarily triggered by which of the following situations?",
      "choices": [
        "The initial development of a brand-new system before its first release",
        "Modifications to an already-released, operational system, such as patches, migrations, or retirements",
        "The very first unit test written for a new feature",
        "A requirements review held before coding begins"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Maintenance testing addresses changes to an already-deployed system, such as corrective fixes, environment migrations, planned enhancements, or decommissioning (retirement)."
    },
    {
      "id": "q13",
      "text": "During a walkthrough-style review of a design document, participants mainly aim to:",
      "choices": [
        "Achieve a shared understanding of the document and gather feedback/ideas, typically led by the author",
        "Formally sign off a legal contract between vendor and customer",
        "Execute automated unit tests against the design",
        "Replace the need for any later system testing"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "A walkthrough is typically led by the author to guide participants through the document, aiming to build shared understanding, gather feedback, and discover defects or ideas in a relatively informal setting."
    },
    {
      "id": "q14",
      "text": "Which defect type is static analysis (as a static testing technique) particularly good at detecting in source code?",
      "choices": [
        "Defects that only occur after a server has been under load for 72 hours",
        "Potential issues like unreachable code, unused variables, or certain coding standard violations, without executing the program",
        "Defects reported directly by end users in production",
        "Defects related to the wording of a marketing brochure"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Static analysis tools examine source code without executing it, and can detect issues such as unreachable code, unused variables, and coding standard violations."
    },
    {
      "id": "q15",
      "text": "What is a key benefit of performing static testing (such as reviews) relatively early in the development lifecycle, compared to relying solely on dynamic testing later?",
      "choices": [
        "It completely replaces the need for dynamic testing",
        "Defects can be found and fixed before code is even written or compiled, which is typically far cheaper than fixing them after release",
        "It guarantees zero defects will remain in the final product",
        "It is only applicable to safety-critical software"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Static testing can find defects in work products such as requirements or designs before coding, and since cost of fixing increases later in the lifecycle, early detection is generally much cheaper."
    },
    {
      "id": "q16",
      "text": "In a formal review, what is the responsibility of the \"scribe\" (recorder)?",
      "choices": [
        "To write the original requirements document being reviewed",
        "To log each identified anomaly/defect and the review's discussion outcomes during the review meeting",
        "To approve or reject the final product release",
        "To execute automated tests after the review concludes"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "The scribe (recorder) is responsible for documenting the issues raised and decisions made during the review meeting, ensuring an accurate record of the review's findings."
    },
    {
      "id": "q17",
      "text": "A password field must be between 6 and 12 characters long. Using the two-value boundary value analysis approach, which pair tests the lower boundary?",
      "choices": [
        "5 and 6 characters",
        "6 and 12 characters",
        "11 and 12 characters",
        "12 and 13 characters"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "The two-value BVA approach at the lower boundary tests one value just below the minimum (5, invalid) and the minimum itself (6, valid)."
    },
    {
      "id": "q18",
      "text": "An insurance premium calculator applies: condition 1 = \"Driver age under 25?\" (Y/N), condition 2 = \"At least one prior claim?\" (Y/N), resulting in four possible premium categories. Which technique is most appropriate to systematically derive test cases covering each combination of these two conditions?",
      "choices": [
        "Boundary value analysis",
        "Decision table testing",
        "State transition testing",
        "Statement coverage"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Decision table testing is designed to systematically capture combinations of multiple independent conditions and their resulting actions/outcomes, such as combining age and claims history."
    },
    {
      "id": "q19",
      "text": "A shipping cost field accepts weights in whole kilograms from 1 to 50. Using equivalence partitioning, which of the following sets represents the invalid partitions for this field?",
      "choices": [
        "Values less than or equal to 0, and values greater than or equal to 51",
        "Values between 1 and 50 only",
        "Values of exactly 1 and exactly 50",
        "All positive integers without exception"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "The invalid partitions for a valid range of 1-50 are values below the minimum (<=0) and values above the maximum (>=51)."
    },
    {
      "id": "q20",
      "text": "A hotel booking system has states: Searching, RoomSelected, PaymentPending, Confirmed. A valid transition is Searching -> RoomSelected when a room is chosen, and RoomSelected -> PaymentPending when \"Book Now\" is clicked. A test that attempts to click \"Book Now\" directly from the Searching state (skipping RoomSelected) is testing:",
      "choices": [
        "A valid 0-switch transition",
        "An invalid transition, verifying the system properly prevents or handles an out-of-sequence action",
        "100% statement coverage of the payment module",
        "A boundary value for the room price"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Attempting an action that is not a valid transition from the current state (e.g., booking before selecting a room) is an invalid transition test, confirming the system correctly guards against it."
    },
    {
      "id": "q21",
      "text": "Which of the following best distinguishes statement coverage from decision coverage?",
      "choices": [
        "Statement coverage measures executed statements; decision coverage measures whether each decision has taken both true and false outcomes, which is generally a stronger criterion",
        "Statement coverage and decision coverage always require the exact same number of test cases",
        "Decision coverage only applies to black-box testing, never white-box testing",
        "Statement coverage cannot be measured using a coverage tool"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Statement coverage looks at executed lines of code, while decision coverage specifically checks that each decision outcome (true and false) has been exercised; achieving 100% decision coverage also guarantees 100% statement coverage, making it generally a stronger criterion."
    },
    {
      "id": "q22",
      "text": "Consider: `IF (balance >= 0) THEN status = \"OK\" ELSE status = \"OVERDRAWN\"` followed by `print(status)`. To achieve 100% statement coverage of this snippet, what is the minimum number of test cases required?",
      "choices": [
        "Zero, since the print statement always executes",
        "One test case is sufficient, since any single value of balance will execute the print statement and one of the two assignment statements, but not both assignment statements",
        "Two test cases are required: one with balance >= 0 and one with balance < 0 to cover both assignment statements and achieve full statement coverage",
        "Four test cases, one per equivalence class of balance"
      ],
      "correctIndices": [
        2
      ],
      "explanation": "To execute every statement at least once, both assignment statements must run: one test with balance >= 0 and one with balance < 0, since a single test only triggers one of the two branches."
    },
    {
      "id": "q23",
      "text": "A tester notices that a previous release had defects related to users entering unexpected special characters (e.g., emoji) in a name field, even though this was never an explicit requirement. Using this knowledge to design new tests for the current release best illustrates:",
      "choices": [
        "Decision table testing",
        "Error guessing based on experience with historical defect types",
        "State transition testing",
        "Statement coverage analysis"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Error guessing relies on tester experience, including knowledge of past defects and typical mistakes (like edge-case special character handling), to anticipate where new defects might occur."
    },
    {
      "id": "q24",
      "text": "Which statement about exploratory testing is correct?",
      "choices": [
        "It is only useful when detailed, pre-written test scripts are completely unavailable or impractical, and documentation is strictly forbidden",
        "It can be a valuable complement to scripted testing, especially for quickly investigating areas with limited documentation or using tester insight to find unanticipated issues",
        "It cannot be time-boxed or structured in any way (e.g., session-based testing)",
        "It guarantees higher defect detection than all other techniques in every context"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Exploratory testing, including structured approaches like session-based testing, is a valuable complement to other techniques, useful where documentation is sparse or to leverage tester insight for unanticipated defects."
    },
    {
      "id": "q25",
      "text": "A quantity field for an online order accepts whole numbers from 1 to 99. Using the three-value BVA approach for the upper boundary, which values should be tested?",
      "choices": [
        "98, 99, and 100",
        "0, 1, and 2",
        "1 and 99 only",
        "-1, 0, and 1"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "The three-value approach tests one below the max (98), the max itself (99), and one above the max (100) to check the upper boundary."
    },
    {
      "id": "q26",
      "text": "Which of the following scenarios is the best candidate for applying state transition testing?",
      "choices": [
        "Validating a numeric age field accepts values 0-120",
        "Testing a document workflow with states Draft, In Review, Approved, and Rejected, where only certain transitions between these states are allowed",
        "Testing the combination of two independent discount conditions in a decision table",
        "Measuring the percentage of code statements executed by a regression suite"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "A document workflow with a defined set of states and rules about which transitions are allowed is a classic use case for state transition testing."
    },
    {
      "id": "q27",
      "text": "Which of the following is true about equivalence partitioning when applied to output values rather than input values?",
      "choices": [
        "Equivalence partitioning can only ever be applied to inputs, never to outputs",
        "Equivalence partitions can also be identified based on groups of output values that the system is expected to produce, and tests can be designed to trigger each output partition",
        "Output-based equivalence partitioning always requires exactly 100 test cases",
        "Equivalence partitioning cannot be combined with boundary value analysis"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Equivalence partitioning is not limited to inputs; partitions can be defined over outputs as well, and tests can be designed to cause the system to produce a representative result from each output partition."
    },
    {
      "id": "q28",
      "text": "A decision table for a loan approval system has three Boolean conditions. Before any rule simplification/merging, how many columns (rules) does a full (non-collapsed) decision table contain?",
      "choices": [
        "3",
        "6",
        "8",
        "9"
      ],
      "correctIndices": [
        2
      ],
      "explanation": "With three binary (Boolean) conditions, a full decision table has 2^3 = 8 possible combinations (columns)."
    },
    {
      "id": "q29",
      "text": "Which of the following best describes why multiple condition coverage is generally considered stronger than decision coverage?",
      "choices": [
        "It requires testing every combination of individual condition outcomes within a decision, not just the overall true/false outcome of the decision as a whole",
        "It is exactly equivalent to statement coverage",
        "It ignores all Boolean operators within a decision",
        "It requires fewer test cases than decision coverage in every case"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Multiple condition coverage requires exercising all combinations of individual condition outcomes that make up a decision, offering more thorough coverage than decision coverage, which only requires each decision's overall outcome to be true and false at least once."
    },
    {
      "id": "q30",
      "text": "In risk-based testing, which of the following factors would typically increase the assessed likelihood of a defect occurring in a given feature?",
      "choices": [
        "The feature was implemented by an experienced team using a simple, well-understood technology",
        "The feature is highly complex and was developed under significant time pressure by a less experienced team",
        "The feature has no external interfaces and has not changed in several releases",
        "The feature has extensive existing automated regression coverage"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Factors such as high complexity, time pressure, and inexperience tend to increase the likelihood of defects, which is a key input into risk-based test prioritization."
    },
    {
      "id": "q31",
      "text": "Which of the following best represents a typical test control action a test manager might take in response to monitoring data showing testing is falling behind schedule?",
      "choices": [
        "Re-prioritize remaining test cases based on risk, or adjust the schedule/resources to realign with the plan",
        "Ignore the data, since monitoring exists only for historical record-keeping",
        "Permanently cancel all further testing activities",
        "Reduce the number of defects logged by instructing testers not to report minor issues"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Test control involves taking corrective actions based on monitoring information, such as re-prioritizing tests by risk or adjusting schedule and resources to get the project back on track."
    },
    {
      "id": "q32",
      "text": "A defect report states severity as \"critical\" (the system crashes) but priority as \"low\" (to be fixed in a future release, since the crash occurs only in a rarely-used administrative feature). This illustrates that:",
      "choices": [
        "Severity and priority must always match exactly",
        "Severity (impact) and priority (urgency of fixing) are independent dimensions and can differ based on factors like how often the affected feature is used",
        "This defect report is invalid and must be rejected",
        "Only developers are allowed to set severity"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Severity and priority are distinct: severity reflects technical/business impact, while priority reflects the urgency of fixing relative to other factors (such as how frequently the affected feature is used), so they do not always align."
    },
    {
      "id": "q33",
      "text": "Which of the following best describes the purpose of a test strategy, as distinct from a project-specific test plan?",
      "choices": [
        "A test strategy defines organization- or program-level generic approaches to testing, often used as a basis for multiple project test plans",
        "A test strategy records the exact execution results of one specific test cycle",
        "A test strategy is identical in content and scope to a single test case",
        "A test strategy can only be written after testing has been completed"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "A test strategy provides a generic, often organization-wide or program-wide, description of the test process and approach, which individual project test plans can then tailor and reference."
    },
    {
      "id": "q34",
      "text": "In test estimation, which of the following is an example of using an \"expert-based\" estimation approach?",
      "choices": [
        "Calculating effort purely from a mathematical formula based on lines of code with no human input",
        "Asking experienced test leads or the people who will do the work to provide an estimate based on their experience with similar tasks",
        "Using only automated code complexity metrics with no human judgment",
        "Copying the estimate from a completely unrelated project in a different domain and industry without adjustment"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Expert-based estimation relies on the judgment and experience of knowledgeable individuals, such as test leads or the people who will perform the work, to estimate effort."
    },
    {
      "id": "q35",
      "text": "Which of the following roles is typically most responsible for defining the overall test approach, scheduling test activities, and monitoring test progress for a project?",
      "choices": [
        "Test manager",
        "End user",
        "Database administrator",
        "Marketing manager"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "The test manager typically plans, monitors, and controls the testing activities for a project, including defining the test approach and schedule, and tracking progress against the plan."
    },
    {
      "id": "q36",
      "text": "Why might a product risk analysis session typically involve representatives from multiple stakeholder groups (e.g., developers, testers, business analysts, users)?",
      "choices": [
        "To ensure only one person's opinion determines all risk ratings",
        "Because different stakeholders bring different perspectives on likelihood and impact, leading to a more complete and balanced risk assessment",
        "Because regulations require exactly five people to attend every meeting",
        "Because risk analysis is unrelated to testing and only concerns the finance department"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Involving diverse stakeholders in risk analysis helps gather varied perspectives on the likelihood and impact of potential problems, producing a more balanced and complete risk assessment."
    },
    {
      "id": "q37",
      "text": "A test completion report produced at the end of a test level would typically summarize which of the following?",
      "choices": [
        "A summary of testing performed, including results against exit criteria, outstanding defects, and lessons learned",
        "Only the names of everyone who attended the project kickoff meeting",
        "The marketing plan for the next product release",
        "The complete source code of the application under test"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "A test completion (summary) report typically documents what testing was performed, the results relative to exit criteria, any residual risk from outstanding defects, and lessons learned for future projects."
    },
    {
      "id": "q38",
      "text": "What is a potential drawback of relying solely on a capture/playback test automation tool without a good automation design/architecture?",
      "choices": [
        "Captured scripts automatically adapt themselves whenever the UI changes, with zero maintenance",
        "Scripts can become brittle and require significant, often costly, maintenance whenever the user interface of the application under test changes",
        "Capture/playback tools eliminate the need for any manual exploratory testing forever",
        "Capture/playback tools cannot be used to test web applications"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Simple capture/playback scripts tend to be tightly coupled to the exact UI elements at the time of recording, so they can break easily and require significant maintenance when the UI changes."
    },
    {
      "id": "q39",
      "text": "Which of the following is a benefit commonly associated with static analysis tools?",
      "choices": [
        "They can detect certain types of defects (e.g., unreachable code, undeclared variables) earlier and more cheaply than waiting for dynamic testing",
        "They completely replace the need for any dynamic test execution",
        "They can only be used on compiled binaries, never on source code",
        "They guarantee the software has zero security vulnerabilities"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Static analysis tools examine code (or models) without executing it, helping to find certain defect types early, which is typically cheaper than finding the same issues later through dynamic testing."
    },
    {
      "id": "q40",
      "text": "Before purchasing and rolling out a new test management tool across an organization, which activity is most recommended as a key success factor?",
      "choices": [
        "Skip any evaluation and immediately deploy the tool organization-wide",
        "Run a proof-of-concept or pilot project to evaluate the tool against actual needs before wide-scale adoption",
        "Only read the vendor's marketing brochure, since it is always fully objective",
        "Avoid training any staff on the new tool to save costs"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "A common recommended practice is to pilot or evaluate a tool on a smaller scale (proof-of-concept) before committing to organization-wide rollout, to confirm it meets real needs and integrates well."
    }
  ]
};
