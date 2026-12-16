/** Chapter 3 quiz bank. */
window.CTFL_CH3_QUIZ = {
  id: "ch3",
  title: "Chapter 3 Quiz: Static Testing",
  passPercent: 65,
  questions: [
    {
      id: "q1",
      text: "Which statement best distinguishes static testing from dynamic testing?",
      choices: [
        "Static testing examines a work product without executing it, while dynamic testing requires running the software",
        "Static testing can only be performed by developers, while dynamic testing is performed only by testers",
        "Static testing is always automated, while dynamic testing is always manual",
        "Static testing happens after release, while dynamic testing happens before release"
      ],
      correctIndices: [0],
      explanation: "Static testing evaluates documents, models, or code by examination (reviews, static analysis) without executing the code, whereas dynamic testing involves actually running the software."
    },
    {
      id: "q2",
      text: "Which of the following defects is MOST likely to be found earlier and more cheaply through static testing than through dynamic testing?",
      choices: [
        "An ambiguous requirement statement that two developers interpret differently",
        "A memory leak that only appears after 10,000 transactions",
        "A race condition under heavy concurrent load",
        "A performance degradation visible only in production traffic patterns"
      ],
      correctIndices: [0],
      explanation: "Static testing is especially effective at catching defects in requirements and design documents, such as ambiguities and inconsistencies, long before code exists to execute."
    },
    {
      id: "q3",
      text: "A team introduces a linter into its build pipeline that automatically flags unreachable code, unused variables, and violations of coding standards. This activity is an example of:",
      choices: [
        "Static analysis",
        "A formal inspection",
        "Dynamic equivalence partitioning",
        "Exploratory testing"
      ],
      correctIndices: [0],
      explanation: "Static analysis uses tools (compilers, linters, complexity analyzers) to examine code or models without executing them, detecting issues like unreachable code, unused variables, and standards violations."
    },
    {
      id: "q4",
      text: "Which of the following is NOT a typical benefit of static analysis tools?",
      choices: [
        "Confirming the exact runtime performance of the software under production load",
        "Early detection of defects before dynamic test execution begins",
        "Detecting dependencies and inconsistencies in requirements or design",
        "Improving maintainability by flagging overly complex code"
      ],
      correctIndices: [0],
      explanation: "Static analysis never executes the code, so it cannot measure actual runtime performance under production load; that requires dynamic (e.g., performance) testing."
    },
    {
      id: "q5",
      text: "Put the phases of a formal review process in the correct order.",
      choices: [
        "Planning, Kick-off, Individual review, Review meeting, Rework, Follow-up",
        "Kick-off, Planning, Review meeting, Individual review, Rework, Follow-up",
        "Individual review, Planning, Kick-off, Rework, Review meeting, Follow-up",
        "Planning, Individual review, Kick-off, Review meeting, Follow-up, Rework"
      ],
      correctIndices: [0],
      explanation: "The standard sequence is: Planning (defining scope/entry criteria), Kick-off (distributing material, aligning understanding), Individual review (preparation), Review meeting (discussion/logging), Rework (fixing defects), Follow-up (verifying fixes and collecting metrics)."
    },
    {
      id: "q6",
      text: "During which phase of a review does each participant examine the work product on their own and note potential defects, questions, and comments?",
      choices: [
        "Individual review (preparation)",
        "Kick-off",
        "Follow-up",
        "Planning"
      ],
      correctIndices: [0],
      explanation: "Individual review, also called preparation, is when each reviewer studies the work product alone ahead of any group meeting, logging their own observations."
    },
    {
      id: "q7",
      text: "Who is responsible for leading the review meeting, managing interpersonal issues, and ensuring the review process is followed, WITHOUT necessarily being an expert in the content being reviewed?",
      choices: [
        "The moderator / facilitator",
        "The author",
        "The scribe",
        "The manager"
      ],
      correctIndices: [0],
      explanation: "The moderator (facilitator) runs the meeting logistics and process, mediates conflicts, and keeps the discussion on track, independent of subject-matter expertise."
    },
    {
      id: "q8",
      text: "Who is responsible for creating and ultimately fixing the work product being reviewed?",
      choices: [
        "The author",
        "The scribe",
        "The moderator",
        "The reviewer"
      ],
      correctIndices: [0],
      explanation: "The author produced the work product under review and is normally responsible for performing rework to address confirmed defects."
    },
    {
      id: "q9",
      text: "Who records each issue, comment, and decision raised during a review meeting?",
      choices: [
        "The scribe (recorder)",
        "The manager",
        "The author",
        "The moderator"
      ],
      correctIndices: [0],
      explanation: "The scribe (recorder) documents every anomaly, question, and decision during the meeting so nothing is lost after the discussion ends."
    },
    {
      id: "q10",
      text: "Which role decides whether review objectives have been met and is normally responsible for providing resources such as time and budget for the review?",
      choices: [
        "The manager",
        "The reviewer",
        "The scribe",
        "The author"
      ],
      correctIndices: [0],
      explanation: "Management decides on the use of reviews, allocates time/resources, and determines whether review objectives have been achieved, though managers typically do not attend review meetings for their own staff's work to avoid bias."
    },
    {
      id: "q11",
      text: "A reviewer who has specific domain or technical expertise relevant to the work product, and who identifies defects or raises questions during the review, is filling which role?",
      choices: [
        "Reviewer",
        "Scribe",
        "Moderator",
        "Manager"
      ],
      correctIndices: [0],
      explanation: "Reviewers (sometimes called checkers or inspectors) are the participants who actually examine the work product and raise issues, often chosen for relevant expertise or differing perspectives."
    },
    {
      id: "q12",
      text: "Which review type is the MOST lightweight and typically has no formal defined process, often just a colleague reading over another colleague's work?",
      choices: [
        "Informal review",
        "Inspection",
        "Technical review",
        "Walkthrough"
      ],
      correctIndices: [0],
      explanation: "Informal reviews have little to no formal structure, documented process, or required follow-up, yet can still be a cost-effective way to catch simple issues quickly."
    },
    {
      id: "q13",
      text: "A review type in which the author leads the session, explains the work product in a meeting (often to gather feedback from a broad audience and build consensus), is best known as:",
      choices: [
        "A walkthrough",
        "An inspection",
        "A desk check",
        "A technical review"
      ],
      correctIndices: [0],
      explanation: "In a walkthrough, the author guides participants through the work product, typically to educate stakeholders, build shared understanding, or gather feedback; it is more informal than an inspection."
    },
    {
      id: "q14",
      text: "Which review type is the MOST formal, uses defined roles (including a trained moderator), checklists, entry/exit criteria, and tracks defect metrics for process improvement?",
      choices: [
        "Inspection",
        "Informal review",
        "Walkthrough",
        "Pair programming"
      ],
      correctIndices: [0],
      explanation: "Inspection is the most rigorous and formal review type, following a defined process with trained roles, checklists, measurable entry/exit criteria, and formal logging of metrics used to improve both the product and the process."
    }
  ]
};
