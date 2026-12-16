/** Mock Exam 3 — 40 original questions, ISTQB CTFL v4.0.1 style. */
window.CTFL_EXAM3 = {
  "id": "exam3",
  "title": "Mock Exam 3",
  "timeLimitMinutes": 65,
  "passPercent": 65,
  "questions": [
    {
      "id": "q1",
      "text": "Which of the following best illustrates the principle that testing is context dependent?",
      "choices": [
        "Every project, regardless of domain, must use exactly 50% manual and 50% automated testing",
        "A testing approach appropriate for a simple marketing website would likely be insufficient for a safety-critical aircraft control system",
        "All software must be tested using only exploratory techniques",
        "Testing effort should always be identical across all projects within the same company"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Testing is context dependent: the rigor, techniques, and documentation needed differ based on the domain, risk, and regulatory requirements of the system under test, such as an aircraft control system versus a simple website."
    },
    {
      "id": "q2",
      "text": "A team found many defects clustered in the payment module during testing, consistent with it also having the highest number of production incidents historically. This best illustrates:",
      "choices": [
        "The pesticide paradox",
        "Defect clustering",
        "Absence-of-errors fallacy",
        "Early testing"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Defect clustering describes the common observation that a small number of modules usually contain most of the defects or cause most operational failures."
    },
    {
      "id": "q3",
      "text": "Why should test cases be periodically reviewed and revised, even if they still technically run and pass?",
      "choices": [
        "To avoid the pesticide paradox, where unchanged tests become less effective at finding new defects over time",
        "Because test cases automatically expire after 30 days",
        "Because regulations require tests to be rewritten weekly regardless of content",
        "Because defect clustering means all tests must be deleted periodically"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "The pesticide paradox explains why reusing the same tests repeatedly becomes less effective at finding new defects, so tests need to be reviewed and varied over time."
    },
    {
      "id": "q4",
      "text": "Which statement best captures the relationship between quality assurance and quality control in the context of testing?",
      "choices": [
        "Quality assurance and quality control are exactly the same activity performed by the same people",
        "Quality assurance focuses on improving processes to prevent defects, while quality control (including testing) focuses on evaluating specific products for defects",
        "Quality control only applies before coding begins",
        "Quality assurance cannot involve testers in any capacity"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Quality assurance is concerned with process improvement to prevent defects, whereas quality control activities like testing focus on evaluating actual products to detect defects."
    },
    {
      "id": "q5",
      "text": "A regression defect is best described as:",
      "choices": [
        "A defect in a brand-new feature that has never worked before",
        "A defect that causes previously working functionality to stop working correctly after a change was made elsewhere in the system",
        "A requirement that was never implemented",
        "A cosmetic typo in a user manual"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "A regression defect occurs when a change (e.g., a fix or new feature) unintentionally breaks functionality that previously worked correctly."
    },
    {
      "id": "q6",
      "text": "Which of the following best explains why early test planning (even before code exists) is beneficial?",
      "choices": [
        "It allows test environments, data, and approach to be prepared in advance, and can also help uncover defects in requirements before coding starts",
        "It guarantees the project will never be late",
        "It eliminates the need for a test basis",
        "It is required only for non-functional testing"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Early test planning allows adequate time to prepare test environments, data, and strategy, and reviewing the test basis early can surface defects in requirements before they propagate into code."
    },
    {
      "id": "q7",
      "text": "When a tester identifies a defect, which communication approach best supports a collaborative relationship with the development team?",
      "choices": [
        "Describing the specific observed behavior objectively, with evidence, rather than making it personal",
        "Publicly blaming the individual developer in a team-wide channel",
        "Withholding details about how to reproduce the issue",
        "Assuming malicious intent on the part of the developer"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Good practice is to describe the issue factually and objectively with supporting evidence (e.g., steps to reproduce), which helps maintain a collaborative, non-confrontational relationship between testers and developers."
    },
    {
      "id": "q8",
      "text": "Which test level typically focuses on testing the smallest testable parts of software (e.g., individual functions, classes, or modules) in isolation, often by the developers themselves?",
      "choices": [
        "Component (unit) testing",
        "System testing",
        "Acceptance testing",
        "Operational acceptance testing"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Component testing (unit testing) focuses on the smallest testable pieces of code, typically performed in isolation by developers, often using stubs or drivers to isolate dependencies."
    },
    {
      "id": "q9",
      "text": "Which of the following is most representative of operational acceptance testing (OAT)?",
      "choices": [
        "Verifying business workflows match user stories",
        "Verifying backup and restore procedures, disaster recovery, and system administration tasks work as expected in a production-like environment",
        "Verifying individual functions return correct values for given inputs",
        "Reviewing a requirements document for ambiguity"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Operational acceptance testing focuses on operational aspects of the system, such as backup/restore, maintainability, disaster recovery, and system administration, typically performed by operations staff."
    },
    {
      "id": "q10",
      "text": "In an iterative/incremental lifecycle such as Scrum, when would system testing activities for a given increment of functionality most typically occur?",
      "choices": [
        "Only once, at the very end of the entire multi-year program",
        "Within or shortly after each iteration/sprint, as the increment of functionality is completed",
        "Before any code for that increment has been written",
        "System testing is never performed in iterative lifecycles"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "In iterative lifecycles, testing (including system-level testing of the increment) is typically performed within or close to each iteration, rather than being deferred to the very end of the project."
    },
    {
      "id": "q11",
      "text": "Which of the following is an example of non-functional testing?",
      "choices": [
        "Verifying that a search feature returns the correct matching records for a given keyword",
        "Verifying that the user interface remains usable and intuitive for first-time users (usability testing)",
        "Verifying that an order confirmation email is sent after checkout",
        "Verifying that a discount is applied correctly for members"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Usability testing evaluates how easy and intuitive a system is to use, which is a non-functional quality characteristic, unlike the other options which check specific functional behaviors."
    },
    {
      "id": "q12",
      "text": "Which statement about the test basis for different test levels is correct?",
      "choices": [
        "Component testing is typically based on detailed design and code, while acceptance testing is typically based on business requirements and use cases",
        "All test levels must use exactly the same test basis documents",
        "System testing cannot have any defined test basis",
        "Acceptance testing is always based solely on source code"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Different test levels typically draw on different test bases appropriate to their scope: component testing often uses low-level design/code, while acceptance testing often uses business requirements, use cases, and user stories."
    },
    {
      "id": "q13",
      "text": "Which of the following defects would most likely be caught during a requirements review (a static testing activity) rather than only during later dynamic testing?",
      "choices": [
        "A requirement stating a response time must be \"fast\" without any measurable, testable criteria",
        "A null pointer exception that occurs only under a rare timing condition in production",
        "A UI rendering glitch visible only on a specific browser version",
        "A database deadlock that occurs only under extremely high concurrent load"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Reviews are effective at catching issues in requirements such as vague, untestable statements (e.g., \"fast\" without measurable criteria), long before any code exists to test dynamically."
    },
    {
      "id": "q14",
      "text": "In a formal review, what is the purpose of defining entry and exit criteria?",
      "choices": [
        "To ensure the review starts only when the work product is ready, and ends only once planned objectives have been met, helping maintain review quality and consistency",
        "To guarantee no defects will ever be found during the review",
        "To replace the need for a moderator",
        "To determine the salary of the review participants"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Entry and exit criteria help ensure a review is performed on a work product that is sufficiently ready, and that the review concludes only once its objectives (e.g., all items addressed) have been achieved, supporting a consistent and effective process."
    },
    {
      "id": "q15",
      "text": "Static analysis tools are particularly useful for identifying which kind of issue without executing the code?",
      "choices": [
        "Deviations from coding standards, and certain structural issues like unreachable code or overly complex control flow",
        "Whether users find the interface pleasant to look at",
        "Whether the hosting server has sufficient disk space",
        "Whether the marketing copy on the homepage is grammatically correct"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Static analysis tools examine source code structure and syntax to flag issues such as coding standard violations, unreachable code, or excessive cyclomatic complexity, all without running the program."
    },
    {
      "id": "q16",
      "text": "Which type of review is typically the most formal, following a defined process with roles, entry/exit criteria, and a documented process, and is often used for critical documents?",
      "choices": [
        "Informal review",
        "Walkthrough",
        "Technical review",
        "Inspection"
      ],
      "correctIndices": [
        3
      ],
      "explanation": "An inspection is generally the most formal type of review, with defined roles, documented entry/exit criteria, metrics collection, and a structured process, often reserved for critical work products."
    },
    {
      "id": "q17",
      "text": "A subscription plan field accepts whole numbers of months from 1 to 24. Using equivalence partitioning, which set best covers the three logical partitions (below range, within range, above range)?",
      "choices": [
        "0, 12, 25",
        "1, 24, 25",
        "-5, -10, -15",
        "1, 2, 3"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "0 represents the invalid partition below the range, 12 represents a value within the valid partition, and 25 represents the invalid partition above the range, together covering all three logical partitions."
    },
    {
      "id": "q18",
      "text": "For the same subscription field (valid range 1 to 24 months), applying the three-value boundary value analysis approach to the lower boundary would test which values?",
      "choices": [
        "0, 1, and 2",
        "23, 24, and 25",
        "1 and 24 only",
        "-1 and 0 only"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "The three-value BVA approach for the lower boundary tests one value below the minimum (0), the minimum itself (1), and one value above the minimum (2)."
    },
    {
      "id": "q19",
      "text": "A car rental pricing rule depends on: condition 1 = \"Customer is a member?\" (Y/N), condition 2 = \"Rental duration over 7 days?\" (Y/N), condition 3 = \"Vehicle is premium class?\" (Y/N). How many columns would a full (non-collapsed) decision table contain for these three independent Boolean conditions?",
      "choices": [
        "3",
        "6",
        "8",
        "9"
      ],
      "correctIndices": [
        2
      ],
      "explanation": "With three independent binary conditions, a full decision table requires 2^3 = 8 columns to represent every possible combination."
    },
    {
      "id": "q20",
      "text": "A user account has states: LoggedOut, LoggedIn, Locked. A valid transition is LoggedOut -> LoggedIn (correct credentials); LoggedIn -> Locked occurs after 3 consecutive failed re-authentication attempts within a session; Locked -> LoggedOut occurs after an admin reset. A test that goes LoggedOut -> LoggedIn -> Locked -> LoggedOut, verifying each transition individually, is an example of:",
      "choices": [
        "A single 0-switch transition test only",
        "A series of 0-switch (single valid transition) tests chained together to form a path through the state model",
        "An invalid transition test",
        "A test unrelated to state transition testing"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "This test exercises a sequence of individual valid transitions (each a 0-switch) chained together, forming a longer path through the state model while still fundamentally covering single valid transitions."
    },
    {
      "id": "q21",
      "text": "Which of the following is true regarding the relationship between statement coverage and decision coverage?",
      "choices": [
        "100% decision coverage guarantees 100% statement coverage, but the reverse is not necessarily true",
        "100% statement coverage always guarantees 100% decision coverage",
        "The two coverage types are unrelated and neither implies the other",
        "Decision coverage can be measured only through manual inspection, never with tooling"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Achieving 100% decision coverage requires every statement to be reached via some decision outcome, so it implies 100% statement coverage; however, full statement coverage does not guarantee that every decision outcome (true and false) was exercised."
    },
    {
      "id": "q22",
      "text": "Consider: `IF (x > 0 AND y > 0) THEN print(\"Q1\")`. To achieve 100% decision coverage (treating the whole condition as one decision) for this single IF statement, what is the minimum number of test cases needed?",
      "choices": [
        "One test case is enough, since statement coverage is identical to decision coverage here",
        "Two test cases: one making the overall decision true (e.g., x=1, y=1) and one making it false (e.g., x=-1, y=1), so both outcomes of the decision are exercised",
        "Four test cases are mandatory, covering all combinations of x and y signs",
        "Decision coverage cannot be applied to compound (AND) conditions"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Decision coverage requires the overall decision outcome to be true at least once and false at least once; here, one case making the AND condition true and one making it false suffice, even though this does not test every individual condition combination (which would be multiple condition coverage)."
    },
    {
      "id": "q23",
      "text": "A tester, recalling that past releases often had defects when a form was submitted with only whitespace characters in a \"required\" text field, deliberately tests this scenario in the new release. This is an example of:",
      "choices": [
        "Decision table testing",
        "Error guessing informed by experience with typical defects",
        "Statement coverage measurement",
        "State transition testing"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Using knowledge of commonly occurring defect types (such as whitespace-only input bypassing required-field validation) to anticipate and test for similar issues is a hallmark of error guessing."
    },
    {
      "id": "q24",
      "text": "Which statement best describes the value of exploratory testing when requirements documentation is incomplete or outdated?",
      "choices": [
        "Exploratory testing becomes impossible without complete documentation",
        "Exploratory testing allows testers to use their own understanding, intuition, and ongoing learning about the system to design and execute tests on the fly, which is valuable when formal documentation is lacking",
        "Exploratory testing can only be performed by business analysts, never by testers",
        "Exploratory testing requires a fully scripted test case for every scenario in advance"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Exploratory testing's simultaneous design-execution-learning approach makes it particularly valuable when formal, detailed documentation is sparse, outdated, or unavailable."
    },
    {
      "id": "q25",
      "text": "An age verification field for an age-restricted purchase requires the user to be between 18 and 65 inclusive. Using the two-value BVA approach, which pair tests the upper boundary?",
      "choices": [
        "17 and 18",
        "64 and 65",
        "65 and 66",
        "18 and 65"
      ],
      "correctIndices": [
        2
      ],
      "explanation": "The two-value BVA approach at the upper boundary tests the maximum valid value itself (65) and the value just above it (66, invalid)."
    },
    {
      "id": "q26",
      "text": "Which scenario would most appropriately be tested using state transition testing rather than decision table testing?",
      "choices": [
        "A discount engine combining three independent Yes/No business rules to determine a discount percentage",
        "A document approval workflow where a document can move between Draft, Submitted, Approved, and Archived, with specific rules about which transitions are permitted from each state",
        "A tax calculation that depends on income bracket and filing status combinations",
        "A shipping cost calculation based on combinations of weight range and destination zone"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "A workflow defined by a set of states and permitted transitions between them is the classic scenario for state transition testing, unlike the other options which involve combining independent conditions, better suited to decision tables."
    },
    {
      "id": "q27",
      "text": "Which of the following best describes a key limitation of equivalence partitioning on its own, without combining it with boundary value analysis?",
      "choices": [
        "It cannot be applied to numeric fields at all",
        "It may miss defects that specifically occur at or near the edges of a partition, since it typically tests values from the middle of a partition",
        "It always requires more test cases than exhaustive testing",
        "It can only be used for non-functional testing"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Equivalence partitioning alone often selects representative (e.g., middle-of-partition) values, which may not reveal defects that specifically occur at partition boundaries; combining it with boundary value analysis addresses this gap."
    },
    {
      "id": "q28",
      "text": "In decision table testing, what does \"collapsing\" or combining rules (columns) typically involve?",
      "choices": [
        "Deleting the entire decision table and starting over with no conditions",
        "Merging columns where a particular condition's value does not affect the resulting action, often shown using a \"don't care\" marker",
        "Adding more conditions to make the table larger",
        "Randomly removing test cases without justification"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Collapsing rules involves identifying that certain conditions have no effect on the outcome for specific combinations and merging those columns, often denoted with a \"don't care\" (e.g., \"-\") value, to reduce the table size without losing test coverage."
    },
    {
      "id": "q29",
      "text": "Which of the following best illustrates the application of boundary value analysis to an output rather than an input?",
      "choices": [
        "Designing tests to trigger the minimum and maximum possible calculated shipping cost the system can produce",
        "Testing only input fields and ignoring all outputs",
        "Running the exact same test twice to check for flakiness",
        "Reviewing a requirements document for spelling errors"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Boundary value analysis can be applied to outputs by designing tests intended to produce the smallest and largest values a calculation or system can output, not just by varying inputs directly."
    },
    {
      "id": "q30",
      "text": "In risk-based testing, after identifying and assessing product risks, what is typically done next to guide the test approach?",
      "choices": [
        "All risks are ignored since testing cannot address risk",
        "Test effort and priority are allocated according to the level of risk, so higher-risk areas typically receive more thorough or earlier testing",
        "Only the lowest-risk features are tested first and highest-risk features are skipped entirely",
        "Risk levels are assigned randomly with no connection to testing activities"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Risk-based testing uses the assessed level of risk (likelihood x impact) to prioritize and allocate test effort, generally focusing more testing on higher-risk areas earlier in the schedule."
    },
    {
      "id": "q31",
      "text": "A test manager sees that defect discovery has dropped sharply while test execution progress has stalled at 60% complete, well behind schedule. Which combination of test control actions would be most appropriate?",
      "choices": [
        "Do nothing and wait for the project to end naturally",
        "Investigate the cause (e.g., blocked tests, environment issues), and consider re-prioritizing remaining tests by risk or adjusting resources/schedule",
        "Immediately stop all testing and declare the product ready for release",
        "Delete the test logs so stakeholders cannot see the delay"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Effective test control involves investigating the root cause of deviations from the plan and taking corrective actions, such as re-prioritizing by risk or adjusting resources and schedule, to address the issue."
    },
    {
      "id": "q32",
      "text": "Which of the following best distinguishes defect severity from defect priority in defect management?",
      "choices": [
        "Severity reflects how much the defect impacts the system's functionality or business operations; priority reflects how urgently the defect should be resolved relative to other work",
        "Severity and priority are always assigned by the same formula and will always match",
        "Priority can only be set by the original developer who introduced the defect",
        "Severity is a measure of how long a defect took to find"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Severity measures the degree of impact a defect has, while priority measures the urgency of fixing it relative to other issues; these can differ, for example a high-severity defect in a rarely used feature might have lower priority."
    },
    {
      "id": "q33",
      "text": "Which of the following best describes the typical content and purpose of a test plan, according to common testing practice?",
      "choices": [
        "It documents the scope, objectives, approach, resources, schedule, and risks associated with a specific set of testing activities",
        "It contains only the final pass/fail results of test execution",
        "It is written only after the software has already been released to production",
        "It replaces the need for any test design techniques"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "A test plan is a planning document describing the scope, objectives, approach, resources, schedule, and risks for the testing to be performed, typically created before test execution begins."
    },
    {
      "id": "q34",
      "text": "Which estimation technique involves using data such as average effort per test case or defects found per hour from previous, similar projects to estimate current test effort?",
      "choices": [
        "Metrics-based (historical data) estimation",
        "Guessing based on gut feeling with no supporting data",
        "Asking only the project sponsor for a number with no analysis",
        "Flipping a coin to decide the estimate"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Metrics-based estimation relies on quantifiable historical data (e.g., effort per test case, defects per hour) from past, comparable projects to produce an estimate for current test activities."
    },
    {
      "id": "q35",
      "text": "Which of the following activities would typically fall under the responsibility of a test manager rather than an individual tester?",
      "choices": [
        "Executing an individual test case and recording pass/fail results",
        "Monitoring overall test progress across the team and reporting status to stakeholders",
        "Writing a single boundary value test for one input field",
        "Logging one specific defect found during exploratory testing"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "A test manager typically oversees planning, monitoring, and reporting of testing activities across the team, whereas executing individual test cases or logging individual defects is usually performed by testers."
    },
    {
      "id": "q36",
      "text": "Why is independence of testing (e.g., a tester testing code they did not write) often considered beneficial, despite potential downsides like reduced domain/implementation knowledge?",
      "choices": [
        "Independent testers write code faster than the original developers",
        "Independent testers are less likely to share the same assumptions or blind spots as the original author, which can help uncover different defects",
        "Independence guarantees that all defects, including every edge case, will be found",
        "Independent testers never need to communicate with developers"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Independent testers are not subject to the same assumptions and biases as the original author, often enabling them to find different types of defects, even though they may need extra time to learn the system."
    },
    {
      "id": "q37",
      "text": "Which of the following would be considered a project risk rather than a product risk?",
      "choices": [
        "The checkout feature might fail to process payments correctly under certain conditions",
        "The test environment required for system testing may not be available on time due to infrastructure delays",
        "The reporting module might produce incorrect totals in edge cases",
        "The mobile app might crash on certain older device models"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Project risks concern the organization and execution of the project itself, such as environment or resource availability, while the other options describe product risks tied to the quality of the software."
    },
    {
      "id": "q38",
      "text": "Which of the following best describes a benefit of a defect management tool as part of the overall test tooling landscape?",
      "choices": [
        "It can help track the lifecycle of defects from logging through resolution and verification, supporting reporting and traceability",
        "It automatically fixes all logged defects without developer involvement",
        "It eliminates the need for testers to describe reproduction steps",
        "It can only be used after the software has been fully retired from production"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "Defect management tools support tracking defects through their lifecycle (new, assigned, fixed, verified, closed, etc.), which helps with reporting, traceability, and overall defect process visibility."
    },
    {
      "id": "q39",
      "text": "What is a potential risk of over-relying on test automation without adequate thought given to maintenance strategy?",
      "choices": [
        "Automated tests never need any maintenance once created",
        "As the application under test evolves, automated scripts not designed with maintainability in mind can require significant rework, increasing long-term costs",
        "Automated tests are always cheaper to maintain than manual tests regardless of design",
        "Automation tools automatically adapt to any UI or API change with no scripting effort"
      ],
      "correctIndices": [
        1
      ],
      "explanation": "Without a sound automation architecture and maintenance strategy, automated test scripts can become costly to maintain as the application changes, potentially offsetting the expected long-term benefits."
    },
    {
      "id": "q40",
      "text": "Which of the following is a reasonable consideration before selecting and introducing a performance testing tool into an organization?",
      "choices": [
        "Whether the tool integrates with the existing environment and whether the team has, or can acquire, the skills needed to use it effectively",
        "Only the cost of the tool, with no regard for whether it fits technical needs",
        "Whether the tool vendor's office is located nearby",
        "Whether the tool can completely replace the need for a test plan"
      ],
      "correctIndices": [
        0
      ],
      "explanation": "When selecting a tool such as a performance testing tool, practical considerations include compatibility with the existing technical environment and whether the team has or can develop the necessary skills to use it effectively."
    }
  ]
};
