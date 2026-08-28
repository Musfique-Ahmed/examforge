import type {
  PracticePack,
  Question,
  Topic,
  UploadedFile,
  AnalysisResult,
  DailyActivity,
  TopicMastery,
} from "../types";

// =====================================================
// Topics for Database Management Systems
// =====================================================
export const seedTopics: Topic[] = [
  {
    id: "topic-er",
    name: "ER Modeling",
    importance: "high",
    confidence: "confirmed",
    questionFrequency: 82,
    description:
      "Entity-Relationship modeling is the foundational design technique for conceptual database schemas. It captures real-world entities, attributes, and the relationships between them.",
    keyConcepts: [
      "Entities & Attributes",
      "Strong vs Weak Entities",
      "Identifying Relationships",
      "Cardinality (1:1, 1:N, M:N)",
      "Participation Constraints",
      "Recursive Relationships",
    ],
    commonMistakes: [
      "Confusing weak entities with regular entities",
      "Incorrectly assigning cardinality to ternary relationships",
      "Missing identifying relationship for a weak entity",
    ],
  },
  {
    id: "topic-ra",
    name: "Relational Algebra",
    importance: "critical",
    confidence: "confirmed",
    questionFrequency: 91,
    description:
      "A procedural query language that forms the theoretical basis for SQL. Mastering selection, projection, join, and set operations is essential for query optimization reasoning.",
    keyConcepts: [
      "Selection (σ) & Projection (π)",
      "Cartesian Product & Joins",
      "Union, Intersection, Difference",
      "Renaming (ρ)",
      "Division (÷)",
      "Expression Trees",
    ],
    commonMistakes: [
      "Confusing natural join with theta join",
      "Losing attributes in projection when attributes share names",
      "Forgetting duplicate elimination in projection",
    ],
  },
  {
    id: "topic-sql",
    name: "SQL",
    importance: "critical",
    confidence: "confirmed",
    questionFrequency: 96,
    description:
      "The standard declarative language for relational databases. Covers DDL, DML, DCL, joins, subqueries, aggregation, and window functions.",
    keyConcepts: [
      "SELECT, WHERE, ORDER BY",
      "INNER / LEFT / RIGHT / FULL JOIN",
      "GROUP BY & HAVING",
      "Subqueries & CTEs",
      "Window Functions",
      "Indexes & Query Plans",
    ],
    commonMistakes: [
      "Confusing INNER JOIN and LEFT JOIN semantics",
      "Using WHERE instead of HAVING with aggregates",
      "Forgetting NULL handling in NOT IN subqueries",
    ],
  },
  {
    id: "topic-fd",
    name: "Functional Dependencies",
    importance: "critical",
    confidence: "confirmed",
    questionFrequency: 88,
    description:
      "The mathematical foundation of database design. Functional dependencies describe how attributes determine each other and drive normalization.",
    keyConcepts: [
      "Armstrong's Axioms",
      "Closure of F (F+)",
      "Canonical Cover",
      "Attribute Closure",
      "Minimal Cover",
      "Extraneous Attributes",
    ],
    commonMistakes: [
      "Treating FDs as symmetric (they are not)",
      "Confusing closure of F with closure of attributes",
      "Missing transitive dependencies",
    ],
  },
  {
    id: "topic-norm",
    name: "Normalization",
    importance: "critical",
    confidence: "confirmed",
    questionFrequency: 94,
    description:
      "Process of restructuring relations to reduce redundancy and improve data integrity. Each normal form imposes progressively stricter constraints.",
    keyConcepts: [
      "1NF, 2NF, 3NF",
      "BCNF",
      "Lossless Joins",
      "Dependency Preservation",
      "Multivalued Dependencies (4NF)",
      "Denormalization Trade-offs",
    ],
    commonMistakes: [
      "Confusing partial and transitive dependencies",
      "Incorrect candidate key identification",
      "Assuming BCNF always preserves dependencies (it does not)",
    ],
  },
  {
    id: "topic-txn",
    name: "Transactions",
    importance: "high",
    confidence: "confirmed",
    questionFrequency: 76,
    description:
      "Transactions ensure database consistency under concurrent access and failures through ACID properties and concurrency control protocols.",
    keyConcepts: [
      "ACID Properties",
      "Serializability",
      "Two-Phase Locking (2PL)",
      "Timestamp Ordering",
      "Deadlocks & Recovery",
      "Isolation Levels",
    ],
    commonMistakes: [
      "Confusing strict 2PL with basic 2PL",
      "Believing REPEATABLE READ prevents all phantoms",
      "Ignoring write-write conflicts in schedule analysis",
    ],
  },
];

