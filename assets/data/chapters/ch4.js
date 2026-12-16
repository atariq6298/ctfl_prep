/** Chapter 4 quiz bank. */
window.CTFL_CH4_QUIZ = {
  id: "ch4",
  title: "Chapter 4 Quiz: Test Analysis and Design",
  passPercent: 65,
  questions: [
    {
      id: "q1",
      text: "In the fundamental test process, which activity involves identifying WHAT to test by analyzing the test basis and deriving test conditions, as distinct from deciding HOW to test it?",
      choices: ["Test analysis", "Test implementation", "Test closure", "Test monitoring and control"],
      correctIndices: [0],
      explanation: "Test analysis determines WHAT to test by examining the test basis and identifying test conditions; test design later decides HOW, and test implementation organizes the materials needed to execute."
    },
    {
      id: "q2",
      text: "A tester reviews a requirement, derives test conditions from it, then designs concrete test cases with specific inputs and expected results, and finally arranges those test cases into an executable sequence with environment setup steps. Which activity corresponds to creating that executable sequence?",
      choices: ["Test implementation (producing test procedures)", "Test analysis", "Test design", "Test monitoring and control"],
      correctIndices: [0],
      explanation: "Test implementation organizes test cases into test procedures (execution sequences), prepares test data, and readies the test environment — the final step before execution."
    },
    {
      id: "q3",
      text: "What is a 'test condition'?",
      choices: [
        "A testable aspect of a component or system, such as a function, feature, or quality attribute, identified as a basis for testing",
        "A single documented set of inputs, execution steps, and expected results",
        "The sequence in which test cases must be executed",
        "An environmental prerequisite such as a configured test database"
      ],
      correctIndices: [0],
      explanation: "A test condition is an item or event that could be verified by one or more test cases, e.g., 'a function', 'a boundary value', or 'a transaction'. Test cases are then derived to cover test conditions."
    },
    {
      id: "q4",
      text: "Why is traceability between the test basis, test conditions, and test cases important?",
      choices: [
        "It allows impact analysis when requirements change and helps demonstrate coverage for audits or reporting",
        "It is only useful for billing purposes and has no testing benefit",
        "It replaces the need for a test design technique",
        "It guarantees that all defects will be found"
      ],
      correctIndices: [0],
      explanation: "Traceability lets a team see which test cases cover which requirements/conditions, supporting impact analysis when the basis changes and giving confidence/evidence about coverage."
    },
    {
      id: "q5",
      text: "A form accepts an integer 'Quantity' field valid from 1 to 100 (inclusive). Using equivalence partitioning with the test basis treating all integers as a continuous value range, how many partitions should be identified?",
      choices: [
        "Three: invalid (<1), valid (1-100), invalid (>100)",
        "Two: valid and invalid, with no further split",
        "One partition covering all possible integers",
        "100 partitions, one per valid value"
      ],
      correctIndices: [0],
      explanation: "Equivalence partitioning splits the input domain into one valid partition (1-100) and the invalid partitions on either side (below 1, above 100), since EP assumes all values in a partition are treated the same way by the system."
    },
    {
      id: "q6",
      text: "Using the Quantity field from the previous question (valid range 1-100), which single test value is the MOST efficient choice to represent the entire valid partition under equivalence partitioning?",
      choices: [
        "Any one value from 1 to 100, e.g., 50",
        "Both 1 and 100 together, since one value alone is never enough",
        "0, because it is the nearest invalid value",
        "101, because it exercises the upper invalid partition"
      ],
      correctIndices: [0],
      explanation: "The core principle of equivalence partitioning is that one representative value from a partition is assumed sufficient, since all values in a partition are expected to be treated identically by the system under test."
    },
    {
      id: "q7",
      text: "Continuing the Quantity example (valid range 1-100), applying 3-value (three-point) boundary value analysis to the lower boundary would select which three test values?",
      choices: ["0, 1, 2", "1, 50, 100", "-1, 0, 1", "99, 100, 101"],
      correctIndices: [0],
      explanation: "Three-value BVA at the lower boundary tests the value just below the boundary (0, invalid), the boundary value itself (1, valid), and the value just above it (2, valid)."
    },
    {
      id: "q8",
      text: "Still using the Quantity example (valid range 1-100), applying 2-value boundary value analysis to the UPPER boundary selects which pair of values?",
      choices: ["100 and 101", "99 and 100", "1 and 100", "100 and 200"],
      correctIndices: [0],
      explanation: "Two-value BVA tests the boundary value itself and its closest neighbor on the other side of the boundary: 100 (valid, last accepted value) and 101 (invalid, first rejected value)."
    },
    {
      id: "q9",
      text: "A loan system applies a processing fee based on two conditions: C1 'Applicant is an existing customer' (Y/N) and C2 'Loan amount >= $10,000' (Y/N). Rules: existing+large=waive fee; existing+small=$10 fee; new+large=$25 fee; new+small=$40 fee. A new applicant requests a $15,000 loan. Which action applies?",
      choices: ["$25 fee", "Waive fee", "$10 fee", "$40 fee"],
      correctIndices: [0],
      explanation: "The applicant is new (C1=N) and the amount is >= $10,000 (C2=Y), matching the rule 'new+large = $25 fee' in the decision table."
    },
    {
      id: "q10",
      text: "In decision table testing, how many rules (columns) does a full/complete decision table with 3 binary conditions require, before any combining or collapsing of equivalent rules?",
      choices: ["8 (2 to the power of 3)", "3", "6", "9"],
      correctIndices: [0],
      explanation: "A full decision table enumerates every combination of condition values; with 3 binary (true/false) conditions that is 2^3 = 8 combinations/rules, though some may later be merged if the action doesn't depend on every condition."
    },
    {
      id: "q11",
      text: "An online order has states Created, Paid, Shipped, Delivered, and Cancelled. Valid transitions are: Created->Paid (pay), Created->Cancelled (cancel), Paid->Shipped (ship), Paid->Cancelled (cancel), Shipped->Delivered (deliver). Attempting to 'cancel' an order that is already in the Shipped state is an example of:",
      choices: [
        "An invalid transition, which a negative state transition test should confirm is correctly rejected",
        "A valid transition that should always succeed",
        "A test condition that cannot be modeled with state transition testing",
        "An equivalence partition"
      ],
      correctIndices: [0],
      explanation: "Since no 'cancel' transition is defined from the Shipped state, attempting it is invalid; good state transition testing includes negative tests that verify the system correctly rejects/disallows such invalid transitions."
    },
    {
      id: "q12",
      text: "For the order state machine above, which sequence of events represents a valid 0-switch (single valid transition) test, as opposed to a full valid path through the whole machine?",
      choices: [
        "Created -> (pay) -> Paid",
        "Created -> (ship) -> Shipped",
        "Paid -> (deliver) -> Delivered",
        "Shipped -> (cancel) -> Cancelled"
      ],
      correctIndices: [0],
      explanation: "Created -> Paid via the 'pay' event is a defined, valid single transition (a 0-switch). The other options either skip states via an undefined event or attempt an invalid transition."
    },
    {
      id: "q13",
      text: "Which test technique models the user's goal-driven interaction with a system as a main (basic) flow plus alternative and exception flows, and is especially useful for validating end-to-end business processes?",
      choices: ["Use case testing", "Statement testing", "Boundary value analysis", "Checklist-based testing"],
      correctIndices: [0],
      explanation: "Use case testing derives test cases from use cases, which describe actor-system interactions as a basic flow with alternative/exception flows, making it well suited to validating realistic end-to-end scenarios."
    },
    {
      id: "q14",
      text: "Consider this function:\n function classify(x) {\n   let result;\n   if (x > 0) {\n     result = 'positive';\n   } else {\n     result = 'non-positive';\n   }\n   return result;\n }\nIf a test suite runs this function ONLY with x = 5, what statement coverage is achieved, counting the 4 executable statements: the declaration, the two branch assignments, and the return?",
      choices: ["75% (3 of 4 statements executed)", "100%", "50%", "25%"],
      correctIndices: [0],
      explanation: "With x = 5 only the 'positive' branch runs: 'let result;', 'result = \"positive\";', and 'return result;' execute (3 statements), while 'result = \"non-positive\";' never executes, giving 3/4 = 75% statement coverage."
    },
    {
      id: "q15",
      text: "Using the same classify(x) function from the previous question, what decision (branch) coverage is achieved by running the function ONLY with x = 5?",
      choices: ["50% (only the true outcome of the if is exercised)", "100%", "0%", "75%"],
      correctIndices: [0],
      explanation: "The if(x > 0) decision has two possible outcomes, true and false. With only x = 5, the true outcome is exercised but the false outcome never is, giving 1 of 2 outcomes = 50% decision coverage."
    },
    {
      id: "q16",
      text: "For the classify(x) function, what is the MINIMUM number of test cases needed to achieve 100% decision (branch) coverage?",
      choices: ["2 (one with x > 0 and one with x <= 0)", "1", "4", "8"],
      correctIndices: [0],
      explanation: "Each binary decision has exactly two outcomes; one test exercising the true outcome (e.g., x = 5) and one exercising the false outcome (e.g., x = -3 or x = 0) together achieve 100% decision coverage, and in this simple case also 100% statement coverage."
    },
    {
      id: "q17",
      text: "Which statement correctly compares statement coverage and decision coverage?",
      choices: [
        "100% decision coverage always implies 100% statement coverage, but the reverse is not guaranteed",
        "100% statement coverage always implies 100% decision coverage",
        "They are unrelated metrics and neither implies the other",
        "Both always require the exact same number of test cases"
      ],
      correctIndices: [0],
      explanation: "Achieving 100% decision coverage requires exercising every outcome of every decision, which in turn forces execution of every reachable statement; but 100% statement coverage alone can be achieved without ever exercising both outcomes of every decision (e.g., in an if with no else)."
    },
    {
      id: "q18",
      text: "A tester, based on experience with similar systems, specifically tries inputs like an empty file upload, a negative payment amount, and a doubled-click submit button, anticipating these are likely to reveal defects even though no test basis document specifically asks for them. This is an example of:",
      choices: ["Error guessing", "Decision table testing", "Statement testing", "Use case testing"],
      correctIndices: [0],
      explanation: "Error guessing is an experience-based technique where testers use their knowledge of typical mistakes and failure-prone areas to anticipate defects not explicitly called out by formal test basis documents."
    },
    {
      id: "q19",
      text: "A tester is given a time-boxed 'charter' describing an area to investigate (e.g., 'explore the checkout flow for usability and data-validation issues'), and during that session simultaneously designs, executes, and learns from tests, taking notes as they go without pre-scripted steps. This describes:",
      choices: ["Session-based exploratory testing", "Decision table testing", "Statement coverage testing", "Formal inspection"],
      correctIndices: [0],
      explanation: "Exploratory testing is simultaneous learning, test design, and test execution; session-based exploratory testing structures this with a time-boxed charter and a goal/area of focus, followed by a debrief."
    },
    {
      id: "q20",
      text: "A team maintains a standard list of items to verify for every new release (e.g., 'password fields masked', 'all form labels present', 'error messages localized') and testers consult this list while testing. Which experience-based technique does this represent, and when is it typically MOST valuable compared to black-box techniques?",
      choices: [
        "Checklist-based testing; most valuable for recurring, broad coverage checks where detailed, scripted test cases would be too costly to maintain",
        "Decision table testing; most valuable for precisely combining many Boolean conditions",
        "Boundary value analysis; most valuable for numeric range inputs",
        "State transition testing; most valuable for modeling finite states"
      ],
      correctIndices: [0],
      explanation: "Checklist-based testing relies on a maintained checklist (often built from experience, standards, or past defects) to guide testing; it is efficient for broad, recurring verification where it would be too costly to write and maintain fully scripted, detailed test cases for every check."
    }
  ]
};
