/** Mock Exam 1 — 40 original questions, ISTQB CTFL v4.0.1 style. */
window.CTFL_EXAM1 = {
  "id": "exam1",
  "title": "Mock Exam 1",
  "timeLimitMinutes": 65,
  "passPercent": 65,
  "questions": [
    {
      "id": "q1",
      "text": "Which of the following best describes a key reason why exhaustive testing is almost never feasible, even for simple software components?",
      "choices": [
        "Testers are not skilled enough to design every possible test case",
        "The number of possible input combinations and paths makes testing every combination impractically large",
        "Test management tools cannot store more than a few hundred test cases",
        "Regulations forbid running more than one test cycle per release"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Exhaustive testing is impractical because the number of combinations of inputs, preconditions, and paths grows too large to cover completely, except for trivial components."
    },
    {
      "id": "q2",
      "text": "A development team finds that most defects discovered after release originate from a small number of modules that were also the most defect-prone during testing. Which testing principle does this best illustrate?",
      "choices": [
        "Testing shows the presence of defects, not their absence",
        "Defect clustering",
        "The pesticide paradox",
        "Absence-of-errors fallacy"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Defect clustering states that a small number of modules usually contain most of the defects found, or are responsible for most operational failures."
    },
    {
      "id": "q3",
      "text": "A team keeps reusing the exact same set of regression tests release after release. Over time these tests stop finding new defects, even though the software still contains defects. Which principle explains this?",
      "choices": [
        "Defect clustering",
        "Early testing",
        "The pesticide paradox",
        "Testing is context dependent"
      ],
      "correctIndices": [
        2
      ],
      "explanation": "The pesticide paradox states that repeatedly running the same tests eventually stops finding new defects, so tests must be regularly reviewed and updated."
    },
    {
      "id": "q4",
      "text": "Which of the following is the most accurate description of the relationship between an error, a defect, and a failure?",
      "choices": [
        "A failure in production always indicates a mistake made by a tester",
        "An error (human mistake) can lead to a defect (fault) in the code, which may cause a failure when the defective code is executed",
        "A defect is always caused by incorrect requirements, never by coding mistakes",
        "A failure is a static property of the code that exists whether or not the code is executed"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "A human error can introduce a defect into a work product; when the code containing the defect is executed, it may produce a failure (an observable deviation from expected behavior)."
    },
    {
      "id": "q5",
      "text": "Why is it recommended to involve testers early during requirements review, rather than waiting until code is written?",
      "choices": [
        "So testers can approve the requirements document before anyone else reads it",
        "Because finding and fixing defects earlier in the lifecycle is typically cheaper than finding them after release",
        "Because early involvement removes the need for any later test execution",
        "Because requirements reviews are a legal requirement in every project"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "The cost of fixing a defect generally increases the later it is found in the lifecycle, so early testing activities such as reviewing requirements help reduce overall cost and risk."
    },
    {
      "id": "q6",
      "text": "A project manager says: \"We ran 500 test cases and found zero defects, therefore the software is ready to ship.\" What testing principle is this statement most likely ignoring?",
      "choices": [
        "Early testing",
        "Absence-of-errors fallacy",
        "Defect clustering",
        "The pesticide paradox"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "The absence-of-errors fallacy reminds us that finding no defects does not guarantee the system is fit for use; it may still fail to meet user needs or requirements."
    },
    {
      "id": "q7",
      "text": "Which statement about the psychology of testing is most accurate?",
      "choices": [
        "Developers and testers should never communicate directly about defects found",
        "A tester's goal to find defects can be perceived as criticism by the author of the work product, so communication skills and tact are important",
        "Testers should always report defects anonymously to avoid conflict",
        "Only independent external testers can ever find defects effectively"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Because finding defects can be seen as criticism of the work rather than the product, testers need good interpersonal and communication skills to report issues constructively."
    },
    {
      "id": "q8",
      "text": "In an iterative development lifecycle, how does test levels typically differ from a purely sequential (e.g., V-model) lifecycle?",
      "choices": [
        "Testing is performed only once, at the very end of the entire project",
        "Each iteration typically includes its own mini test levels (e.g., component and integration testing) for the features built in that iteration",
        "Test levels are entirely skipped in iterative models",
        "Only acceptance testing is performed in each iteration"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "In iterative lifecycles, each short iteration usually includes its own component, integration, and sometimes system testing for the increment of functionality delivered."
    },
    {
      "id": "q9",
      "text": "Which of the following is a typical entry criterion for component testing?",
      "choices": [
        "User acceptance sign-off has been obtained",
        "The component's code has been reviewed (or static analysis performed) and compiles successfully",
        "The production environment has been fully configured",
        "All system test cases have passed"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Component testing typically begins once the code under test is complete, compiles, and has passed static checks such as code review or static analysis."
    },
    {
      "id": "q10",
      "text": "A test basis document for acceptance testing of a new online banking feature would most likely include which of the following?",
      "choices": [
        "Low-level design documents describing internal class structures",
        "Business requirements and user stories describing expected business workflows",
        "Unit-level pseudocode for each function",
        "The source code line-coverage report from component testing"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Acceptance testing is primarily based on business requirements, user stories, and use cases that describe expected user and business workflows."
    },
    {
      "id": "q11",
      "text": "Which of the following best distinguishes functional testing from non-functional testing?",
      "choices": [
        "Functional testing evaluates what the system does; non-functional testing evaluates how well the system performs characteristics like usability or performance",
        "Functional testing is only performed by developers, non-functional testing only by independent testers",
        "Non-functional testing can only be performed after release to production",
        "Functional testing always uses white-box techniques while non-functional testing always uses black-box techniques"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Functional testing addresses what a system does (its features and functions), while non-functional testing addresses quality characteristics such as performance, usability, or reliability."
    },
    {
      "id": "q12",
      "text": "Confirmation testing (re-testing) differs from regression testing in that:",
      "choices": [
        "Confirmation testing checks that a previously failed test case now passes after a defect fix; regression testing checks that unchanged areas still work correctly after a change",
        "Confirmation testing is always automated, while regression testing is always manual",
        "Regression testing is only performed once per project, while confirmation testing is repeated continuously",
        "Confirmation testing and regression testing are two names for the exact same activity with no difference"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Confirmation testing verifies that a specific defect fix works as intended, while regression testing verifies that the fix (or other change) has not adversely affected other previously working functionality."
    },
    {
      "id": "q13",
      "text": "Which of the following defects is most likely to be found through static testing (e.g., a requirements review) rather than dynamic testing?",
      "choices": [
        "A race condition that only occurs under heavy concurrent load in production",
        "An ambiguous requirement statement that two developers could reasonably interpret differently",
        "A memory leak that appears only after 48 hours of continuous execution",
        "An incorrect calculation that only occurs with a specific boundary input value"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Static testing techniques such as reviews can detect ambiguities, inconsistencies, and other defects in requirements documents before any code is executed."
    },
    {
      "id": "q14",
      "text": "In a formal review process, what is the primary purpose of the 'review meeting' phase?",
      "choices": [
        "To write the requirements document from scratch",
        "To discuss the logged defects/anomalies found during individual checking, and decide on each one together with the author",
        "To execute automated regression tests against the reviewed document",
        "To compile the final release notes for production deployment"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "The review meeting is where participants discuss the defects found during individual preparation/checking and agree on the outcome for each one (e.g., confirmed defect, no defect, further investigation needed)."
    },
    {
      "id": "q15",
      "text": "Which role in a formal review is primarily responsible for organizing the review, scheduling it, and checking the entry/exit criteria?",
      "choices": [
        "Author",
        "Moderator/facilitator",
        "Scribe",
        "Reviewer"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "The moderator (facilitator) leads and organizes the review process, including scheduling, running the meeting, and ensuring entry/exit criteria are respected."
    },
    {
      "id": "q16",
      "text": "What is the main benefit of using a checklist during a formal code review?",
      "choices": [
        "It guarantees that all defects in the code will be found",
        "It helps reviewers systematically focus on common defect types and typical mistakes, improving consistency and coverage of the review",
        "It eliminates the need for a review meeting",
        "It replaces the need for any dynamic testing after the review"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Checklists guide reviewers toward known categories of defects and typical mistakes, helping to make the review more systematic, consistent, and effective, though they do not guarantee finding every defect."
    },
    {
      "id": "q17",
      "text": "A field accepts an integer number of tickets between 1 and 10 inclusive. Using equivalence partitioning, which set of test values best represents three distinct partitions for this field?",
      "choices": [
        "1, 5, 10",
        "-5, 15, 100",
        "0, 11, 20",
        "-1, 0, 11"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Equivalence partitioning for a valid range 1-10 identifies at least one value from the valid partition (e.g., 1, 5, or 10) plus invalid partitions below and above the range; option A samples representative valid values within the single valid partition."
    },
    {
      "id": "q18",
      "text": "For the same ticket field (valid range 1 to 10 inclusive), which pair of values represents a classic boundary value analysis test using the two-value (min/min-1, max/max+1) approach for the lower boundary?",
      "choices": [
        "0 and 1",
        "1 and 10",
        "5 and 6",
        "10 and 11"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Two-value boundary value analysis at the lower boundary examines the value just below the valid range (0, invalid) and the minimum valid value itself (1, valid)."
    },
    {
      "id": "q19",
      "text": "A decision table is being built for a discount rule: condition 1 = \"Loyalty member?\" (Y/N), condition 2 = \"Order over $100?\" (Y/N). How many distinct condition combinations (columns) does a full decision table need before any combining of equivalent rules?",
      "choices": [
        "2",
        "3",
        "4",
        "8"
      ],
      "correctIndices": [
        2
      ],
      "explanation": "With two binary conditions, a full decision table has 2^2 = 4 combinations of condition values."
    },
    {
      "id": "q20",
      "text": "A vending machine's state transition diagram has states Idle, CoinInserted, and Dispensing. From Idle, inserting a coin moves to CoinInserted; pressing \"select\" from CoinInserted moves to Dispensing; after dispensing it returns to Idle. Which test is a 0-switch test (a single valid transition)?",
      "choices": [
        "Idle -> CoinInserted -> Dispensing -> Idle",
        "Idle -> CoinInserted (insert coin)",
        "Pressing \"select\" while in Idle with no coin inserted",
        "Dispensing -> CoinInserted (an invalid transition)"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "A 0-switch test covers a single valid transition between two states, such as Idle to CoinInserted triggered by inserting a coin."
    },
    {
      "id": "q21",
      "text": "Which statement about statement coverage is correct?",
      "choices": [
        "100% statement coverage guarantees that every decision outcome (true/false branch) has been exercised",
        "100% statement coverage means every executable statement in the code has been executed at least once by the test suite",
        "Statement coverage can only be measured using black-box test design techniques",
        "Statement coverage is a non-functional quality characteristic"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Statement coverage measures the percentage of executable statements that have been exercised by a test suite at least once; it does not guarantee that every branch/decision outcome was tested."
    },
    {
      "id": "q22",
      "text": "Consider the pseudocode: `IF (age >= 18) THEN print(\"adult\") ELSE print(\"minor\")`. To achieve 100% decision coverage, how many test cases are minimally required and why?",
      "choices": [
        "One test case, because statement coverage already covers decisions",
        "Two test cases: one where age >= 18 is true and one where it is false, so both branches execute",
        "Four test cases, one per equivalence partition of age",
        "Zero test cases, since decision coverage applies only to loops"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Decision coverage requires each decision outcome (true and false) to be exercised at least once, so one test with age>=18 true and one with it false are the minimum needed."
    },
    {
      "id": "q23",
      "text": "Which of the following best describes error guessing as a test design technique?",
      "choices": [
        "A formal technique that derives test cases systematically from a decision table",
        "An experience-based technique in which testers use their knowledge, intuition, and experience of typical defects to anticipate where failures might occur",
        "A technique that relies exclusively on automated static analysis tools",
        "A technique that can only be applied after all other test design techniques have failed to find defects"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Error guessing is an experience-based technique where testers use knowledge of common mistakes, typical defects, and past experience to identify likely problem areas and design tests accordingly."
    },
    {
      "id": "q24",
      "text": "Which of the following is a key characteristic of exploratory testing?",
      "choices": [
        "Test cases must be fully scripted and approved before any test execution begins",
        "Test design, execution, logging, and learning happen simultaneously, guided by the tester's ongoing discoveries",
        "It cannot be used alongside scripted testing in the same project",
        "It is only applicable to non-functional performance testing"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Exploratory testing is characterized by simultaneous learning, test design, and test execution, with testers using what they learn to inform further testing in real time."
    },
    {
      "id": "q25",
      "text": "An online form has a \"discount code\" text field that accepts between 4 and 8 characters. Using boundary value analysis with the three-value approach (min-1, min, min+1 / max-1, max, max+1), which pair below tests the upper boundary?",
      "choices": [
        "3 and 4 characters",
        "7, 8, and 9 characters",
        "4 and 8 characters only",
        "0 and 100 characters"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "The three-value BVA approach at the upper boundary examines one value below the max (7), the max itself (8), and one value above the max (9)."
    },
    {
      "id": "q26",
      "text": "Which of the following black-box techniques is most appropriate for deriving test cases for a feature that applies several independent business rules in combination, each rule having only Yes/No outcomes, to decide a final action?",
      "choices": [
        "Boundary value analysis",
        "Decision table testing",
        "Statement coverage",
        "State transition testing"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Decision table testing is well suited to combinations of conditions (business rules) and their resulting actions, systematically covering combinations of Yes/No conditions."
    },
    {
      "id": "q27",
      "text": "In state transition testing, what is the primary purpose of designing a test for an invalid transition (e.g., attempting an action that is not allowed from the current state)?",
      "choices": [
        "To verify the system correctly rejects or handles the attempted transition rather than allowing it",
        "To measure statement coverage of the state machine implementation",
        "To calculate the number of valid states in the system",
        "To replace the need for equivalence partitioning"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Tests for invalid transitions check that the system properly guards against transitions that should not be allowed from a given state, verifying correct error handling."
    },
    {
      "id": "q28",
      "text": "Equivalence partitioning is based on the idea that:",
      "choices": [
        "Every single input value must be tested individually for full confidence",
        "Inputs (or outputs) can be divided into groups that are expected to be treated the same way by the system, so testing one representative value from each group is sufficient",
        "Only boundary values need ever be tested, interior values are irrelevant",
        "It can only be applied to numeric input fields"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Equivalence partitioning assumes that all values within a partition should be processed in the same way, so testing one representative value from each partition provides reasonable confidence without exhaustive testing."
    },
    {
      "id": "q29",
      "text": "A tester designs tests covering every possible path through a small function with two nested IF statements, including all combinations of condition outcomes. Compared to decision coverage, this approach provides:",
      "choices": [
        "Weaker coverage, since it tests fewer combinations",
        "The same coverage exactly, no stronger and no weaker",
        "Stronger coverage, since it addresses combinations of multiple decision outcomes rather than each decision in isolation",
        "No meaningful coverage at all"
      ],
      "correctIndices": [
        2
      ],
      "explanation": "Testing all combinations of multiple nested conditions (sometimes approximated by multiple condition coverage) is generally stronger than decision coverage, which only requires each individual decision to take both true and false outcomes at least once."
    },
    {
      "id": "q30",
      "text": "In risk-based testing, what is typically used to help decide how much testing effort to allocate to a particular feature?",
      "choices": [
        "The alphabetical order of feature names",
        "The combination of the likelihood of a defect occurring in that feature and the impact if it fails",
        "The number of lines of code in the feature, regardless of its importance",
        "The personal preference of the lead developer"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Risk-based testing prioritizes test effort based on the level of risk, typically calculated from the likelihood of occurrence (e.g., complexity, defect history) and the impact (consequences) of failure."
    },
    {
      "id": "q31",
      "text": "Which of the following is a typical exit criterion for a test level such as system testing?",
      "choices": [
        "All planned tests have been run, and the agreed percentage of coverage and acceptable defect levels have been achieved",
        "The test manager personally approves of the color scheme of the test report",
        "At least one tester has had lunch during the test cycle",
        "The project sponsor has read every individual test case"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Typical exit criteria include completion of planned tests, achieving a target level of coverage, and the number/severity of outstanding defects being within an agreed acceptable threshold."
    },
    {
      "id": "q32",
      "text": "A defect report should typically include which of the following to be most useful to developers?",
      "choices": [
        "Only the defect ID and nothing else",
        "Steps to reproduce, expected vs. actual results, severity/priority, and environment information",
        "The tester's personal opinion about the developer's competence",
        "A guess about which line of code is wrong, without any supporting evidence"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "A good defect report includes enough information for someone to understand and reproduce the problem, such as reproduction steps, expected versus actual results, severity, priority, and environment details."
    },
    {
      "id": "q33",
      "text": "What is the difference between defect severity and defect priority?",
      "choices": [
        "They are identical concepts and can be used interchangeably",
        "Severity describes the impact of the defect on the system/business; priority describes the urgency/order in which the defect should be fixed",
        "Priority is set only by testers, severity only by end users",
        "Severity is always higher than priority on a numeric scale"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Severity reflects the degree of impact a defect has on the system or business, while priority reflects how urgently it should be addressed relative to other work, and the two don't always correlate directly."
    },
    {
      "id": "q34",
      "text": "Which of the following best describes the purpose of a test plan?",
      "choices": [
        "To describe the scope, approach, resources, and schedule of intended testing activities for a test project or level",
        "To record every individual defect found during test execution",
        "To replace the need for a requirements specification",
        "To serve only as a historical record after testing has finished"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "A test plan documents the scope, approach, resources, and schedule of testing activities, and is typically produced before test execution begins."
    },
    {
      "id": "q35",
      "text": "In test monitoring and control, which metric would most directly help a test manager judge whether testing is on schedule?",
      "choices": [
        "The number of test cases executed/passed/failed against the planned total, over time",
        "The number of coffee breaks taken by the test team",
        "The size of the test manager's office",
        "The number of fonts used in the test plan document"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Test progress monitoring typically tracks metrics such as the percentage of planned tests executed, passed, and failed over time, to compare actual progress against the plan."
    },
    {
      "id": "q36",
      "text": "A company decides to use a dedicated team of testers, organizationally separate from the development team, to perform system testing. Which benefit is most associated with this level of test independence?",
      "choices": [
        "Independent testers are always faster at writing code than developers",
        "Independent testers may be more effective at finding defects because they are not influenced by the author's assumptions about the design and implementation",
        "Independence guarantees that zero defects will remain after testing",
        "Independence removes the need for any communication between developers and testers"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Independent testers often identify different defects than the authors because they are not biased by the assumptions made during design and implementation, which can increase defect-finding effectiveness."
    },
    {
      "id": "q37",
      "text": "Which of the following is an example of a project risk (as opposed to a product risk)?",
      "choices": [
        "The payment processing module might calculate totals incorrectly",
        "A key tester resigns mid-project, leaving a skills gap on the test team",
        "The application might be too slow under peak load",
        "The user interface might be difficult for new users to navigate"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Project risks relate to the overall management and execution of the project (e.g., staffing, schedule, organizational issues), whereas the other options describe product risks related to the quality of the software itself."
    },
    {
      "id": "q38",
      "text": "When estimating test effort using a metrics-based approach, a test manager might primarily rely on:",
      "choices": [
        "Historical data from similar past projects, such as effort spent per test case or defect found",
        "A random guess made the morning of the project kickoff",
        "The number of social media followers of the project sponsor",
        "The color of the project logo"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Metrics-based estimation uses historical data, such as past effort, defect counts, or productivity rates from comparable projects, to estimate the effort needed for current test activities."
    },
    {
      "id": "q39",
      "text": "What is a key potential benefit of introducing a test management tool into a testing process?",
      "choices": [
        "It guarantees the complete elimination of all manual testing effort",
        "It can help organize test cases, track execution status, and support traceability between requirements and tests",
        "It automatically writes all test cases without any tester input",
        "It replaces the need for a test strategy or test plan entirely"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Test management tools help organize, track, and report on testing activities, including traceability between requirements, test cases, and defects, but they do not eliminate the need for tester input or planning."
    },
    {
      "id": "q40",
      "text": "Which of the following is a common risk when introducing a new test automation tool into an organization?",
      "choices": [
        "The tool will certainly reduce testing costs to zero within the first week",
        "Unrealistic expectations about what the tool can achieve, and underestimating the effort needed for setup, scripting, and maintenance",
        "Test automation tools cannot be used for regression testing",
        "Automation tools eliminate the need for any test strategy"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "A common risk of tool introduction is having unrealistic expectations of benefits (e.g., full defect detection or instant ROI) while underestimating the initial and ongoing effort for setup and maintenance of automated tests."
    }
  ]
};