// =====================================================
// Files (mocked for the demo DBMS course)
// =====================================================
export const seedFiles: UploadedFile[] = [
  {
    id: "file-1",
    name: "DWH_Slide_1.pdf",
    size: 261012,
    type: "application/pdf",
    category: "lecture",
    uploadedAt: "2026-08-20T10:00:00Z",
    status: "ready",
    pageCount: 18,
  },
  {
    id: "file-2",
    name: "DWH_Slide_2.pdf",
    size: 2048840,
    type: "application/pdf",
    category: "lecture",
    uploadedAt: "2026-08-20T10:01:00Z",
    status: "ready",
    pageCount: 42,
  },
  {
    id: "file-3",
    name: "DWH_Slide_3.pdf",
    size: 1396662,
    type: "application/pdf",
    category: "lecture",
    uploadedAt: "2026-08-20T10:02:00Z",
    status: "ready",
    pageCount: 36,
  },
  {
    id: "file-4",
    name: "DWH_Slide_4.pdf",
    size: 401637,
    type: "application/pdf",
    category: "lecture",
    uploadedAt: "2026-08-20T10:03:00Z",
    status: "ready",
    pageCount: 28,
  },
  {
    id: "file-5",
    name: "PS-1.pdf",
    size: 286370,
    type: "application/pdf",
    category: "practice",
    uploadedAt: "2026-08-22T15:00:00Z",
    status: "ready",
    pageCount: 6,
  },
  {
    id: "file-6",
    name: "PS-2.pdf",
    size: 687741,
    type: "application/pdf",
    category: "practice",
    uploadedAt: "2026-08-22T15:01:00Z",
    status: "ready",
    pageCount: 10,
  },
  {
    id: "file-7",
    name: "DW_Exam_Practice_Note.pdf",
    size: 206726,
    type: "application/pdf",
    category: "past-exam",
    uploadedAt: "2026-08-25T09:00:00Z",
    status: "ready",
    pageCount: 12,
  },
  {
    id: "file-8",
    name: "DWH_Study_Notes.pdf",
    size: 53056,
    type: "application/pdf",
    category: "notes",
    uploadedAt: "2026-08-26T18:00:00Z",
    status: "ready",
    pageCount: 8,
  },
];

// =====================================================
// Analysis
// =====================================================
export const seedAnalysis: AnalysisResult = {
  hasLectureMaterial: true,
  topics: seedTopics,
  formulaCount: 23,
  questionPatterns: 7,
  difficultyCurve: "Easy → Medium → Hard",
  estimatedCoverage: 92,
  detectedAt: "2026-08-26T18:30:00Z",
};

// =====================================================
// Questions
// =====================================================
function q(
  num: number,
  topicId: string,
  difficulty: Question["difficulty"],
  type: Question["type"],
  priority: Question["priority"],
  question: string,
  answer: string,
  solution: string,
  howToApproach: string,
  commonMistake: string,
  examTip: string,
  minutes = 6,
  tags: string[] = []
): Question {
  return {
    id: `q-${num}`,
    number: num,
    topicId,
    difficulty,
    type,
    priority,
    question,
    answer,
    solution,
    howToApproach,
    commonMistake,
    examTip,
    estimatedMinutes: minutes,
    tags,
  };
}

