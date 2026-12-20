// Case studies. Every claim here comes from the project's own repository; keep it that way.
const gh = "https://github.com/VyshnaviMoparthi";

export type Kind = "agent" | "code" | "person";
export type Box = { kind: Kind; title: string; note: string; by?: string };

export type CaseStudy = {
  slug: string;
  name: string;
  repo: string;
  tagline: string;
  problem: string;
  stack: string;
  facts: [string, string][];
  flow: Box[][];
  flowNote: string;
  image?: { src: string; alt: string; caption: string; width: number; height: number };
  decisions: { risk: string; answer: string; file: string }[];
  results: { title: string; head: string[]; rows: string[][]; note: string };
  lessons: { title: string; text: string }[];
  limits: string[];
  links: [string, string][];
};

const cp = `${gh}/claimpilot/blob/main`;
const mc = `${gh}/mini-code-agent/blob/main`;
const dq = `${gh}/rag-document-qa/blob/main`;

export const caseStudies: CaseStudy[] = [
  {
    slug: "claimpilot",
    name: "ClaimPilot",
    repo: `${gh}/claimpilot`,
    tagline: "LLM agents read insurance claims. Code decides the money. A person signs off on anything risky.",
    problem:
      "Customers describe accidents in their own words, and one detail can change the answer. “A paying passenger the app matched me with” means rideshare, which two of the three plans exclude. An LLM can read that. It shouldn’t be trusted to pay it.",
    stack: "Python, LangGraph, Gemini, FastAPI, Postgres with pgvector, Docker, GitHub Actions",
    facts: [["76", "automated tests, run in CI"], ["6", "tools, each agent gets only its own"], ["12.2 to 8.9", "LLM calls per claim after tuning"]],
    flow: [
      [{ kind: "agent", title: "Intake", note: "Reads the customer’s words and quotes its evidence" }],
      [{ kind: "agent", title: "Coverage", note: "Searches the policy and cites passages" }, { kind: "agent", title: "Fraud", note: "Checks signals and claim history" }],
      [{ kind: "agent", title: "Estimate", note: "Checks the repair bill" }],
      [{ kind: "code", title: "Rules engine", note: "Sets the decision and payout" }],
      [{ kind: "agent", title: "Second check", note: "Before any automatic approval" }, { kind: "person", title: "Adjuster", note: "Denials, payouts over $5,000, fraud signals, doubts" }],
      [{ kind: "agent", title: "Letter", note: "Writes to the customer, amounts checked in code" }],
    ],
    flowNote:
      "A supervisor plans the work and runs coverage and fraud side by side. When a claim needs a person, LangGraph pauses it and keeps its state in Postgres, so it can wait for days and survive a restart.",
    image: {
      src: "/claimpilot-dashboard.webp",
      alt: "Adjuster workspace showing a review queue and one claim, with what each agent found and a recommended payout waiting for a decision",
      caption: "The adjuster’s screen, with made-up claims. Recorded with the offline test model.",
      width: 1400,
      height: 1000,
    },
    decisions: [
      { risk: "The model does the math wrong", answer: "Payouts come only from the rules engine, never from an LLM.", file: `${cp}/src/claimpilot/domain/rules.py` },
      { risk: "An agent cites policy text that doesn’t exist", answer: "Citations are compared with what search returned. Invented ones are removed and flagged.", file: `${cp}/src/claimpilot/agents/nodes.py` },
      { risk: "An agent crashes or disagrees with the rules", answer: "The claim goes to a person, with the reason.", file: `${cp}/src/claimpilot/graph.py` },
      { risk: "A claim waits days for review", answer: "State is saved in Postgres and resumes at the same step.", file: `${cp}/src/claimpilot/checkpoint.py` },
      { risk: "Nobody can explain a decision later", answer: "Every agent step, tool call and adjuster decision is logged.", file: `${cp}/src/claimpilot/audit.py` },
    ],
    results: {
      title: "37 claims written to be hard",
      head: ["", "Keyword baseline", "Gemini agents"],
      rows: [
        ["Vehicle use read correctly", "2 of 37", "36 of 37"],
        ["Correct decision and payout", "4 of 37", "36 of 37"],
        ["Wrong and paid with nobody looking", "20", "1"],
      ],
      note: "Gemini 3.5 Flash-Lite, 19 December 2026. Measured before the second check was added. Re-running the missed claim and 12 tricky ones after the fix gave 0 unsafe decisions. The full 37 haven’t been re-run.",
    },
    lessons: [
      { title: "One claim got paid that shouldn’t have", text: "A customer mentioned “slick tires I run on weekends at the circuit”. The model read it as normal driving, and it was confident. Now every automatic approval gets a second, deliberately suspicious read." },
      { title: "More LLM calls didn’t mean better answers", text: "The supervisor asked the model what to do every round, even when it was obvious. Asking once cut calls per claim by 27%." },
      { title: "One good run proves little", text: "The same claims scored 37 of 37 one day and 36 the next, at temperature 0. So the safety check runs in CI, not once by hand." },
    ],
    limits: [
      "All data is made up, and I wrote the hard claims myself. 37 is enough to find mistakes, not to claim an accuracy rate.",
      "Prompt injection is covered by 8 test claims, and only the baseline has been run on them so far.",
      "It’s a portfolio project, not a production system. Adjusters type a name instead of logging in.",
    ],
    links: [["Evaluation report", `${cp}/evals/REPORT.md`], ["Architecture notes", `${cp}/docs/architecture.md`], ["How it’s evaluated", `${cp}/docs/evaluation.md`], ["CI runs", `${gh}/claimpilot/actions`]],
  },
  {
    slug: "mini-code-agent",
    name: "mini-code-agent",
    repo: `${gh}/mini-code-agent`,
    tagline: "Four agents plan, research, write and review a code change. Real tests decide if it counts.",
    problem:
      "Coding agents will say “tests pass” when they don’t, and the cheapest way to pass a test is to edit it. I wanted to see what it takes to make that impossible.",
    stack: "Python, Model Context Protocol, BM25 search, any OpenAI-compatible model, Weights & Biases",
    facts: [["38", "automated tests"], ["4", "agents, each with its own tool list"], ["3", "benchmark tasks with hidden tests"]],
    flow: [
      [{ kind: "agent", title: "Planner", note: "Reads the code, returns a plan. Can’t write files" }],
      [{ kind: "agent", title: "Researcher", note: "Finds the team rules that apply" }],
      [{ kind: "agent", title: "Coder", note: "Makes the change" }],
      [{ kind: "code", title: "Test gate", note: "Runs the real test suite" }],
      [{ kind: "agent", title: "Reviewer", note: "Checks correctness and team rules" }],
      [{ kind: "code", title: "Accept", note: "Only if tests pass and review approves" }],
    ],
    flowNote:
      "If tests fail or the reviewer finds a problem, the work goes back to the coder, up to a fixed number of rounds. All tools run in separate MCP servers: one for the project files, one for the team handbook.",
    decisions: [
      { risk: "The agent claims tests passed", answer: "The orchestrator runs the tests itself and trusts only the exit code.", file: `${mc}/src/minicode/orchestrator.py` },
      { risk: "The agent edits the tests", answer: "The workspace server refuses any write to the tests folder.", file: `${mc}/src/minicode/servers/workspace.py` },
      { risk: "An agent uses a tool it shouldn’t", answer: "Each agent sees and can call only its own allowlist.", file: `${mc}/src/minicode/mcp/hub.py` },
      { risk: "Files outside the project get touched", answer: "Every path is resolved and must stay inside the project folder.", file: `${mc}/src/minicode/servers/workspace.py` },
      { risk: "A confused model loops forever", answer: "Step limits, a tool-call budget and a cap on review rounds.", file: `${mc}/src/minicode/orchestrator.py` },
    ],
    results: {
      title: "What the benchmark checks",
      head: ["Task", "Type", "Hidden tests look for"],
      rows: [
        ["fix-pagination", "Bug fix", "No repeated or dropped items, page count rounds up"],
        ["reorder-quantity", "New feature", "Formula, rounding rule, input errors"],
        ["config-errors", "Refactor", "Specific errors, logging, no bare except"],
      ],
      note: "A built-in reference solver completes all 3, which proves the pipeline works from end to end. It isn’t a model score, and I haven’t published one yet.",
    },
    lessons: [
      { title: "Visible tests aren’t enough", text: "In config-errors, the visible tests already pass before any change. Only the hidden tests, and the handbook the researcher finds, show what done means." },
      { title: "A gate beats a promise", text: "The test gate isn’t an agent. An LLM can be talked into a wrong answer. An exit code can’t." },
    ],
    limits: ["Three tasks test the harness. They can’t rank models.", "Edits are whole files or exact snippets, which won’t scale well to large files."],
    links: [["Benchmark tasks", `${gh}/mini-code-agent/tree/main/evals/tasks`], ["Orchestrator code", `${mc}/src/minicode/orchestrator.py`], ["CI runs", `${gh}/mini-code-agent/actions`]],
  },
  {
    slug: "rag-document-qa",
    name: "rag-document-qa",
    repo: `${gh}/rag-document-qa`,
    tagline: "Answers questions from your documents, cites every source, and says “I don’t know” when it should.",
    problem:
      "A wrong answer with a citation is worse than no answer, because people believe it. So this is built to refuse when the evidence is weak.",
    stack: "Python, FastAPI, NumPy vector search, BM25, Docker, Prometheus metrics, GitHub Actions",
    facts: [["59", "automated tests"], ["20", "evaluation questions, 3 that must be refused"], ["5", "quality checks that can fail the build"]],
    flow: [
      [{ kind: "code", title: "Vector search", note: "Finds similar meaning" }, { kind: "code", title: "Keyword search", note: "Finds exact names and codes" }],
      [{ kind: "code", title: "Merge", note: "Combines both rankings and drops near-duplicates" }],
      [{ kind: "code", title: "Relevance gate", note: "Weak evidence stops here: “I don’t know”" }],
      [{ kind: "agent", by: "AI model", title: "Answer", note: "Written only from the passages found" }],
      [{ kind: "code", title: "Citation check", note: "No valid citation, no answer" }],
    ],
    flowNote:
      "Documents are split at headings, then into whole sentences, so a passage never mixes topics. Text that looks like a hidden instruction is flagged when it’s added and never reaches the model.",
    decisions: [
      { risk: "Search misses exact codes or paraphrases", answer: "Vector and keyword results are merged with Reciprocal Rank Fusion.", file: `${dq}/src/docqa/retrieval.py` },
      { risk: "The question isn’t covered by the documents", answer: "A relevance gate refuses before the model is asked.", file: `${dq}/src/docqa/service.py` },
      { risk: "A document contains hidden instructions", answer: "Suspicious passages are flagged on upload and kept out of the prompt.", file: `${dq}/src/docqa/guardrails.py` },
      { risk: "Quality slips in a later change", answer: "Five measures run on every push, and the build fails if one drops.", file: `${dq}/src/docqa/evaluation.py` },
    ],
    results: {
      title: "Evaluation on 20 questions",
      head: ["Measure", "Score", "Build fails below"],
      rows: [
        ["Right document found", "1.00", "0.95"],
        ["Right document ranked first (MRR)", "1.00", "0.90"],
        ["Expected facts in the answer", "1.00", "0.90"],
        ["Citation precision", "0.97", "0.90"],
        ["Correct refusals", "1.00", "0.95"],
      ],
      note: "Run with the built-in offline search and answer mode, with no LLM. I wrote the questions against a fictional company’s documents, so this shows the pipeline works, not how it does on your documents.",
    },
    lessons: [
      { title: "Two searches beat one", text: "Vector search handles rephrased questions. Keyword search catches policy names, codes and numbers. Merging ranks avoids comparing scores that mean different things." },
      { title: "Mixing embedding models fails quietly", text: "Vectors from two models look fine together and ruin the results. The index stores which model built it and refuses to load with another." },
    ],
    limits: ["The offline search mode misses pure synonyms, like “vacation” for “paid time off”. An embedding model fixes that.", "The index lives in memory and on disk, which suits one server."],
    links: [["Evaluation questions", `${dq}/data/eval/questions.jsonl`], ["Evaluation code", `${dq}/src/docqa/evaluation.py`], ["CI runs", `${gh}/rag-document-qa/actions`]],
  },
];