export const seedQuestions: Question[] = [
  // ---- ER Modeling (1-5) ----
  q(
    1,
    "topic-er",
    "easy",
    "conceptual",
    "medium",
    "Define an entity, an attribute, and a relationship in the ER model. Provide one example of each drawn from a university registration system.",
    "Entity: a real-world object distinguishable from others (e.g., Student). Attribute: a property describing an entity (e.g., student_id). Relationship: an association among entities (e.g., Student enrolls in Course).",
    "An entity represents a distinguishable real-world concept. Attributes are descriptive properties. Relationships connect two or more entities. Use a clean university example: Student (entity) with attributes {student_id, name, dob}; Course (entity) with attributes {course_id, title, credits}; and an enrolls-in relationship linking Student and Course with an enrolled_date attribute.",
    "Start by identifying the nouns in the domain — those become entity candidates. Then list descriptive properties (attributes). Finally, identify verbs or associations that connect entities (relationships).",
    "Treating a relationship as if it were an entity. Relationships are associations between entities; they only become associative entities when they need their own attributes.",
    "Examiners expect precise definitions. Memorize the distinction between strong entities (have their own key) and weak entities (depend on a strong entity for identification).",
    5,
    ["definition", "fundamentals"]
  ),
  q(
    2,
    "topic-er",
    "medium",
    "analytical",
    "high",
    "Consider the entities Department, Course, and Instructor with the following rules: every course belongs to exactly one department; every instructor belongs to exactly one department; an instructor can teach multiple courses, and a course may have multiple instructors. Draw the ER diagram and state the cardinality and participation of each relationship.",
    "Two relationships: Works_In(Instructor, Department) — N:1, total participation of Instructor. Offers(Department, Course) — 1:N, total participation of Course. Teaches(Instructor, Course) — M:N, partial participation.",
    "Use a clear drawing convention: rectangles for entities, diamonds for relationships, lines for links with 1, N, M labels at the ends. Identify two separate relationships because the constraints are independent — being a department member is orthogonal to teaching assignments.",
    "Decompose the problem into the smallest set of independent relationships. Each verb or business rule usually corresponds to exactly one relationship.",
    "Modeling the department–course–instructor triangle as a single ternary relationship. This breaks the ability to assign instructors to departments independent of courses.",
    "When the prompt lists multiple rules, draw one relationship per rule. Examiners grade ternary vs binary decomposition strictly.",
    7,
    ["ER diagram", "cardinality"]
  ),
  q(
    3,
    "topic-er",
    "medium",
    "application",
    "high",
    "Design an ER diagram for a hospital database. Identify at least one weak entity, its identifying relationship, and its discriminator. Explain why this weak entity cannot exist without the strong entity.",
    "A common weak entity is Prescription, dependent on a strong entity Visit. The identifying relationship is Prescribed_During, with prescription_id as the partial key. The Prescription cannot exist without a corresponding Visit because there is no clinical meaning to a prescription outside the visit that generated it.",
    "A weak entity has no sufficient attributes of its own to form a primary key. The discriminator (or partial key) together with the primary key of the owner (identifying entity) forms the weak entity's full primary key.",
    "Look for entities whose existence depends on another entity. If you delete the parent, the child becomes meaningless — that is the canonical signal of a weak entity.",
    "Forgetting to mark the identifying relationship with a double diamond, or drawing a single rectangle instead of a double rectangle for the weak entity.",
    "Examiners specifically watch for double-diamond and double-rectangle notation. Use them consistently.",
    8,
    ["weak entity", "identifying relationship"]
  ),
  q(
    4,
    "topic-er",
    "hard",
    "scenario",
    "medium",
    "An airline wants to model flights, passengers, and seat reservations. A passenger can hold multiple reservations, but a flight cannot exceed its seat capacity. How would you model this with constraints?",
    "Model Flight as an entity, Passenger as an entity, and Reservation as an associative entity between them with attributes (seat_number, fare_class, reservation_date). Encode capacity as an attribute on Flight (total_seats) and enforce it via an application-level constraint or trigger, since cardinality constraints in ER cannot directly express arithmetic limits.",
    "ER modeling supports structural cardinality (1:1, 1:N, M:N) but cannot directly express semantic limits like 'at most 200 reservations per flight.' Such business rules belong in application logic, triggers, or assertions, and should be documented alongside the diagram.",
    "Identify what ER can express (cardinality, participation) and what it cannot (stateful, arithmetic, or temporal limits). Always annotate the diagram with a note when a constraint must be enforced outside the schema.",
    "Trying to encode the seat-capacity rule via weak entities or recursive relationships. This conflates structural modeling with state validation.",
    "When asked about capacity or uniqueness in ER, the answer almost always involves an external enforcement mechanism. State this clearly.",
    9,
    ["constraints", "business rules"]
  ),
  q(
    5,
    "topic-er",
    "medium",
    "comparison",
    "medium",
    "Compare and contrast specialization and generalization in ER modeling. Give an example where each is most appropriate.",
    "Specialization is a top-down process: a higher-level entity (e.g., Vehicle) is refined into subtypes (Car, Truck). Generalization is bottom-up: common features of lower-level entities (Car, Truck) are abstracted into a higher-level entity (Vehicle).",
    "Both produce the same diagram; the difference is design intent. Use specialization when starting from a conceptual category and identifying subtypes. Use generalization when starting from concrete entities and discovering shared structure.",
    "Direction of thought determines the label. If you begin with a category and ask 'what are the kinds?' → specialization. If you begin with concrete entities and ask 'what is the common essence?' → generalization.",
    "Using them interchangeably. The diagram is identical, but the design narrative differs and examiners test this distinction.",
    "In exam answers, explicitly state the direction of your modeling. This shows metacognitive awareness of design process, not just output.",
    6,
    ["specialization", "generalization"]
  ),

  // ---- Relational Algebra (6-9) ----
  q(
    6,
    "topic-ra",
    "medium",
    "analytical",
    "high",
    "Given relation R(A, B, C) and S(B, D, E), write a relational algebra expression that returns all tuples in R whose B value does not appear in S.",
    "Result ← π_A,B,C (R) − π_A,B,C (R ⋈(R.B = S.B) S). The natural join produces all R tuples whose B appears in S; subtracting them from R leaves tuples whose B is absent.",
    "Anti-join is a common idiom. Without a primitive anti-join operator, express it as the difference between R and the join of R with S. Alternatively, R − π_A,B,C(R ⨝ S) achieves the same result.",
    "Think about what you want to exclude. Find the set of tuples in R whose B is present in S, then subtract from the original R.",
    "Confusing the direction of subtraction. Subtracting S from R produces a relation whose schema is wrong, not the anti-join.",
    "Show all intermediate steps in your answer. Examiners give partial credit for correct decomposition even if the final expression is wrong.",
    7,
    ["anti-join", "set difference"]
  ),
  q(
    7,
    "topic-ra",
    "hard",
    "analytical",
    "critical",
    "Translate the following query into relational algebra: 'Find the names of suppliers who supply every part.' Use relations Supplier(sid, sname), Part(pid, pname), and Supplies(sid, pid, qty).",
    "Result ← π_sname (Supplier ⋈ (π_sid,pid(Supplies) ÷ π_pid(Part))). The division returns suppliers supplying all parts; join with Supplier to retrieve names.",
    "Division (÷) is exactly the operator for 'for every' semantics. If your schema has dups, project Supplies to distinct (sid, pid) pairs first.",
    "Whenever the query contains 'for every' or 'all', reach for division. If division is unavailable, express it via double negation: suppliers such that there is no part they do not supply.",
    "Forgetting to project Supplies to (sid, pid) before division, causing duplicates to break the division semantics.",
    "Be ready to express division without the ÷ symbol. Write the double-negation equivalent for full marks.",
    9,
    ["division", "universal quantification"]
  ),
  q(
    8,
    "topic-ra",
    "medium",
    "application",
    "high",
    "Given two relations R(A, B, C) and S(D, E), both with 1000 tuples, R has 100 distinct A values and S has 50 distinct D values, what is the maximum and minimum size of R ⋈(R.C = S.D) S?",
    "Maximum: 1,000,000 (every tuple of R joins with every tuple of S, e.g., if every C matches every D). Minimum: 0 (if no C matches any D, e.g., disjoint ranges).",
    "Cartesian product of two relations of size n and m has n·m tuples. A theta join is a subset, bounded between 0 and n·m inclusive.",
    "Compute the cartesian product first (n · m), then reason about how restrictive the join condition is. Without further data, size is anywhere in that range.",
    "Assuming the result is always n·m. This conflates cartesian product with join.",
    "When asked about size bounds, always present maximum and minimum with the conditions that produce each.",
    6,
    ["join", "cardinality estimation"]
  ),
  q(
    9,
    "topic-ra",
    "easy",
    "conceptual",
    "medium",
    "What is the difference between natural join and theta join? When would you prefer one over the other?",
    "Natural join automatically equates all attributes with the same name in the two relations and removes duplicate attributes from the result. Theta join uses an explicit predicate (R.A θ S.B).",
    "Natural join is concise but brittle to schema changes (adding a same-named attribute silently changes behavior). Theta join is explicit and predictable. Prefer theta join in production code and natural join in academic proofs where brevity matters.",
    "Ask: do my relations share attribute names? If yes, natural join; if no or if I want explicit control, theta join.",
    "Using natural join when relations have unexpected common attributes, producing wrong results silently.",
    "In exam settings, if a question gives shared attribute names, prefer theta join with explicit conditions for clarity and partial credit.",
    5,
    ["join types"]
  ),

  // ---- SQL (10-15) ----
  q(
    10,
    "topic-sql",
    "easy",
    "conceptual",
    "medium",
    "Explain the difference between WHERE and HAVING. Why can HAVING reference aggregate functions while WHERE cannot?",
    "WHERE filters individual rows before aggregation. HAVING filters groups after aggregation. The logical order of evaluation is FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY. Because WHERE executes before GROUP BY, aggregate functions are not yet defined.",
    "Think of the pipeline: rows are filtered, then grouped, then aggregated, then groups are filtered. WHERE operates at the row level; HAVING operates at the group level.",
    "If the filter references COUNT, SUM, AVG, or any aggregate, it must be in HAVING. If it references a column without aggregation, WHERE is usually more efficient.",
    "Putting aggregate conditions in WHERE — this throws a SQL error or is silently ignored depending on the engine.",
    "Memorize the SQL logical order of execution. This single fact answers dozens of common exam questions.",
    5,
    ["WHERE", "HAVING"]
  ),
  q(
    11,
    "topic-sql",
    "medium",
    "analytical",
    "high",
    "Write a SQL query to find, for each department, the second-highest salary among its employees. Use tables Employee(eid, name, dept_id, salary).",
    "SELECT dept_id, MAX(salary) AS second_highest FROM Employee e1 WHERE salary < (SELECT MAX(salary) FROM Employee e2 WHERE e2.dept_id = e1.dept_id) GROUP BY dept_id;",
    "The outer query finds the maximum salary that is strictly less than the per-department maximum — i.e., the second highest. The correlated subquery handles per-department context.",
    "Always consider the edge case of ties and per-group semantics. The < comparison handles ties correctly: if two employees share the top salary, the second-highest is the largest salary below that.",
    "Using LIMIT/OFFSET without a tiebreaker — this returns an arbitrary tied row, not the second distinct salary.",
    "For exam questions with ties, prefer set-based logic over LIMIT. It demonstrates deeper understanding.",
    7,
    ["subquery", "aggregation"]
  ),
  q(
    12,
    "topic-sql",
    "hard",
    "analytical",
    "critical",
    "⭐ Given tables Orders(order_id, cust_id, order_date, total) and Payments(payment_id, order_id, amount, pay_date), write a single SQL query to find customers whose total payments in the last 30 days exceed their average monthly spend over the prior 12 months. Comment on index choices.",
    "Use a CTE per customer computing the 30-day sum and the 12-month average, then filter. Add a covering composite index on Payments(order_id, pay_date, amount) and on Orders(cust_id). For very large tables, consider a materialized view refreshed daily for the 12-month baseline.",
    "Window functions (SUM OVER, AVG OVER) are cleaner than correlated subqueries. The 12-month average uses ROWS BETWEEN 12 PRECEDING and the 30-day filter applies a WHERE clause on pay_date.",
    "Break it into CTEs: customer_30d, customer_12mo, then compare. Each CTE is independently testable and reviewable.",
    "Using INTERVAL with the wrong unit, or confusing DATE_SUB semantics across MySQL/PostgreSQL/SQL Server.",
    "When the prompt asks for performance commentary, mention indexes, materialized views, and partition pruning — not just the SQL.",
    11,
    ["window functions", "performance"]
  ),
  q(
    13,
    "topic-sql",
    "medium",
    "comparison",
    "medium",
    "Compare INNER JOIN, LEFT OUTER JOIN, and FULL OUTER JOIN with examples. When would FULL OUTER JOIN produce more rows than LEFT OUTER JOIN?",
    "INNER JOIN keeps only matching rows. LEFT JOIN keeps all left rows, padding right-side columns with NULL where no match. FULL JOIN keeps all rows from both sides, padding missing sides with NULL.",
    "FULL JOIN produces strictly more rows than LEFT JOIN when the right relation has rows that do not match any left row. Otherwise, the LEFT JOIN's row set is a superset of the FULL JOIN's.",
    "Visualize with Venn diagrams. The result set is the union of matching and non-matching regions appropriate to the join type.",
    "Confusing FULL JOIN with CROSS JOIN. CROSS JOIN is a cartesian product with no predicate.",
    "Practice writing each join by hand on paper for a 3-row and 4-row sample. This builds intuition faster than reading.",
    6,
    ["joins"]
  ),
  q(
    14,
    "topic-sql",
    "medium",
    "application",
    "high",
    "A query is slow because of a missing index. The table is 80M rows; the column has 5M distinct values. Would you add a B-tree index? Explain cardinality and selectivity.",
    "Yes, a B-tree index is appropriate. Selectivity = distinct / total ≈ 6%, which is excellent — most queries will filter a small fraction of rows. High cardinality and low selectivity together indicate a useful index.",
    "B-tree indexes work best for high-cardinality columns where the query retrieves a small slice. For low-cardinality columns (e.g., boolean), bitmap indexes are better.",
    "Compute selectivity = (distinct values) / (total rows). Below 10% is excellent; above 20% may not help much. Then consider whether the query actually uses range or equality predicates on that column.",
    "Adding an index to every WHERE column. This slows writes and bloats storage. Index deliberately.",
    "Always justify index choices with selectivity and read/write tradeoffs in exam answers.",
    7,
    ["indexing", "cardinality"]
  ),
  q(
    15,
    "topic-sql",
    "hard",
    "scenario",
    "high",
    "Design a query that computes a running total of sales per customer, ordered by date. Use window functions and explain the difference between ROWS and RANGE.",
    "SELECT cust_id, sale_date, amount, SUM(amount) OVER (PARTITION BY cust_id ORDER BY sale_date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total FROM Sales;",
    "ROWS counts physical rows. RANGE counts peers (rows with the same ORDER BY value). For dates, RANGE BETWEEN INTERVAL '7 days' PRECEDING sums all sales in a 7-day window; ROWS BETWEEN 7 PRECEDING counts exactly 7 prior rows.",
    "Default is RANGE UNBOUNDED PRECEDING, which treats tied ORDER BY values as a single window frame — often surprising. Use ROWS for predictable, per-row windows.",
    "Using RANGE when the requirement is 'last N rows' — this gives wrong results when dates tie.",
    "Always state ROWS vs RANGE explicitly in your answer. Examiners reward this precision.",
    9,
    ["window functions", "running total"]
  ),

  // ---- Functional Dependencies (16-20) ----
  q(
    16,
    "topic-fd",
    "easy",
    "conceptual",
    "medium",
    "State Armstrong's axioms (reflexivity, augmentation, transitivity). Give an example application of each.",
    "Reflexivity: if Y ⊆ X then X → Y. Augmentation: if X → Y then XZ → YZ. Transitivity: if X → Y and Y → Z then X → Z.",
    "Reflexivity example: {student_id, name} → {student_id}. Augmentation: from student_id → name, derive {student_id, dept_id} → {name, dept_id}. Transitivity: student_id → dept_id and dept_id → building, therefore student_id → building.",
    "Use reflexivity to expand an attribute set, augmentation to add context, transitivity to chain derivations.",
    "Confusing reflexivity (subset on the left) with augmentation (anything on the right). The asymmetry is the source of most errors.",
    "Memorize the three axioms plus their derived rules: union, decomposition, pseudo-transitivity. These four cover almost every FD proof.",
    5,
    ["axioms"]
  ),
  q(
    17,
    "topic-fd",
    "medium",
    "analytical",
    "high",
    "Given F = {A → B, B → C, C → D, D → E}, compute the attribute closure of A (i.e., A+).",
    "A+ = {A, B, C, D, E}. Starting with {A}, apply A → B to get {A, B}; then B → C → {A, B, C}; then C → D → {A, B, C, D}; then D → E → {A, B, C, D, E}.",
    "Iteratively apply FDs until the closure stops growing. The closure is the set of all attributes functionally determined by A.",
    "Always start with the singleton {A}. Apply FDs in a structured loop. Stop when no new attribute is added in a complete pass.",
    "Forgetting to recheck all FDs after each new attribute is added — a missed transitive step.",
    "Use a tabular layout: left column for current set, right column for which FD was applied. Easy to grade on exams.",
    6,
    ["attribute closure"]
  ),
  q(
    18,
    "topic-fd",
    "hard",
    "analytical",
    "critical",
    "Given relation R(A, B, C, D, E) and F = {AB → C, C → D, D → E}, compute the candidate keys of R. Show all candidates.",
    "Candidate keys: {A, B} only. (A, B)+ = {A, B, C, D, E}. Removing A leaves {B}+ = {B} ≠ R; removing B leaves {A}+ = {A} ≠ R. Thus AB is minimal and the only candidate key.",
    "Find attributes that never appear on the right side of any FD — these must be in every key. Then close each combination of these with the rest of the attributes to find minimal keys.",
    "Step 1: identify never-on-right attributes (must-be-in-key). Step 2: compute closures of all subsets. Step 3: among those whose closure = all attributes, keep only the minimal ones.",
    "Stopping at the first closure that equals R without checking minimality — this misses candidate keys that are strict subsets.",
    "Always write 'minimal' in your answer with a brief justification, even if obvious. Examiners grade this.",
    8,
    ["candidate keys"]
  ),
  q(
    19,
    "topic-fd",
    "medium",
    "analytical",
    "high",
    "Compute the canonical cover of F = {A → BC, B → C, AB → C}. Show extraneous attribute detection.",
    "Canonical cover: Fc = {A → B, B → C}. Step 1: A → BC decomposes to A → B and A → C; A → C is implied by A → B and B → C, so A → C is redundant. Step 2: AB → C is implied by A → B and B → C, so the entire FD is redundant. Result: {A → B, B → C}.",
    "Canonical cover is a minimal set of FDs equivalent to F. Remove extraneous attributes (redundant on either side), then remove redundant FDs.",
    "Test for extraneous attributes by removing one at a time and checking whether the modified closure still contains the original RHS. If yes, it is extraneous.",
    "Forgetting to test both sides for extraneous attributes — augmentation can also introduce extraneous left-side attributes.",
    "Show all extraneous-attribute tests explicitly on the exam, even if brief. The reasoning, not the final answer, is graded.",
    7,
    ["canonical cover"]
  ),
  q(
    20,
    "topic-fd",
    "hard",
    "comparison",
    "medium",
    "Compare and contrast the closure of F (F+) and the closure of attributes (A+). Why is F+ usually impractical to compute?",
    "F+ is the set of all FDs logically implied by F. A+ is the set of all attributes functionally determined by A. F+ grows exponentially with attribute count; A+ grows linearly with attribute count.",
    "For n attributes, F+ can be up to 2^(2^n) FDs in the worst case. A+ is bounded by n. Practical algorithms compute A+ on demand rather than enumerating F+.",
    "Compute F+ only for tiny schemas. For realistic schemas, work with attribute closures and canonical cover to make deductions.",
    "Trying to compute F+ for non-trivial schemas. This is computationally infeasible and unnecessary.",
    "If asked to show F+, demonstrate for a 3-attribute relation with at most 4 FDs. Examiners respect algorithmic realism.",
    7,
    ["closure comparison"]
  ),

  // ---- Normalization (21-25) ----
  q(
    21,
    "topic-norm",
    "easy",
    "conceptual",
    "medium",
    "Define 1NF, 2NF, and 3NF. State the condition for each in terms of FDs and candidate keys.",
    "1NF: every attribute holds atomic values (no repeating groups). 2NF: 1NF + every non-prime attribute is fully functionally dependent on every candidate key (no partial dependency). 3NF: 2NF + every non-prime attribute is non-transitively dependent on every candidate key (no transitive dependency).",
    "Each normal form removes a specific anomaly. 1NF removes multi-valued attributes; 2NF removes partial dependencies; 3NF removes transitive dependencies. BCNF then strengthens 3NF by requiring the determinant of every non-trivial FD to be a superkey.",
    "Draw the dependency diagram with candidate keys highlighted. If a non-prime attribute depends on only part of a candidate key, you have a 2NF violation. If it depends on a non-key attribute, you have a 3NF violation.",
    "Confusing 2NF and 3NF — partial vs transitive. Memorize: 'partial = part of a key,' 'transitive = through another non-key.'",
    "State the conditions precisely using FD notation. Examiners reward mathematical precision.",
    5,
    ["normal forms"]
  ),
  q(
    22,
    "topic-norm",
    "medium",
    "analytical",
    "high",
    "Decompose R(A, B, C, D, E) with FDs {AB → C, C → D, D → E} into BCNF. State whether the decomposition is lossless and dependency-preserving.",
    "BCNF decomposition: R1(A, B, C), R2(C, D), R3(D, E). Each FD has a superkey as LHS in its relation. The decomposition is lossless (every step uses a key-FD) but is NOT dependency-preserving — AB → C is enforced only by joining R1, R2, R3.",
    "Algorithm: find a violating FD (X → Y where X is not a superkey in R). Decompose R into R ∩ F+(X) (call it R1) and R − (Y − X) (call it R2). Repeat until all FDs are BCNF-compliant.",
    "Lossless join is enforced when every decomposition uses a FD whose LHS is a key in one of the new relations. Dependency preservation is not guaranteed by BCNF.",
    "Stopping the algorithm after one step. BCNF may require multiple recursive decompositions to satisfy all relations.",
    "Always state lossless and dependency-preserving separately. They are independent properties.",
    8,
    ["BCNF", "decomposition"]
  ),
  q(
    23,
    "topic-norm",
    "hard",
    "analytical",
    "critical",
    "⭐ Given R(A, B, C, D, E) with FDs {A → B, BC → D, D → E}, decompose into 3NF that is both lossless and dependency-preserving. Justify each step.",
    "Step 1: minimal cover Fc = {A → B, BC → D, D → E}. Step 2: produce one relation per FD: R1(A, B), R2(B, C, D), R3(D, E). Step 3: ensure a relation containing a candidate key of R. The key of R is {A, C} — its closure is {A, B, C, D, E}. Add R4(A, C).",
    "3NF synthesis preserves all FDs and is lossless if you add a relation containing a candidate key. Candidate key: A → B and BC → D require A and C in the key.",
    "Follow the three steps: minimal cover, relation per FD, ensure candidate key. The candidate-key relation is the lossless-join guarantee.",
    "Forgetting to add the candidate-key relation. The resulting decomposition may be lossless by accident but not by construction.",
    "Always explicitly compute and state the candidate key, even when it seems obvious. This shows methodical thinking.",
    9,
    ["3NF synthesis"]
  ),
  q(
    24,
    "topic-norm",
    "medium",
    "application",
    "high",
    "Explain when denormalization is appropriate. Give two scenarios where a normalized schema hurts performance and a deliberate denormalization helps.",
    "Denormalization is appropriate when read performance outweighs write overhead and storage cost. Scenario 1: reporting tables that aggregate millions of rows per query — precompute and store the aggregates. Scenario 2: hot-path lookups where every millisecond counts, e.g., a session token table where a JOIN adds latency.",
    "Normalization reduces redundancy but increases JOINs. In OLAP and read-heavy OLTP contexts, denormalization can be a deliberate trade-off, but it must be documented and reconciled via batch jobs or triggers.",
    "Profile first. Identify the slow queries that JOIN frequently. Then decide whether a denormalized mirror, a materialized view, or a cache is appropriate.",
    "Denormalizing everything to 'speed things up' without measurement. This usually backfires in write-heavy systems.",
    "On exams, frame denormalization as a deliberate engineering trade-off, not an anti-pattern. Justify with concrete scenarios.",
    7,
    ["denormalization", "trade-offs"]
  ),
  q(
    25,
    "topic-norm",
    "hard",
    "scenario",
    "medium",
    "A schema has a relation Order(order_id, cust_id, product_id, product_name, qty, price). Identify the normal form violations and propose a decomposition. What anomalies does the original exhibit?",
    "Violations: product_name depends on product_id (not on order_id or cust_id) → 3NF violation. Decompose to Order(order_id, cust_id, product_id, qty, price) and Product(product_id, product_name). Original exhibits update anomaly (changing a product name requires multiple updates), insertion anomaly (cannot add a product without an order), and deletion anomaly (deleting the only order for a product removes the product info).",
    "When a non-key attribute determines another non-key attribute, the schema is not in 3NF. Split out the dependent set.",
    "Ask: does every non-key attribute depend on the key, the whole key, and nothing but the key? If not, decompose.",
    "Putting the product_name back in the same relation after fixing 3NF. This re-introduces the anomaly.",
    "Always list the three classic anomalies explicitly: update, insertion, deletion. Examiners grade all three.",
    7,
    ["anomalies", "decomposition"]
  ),

  // ---- Transactions (26-30) ----
  q(
    26,
    "topic-txn",
    "easy",
    "conceptual",
    "medium",
    "Define the ACID properties of transactions. Give a one-sentence scenario where each is violated.",
    "Atomicity: all-or-nothing execution. Violated: a transfer debits one account but fails to credit the other. Consistency: a transaction moves the database from one valid state to another. Violated: a transaction breaks a check constraint mid-execution. Isolation: concurrent transactions appear serial. Violated: dirty reads across sessions. Durability: committed data survives crashes. Violated: a committed transaction is lost after a power failure.",
    "Each property addresses a distinct failure mode. ACID is a contract between the DBMS and the application.",
    "Map each property to its failure mode: A→partial failure, C→constraint violation, I→concurrency, D→crash recovery.",
    "Treating ACID as interchangeable or redundant. Each property solves a different problem.",
    "Use distinct scenarios for each property in exam answers. Vague definitions cost marks.",
    5,
    ["ACID"]
  ),
  q(
    27,
    "topic-txn",
    "medium",
    "analytical",
    "high",
    "Given schedule S = r1(X), r2(X), w1(X), w2(X), c1, c2. Is S conflict-serializable? Show the precedence graph.",
    "S is NOT conflict-serializable. Edges: T1 → T2 (r1 before w2) and T2 → T1 (r2 before w1). Cycle exists.",
    "Draw an edge from Ti to Tj if Tj reads an item written by Ti, or writes an item previously read by Ti, or writes an item previously written by Ti (on the same data item, with the second operation coming later).",
    "Read each conflicting pair in order. Mark each conflict on the precedence graph. Look for cycles.",
    "Missing conflicts on the same data item across different operation types (e.g., r then w is also a conflict).",
    "Memorize the three conflict rules: WR, RW, WW on the same item. Apply them systematically.",
    6,
    ["serializability"]
  ),
  q(
    28,
    "topic-txn",
    "hard",
    "analytical",
    "critical",
    "⭐ Explain two-phase locking (2PL) and strict 2PL. Why does strict 2PL guarantee no cascading aborts?",
    "2PL: every transaction has a growing phase (acquires locks) followed by a shrinking phase (releases locks), with no overlap. Strict 2PL: holds all write locks until commit/abort. No cascading aborts because no other transaction can read uncommitted data — write locks are not released until commit.",
    "The shrinking phase releases locks but cannot acquire new ones. Strict 2PL additionally defers release of write locks until commit. Cascading aborts occur when a transaction reads data written by an aborted transaction; strict 2PL prevents this by holding the write lock until commit.",
    "Identify the three states: growing, shrinking, and the strict-2PL extension. Then trace through: T1 writes X at time t; does T2 read X before commit? In strict 2PL, no.",
    "Confusing basic 2PL with strict 2PL. Basic 2PL can still produce cascading aborts because it releases write locks during the shrinking phase.",
    "Always distinguish basic, conservative, and strict 2PL on exams. Each solves a different problem.",
    9,
    ["2PL", "cascading aborts"]
  ),
  q(
    29,
    "topic-txn",
    "medium",
    "comparison",
    "medium",
    "Compare optimistic and pessimistic concurrency control. When is each appropriate?",
    "Pessimistic (locking): assumes conflicts are likely; locks held throughout transaction. Best for high-contention OLTP. Optimistic (validation): assumes conflicts are rare; checks at commit. Best for low-contention, read-heavy workloads.",
    "Pessimistic costs less wasted work but more lock overhead. Optimistic costs more wasted work on conflicts but lower per-transaction overhead. Match the strategy to the workload.",
    "Profile your workload. If conflicts are frequent, pessimistic. If conflicts are rare and reads dominate, optimistic.",
    "Using pessimistic concurrency control for analytical queries — this serializes reads unnecessarily and tanks throughput.",
    "Frame the choice in terms of conflict probability. State assumptions explicitly.",
    6,
    ["concurrency control"]
  ),
  q(
    30,
    "topic-txn",
    "hard",
    "scenario",
    "medium",
    "Design a deadlock prevention strategy for a banking database with high concurrent transfers between accounts. Discuss the trade-off between prevention and detection.",
    "Prevention: impose a global lock ordering (always lock lower account_id first), use wait-die or wound-wait schemes based on transaction timestamps. Detection: maintain a wait-for graph; run a background cycle-detection; abort the youngest transaction on cycle. Trade-off: prevention is cheap on common paths but can cause unnecessary aborts in low-conflict workloads; detection aborts only when needed but adds graph-maintenance overhead.",
    "Prevention trades wasted aborts for simplicity. Detection trades overhead for fewer aborts. For a high-conflict banking workload, prevention with a strict lock order is usually preferred.",
    "Decide based on conflict frequency and cost of false aborts. For money-moving systems, prefer correctness over throughput.",
    "Choosing detection without a deadlock-handling protocol — detection without action is just observation.",
    "Always quantify the trade-off: 'prevention costs X aborts per million transactions; detection costs Y CPU per second.'",
    8,
    ["deadlock", "prevention"]
  ),
];

// =====================================================
// Practice pack
// =====================================================
export const seedPracticePack: PracticePack = {
  id: "pack-dbms-midterm",
  courseName: "Database Management Systems",
  examName: "Midterm",
  examDate: "2026-09-15",
  instructor: "Dr. S. Akhtar",
  topics: seedTopics,
  questions: seedQuestions,
  files: seedFiles,
  analysis: seedAnalysis,
  createdAt: "2026-08-26T18:30:00Z",
  updatedAt: "2026-08-28T09:00:00Z",
  mastery: 62,
  totalAttempted: 18,
  totalMastered: 11,
};

// =====================================================
// Analytics seeds
// =====================================================
export const seedTopicMastery: TopicMastery[] = [
  { topicId: "topic-er", topicName: "ER Modeling", mastery: 78, attempted: 5, total: 5 },
  { topicId: "topic-ra", topicName: "Relational Algebra", mastery: 71, attempted: 4, total: 4 },
  { topicId: "topic-sql", topicName: "SQL", mastery: 88, attempted: 6, total: 6 },
  { topicId: "topic-fd", topicName: "Functional Dependencies", mastery: 65, attempted: 4, total: 5 },
  { topicId: "topic-norm", topicName: "Normalization", mastery: 54, attempted: 3, total: 5 },
  { topicId: "topic-txn", topicName: "Transactions", mastery: 70, attempted: 2, total: 5 },
];

export const seedDailyActivity: DailyActivity[] = Array.from({ length: 30 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (29 - i));
  const base = Math.sin(i / 4) * 4 + 8 + (i % 5);
  const questions = Math.max(2, Math.floor(base));
  const correct = Math.floor(questions * (0.6 + Math.random() * 0.35));
  return {
    date: date.toISOString().slice(0, 10),
    questionsAttempted: questions,
    correct,
  };
});