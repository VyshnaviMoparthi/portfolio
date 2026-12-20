// Everything the site and the chat know. Edit this file to change both.

export const links = {
  email: "moparthivyshnavi.work@gmail.com",
  linkedin: "https://www.linkedin.com/in/vyshnavi-moparthi",
  github: "https://github.com/VyshnaviMoparthi",
  resume: "/Vyshnavi_Moparthi_Resume.pdf",
};

export const roles = [
  {
    title: "Software Engineer, Generative AI",
    company: "NTT DATA",
    dates: "Aug 2023 to present",
    about: "An enterprise AI platform for forecasting, risk detection and operations automation.",
    points: [
      "Built stateful agent workflows in LangGraph and MCP, with memory, tool calling, error recovery and guardrails.",
      "Built and deployed RAG over enterprise knowledge sources, improving retrieval accuracy by 14%.",
      "Fine-tuned and deployed Llama 3 on 16,000+ records for risk classification, reaching an F1 score of 0.87.",
      "Connected agents, RAG and ML models to React apps and dashboards through FastAPI, Node.js and Azure Functions.",
      "Set up evaluation and tracing with LangSmith, Ragas, DeepEval and MLflow.",
    ],
  },
  {
    title: "Graduate Research Assistant",
    company: "Eastern Kentucky University",
    dates: "Aug 2022 to May 2023",
    about: "Faculty research in mathematics and computer science.",
    points: [
      "Analyzed and modeled data for a National Institute of Justice research project on fire departments, using Python, Excel and Tableau.",
    ],
  },
  {
    title: "Software Engineer, Machine Learning",
    company: "Zensar Technologies",
    dates: "Jul 2020 to Jul 2022",
    about: "A risk modeling and decision platform for financial services.",
    points: [
      "Built data pipelines with Spark, AWS Glue, S3 and Redshift to prepare data for model training.",
      "Improved recall on high-risk cases by 11% on imbalanced data.",
      "Extracted key fields from 8,000+ documents with BERT and named entity recognition.",
      "Cut profile matching time by nearly 60% with FAISS and embeddings.",
      "Served real-time scoring models on AWS with SageMaker, Lambda and API Gateway.",
    ],
  },
];

export const skills: [string, string][] = [
  ["Agents and LLMs", "LangGraph, LangChain, CrewAI, LlamaIndex, MCP, tool calling, prompt and context engineering, human-in-the-loop, GPT-4o, Llama 3, Gemini"],
  ["RAG and search", "Embeddings, hybrid search, reranking, Azure AI Search, FAISS, pgvector"],
  ["Evaluation and LLMOps", "LangSmith, Ragas, DeepEval, MLflow, guardrails, agent tracing, drift detection"],
  ["Machine learning", "PyTorch, scikit-learn, XGBoost, LightGBM, BERT, Hugging Face, LoRA and QLoRA fine-tuning"],
  ["Apps and APIs", "Python, JavaScript, React, Node.js, FastAPI, REST APIs, OAuth 2.0"],
  ["Cloud and data", "Azure, AWS, Docker, Kubernetes, GitHub Actions, SQL, Spark, AWS Glue, S3, Redshift, Power BI, Tableau"],
];

export const education = [
  ["Master’s in Computer Science, AI and Data Science", "Eastern Kentucky University", "2022 to 2023"],
  ["B.Tech in Computer Science and Systems Engineering", "Sree Vidyanikethan Engineering College", "2016 to 2020"],
];

export const projects = {
  claimpilot: `${links.github}/claimpilot`,
  minicode: `${links.github}/mini-code-agent`,
  docqa: `${links.github}/rag-document-qa`,
};

// The chat may only answer from these. `id` is the section it links to.
export type Source = { id: string; label: string; text: string; keywords: string[] };

export const sources: Source[] = [
  {
    id: "work",
    label: "Experience",
    keywords: ["experience", "work", "job", "career", "role", "years", "production", "impact", "result", "done", "background", "company", "employer", "tuned", "tuning", "llama", "model", "models"],
    text: "Vyshnavi is an AI engineer in Dallas, Texas. She has 5+ years of experience in machine learning and generative AI combined, with the generative AI work starting in 2023. " + roles.map((r) => `${r.title} at ${r.company} (${r.dates}): ${r.about} ${r.points.join(" ")}`).join(" "),
  },
  {
    id: "claimpilot",
    label: "ClaimPilot",
    keywords: ["claimpilot", "claim", "insurance", "project", "best", "human", "safe", "fraud", "agent", "agents", "langgraph"],
    text: "ClaimPilot processes auto insurance claims with a team of LLM agents and a human adjuster. Agents read the claim, check the policy and look for fraud, but a rules engine in plain Python decides the payout. Risky claims wait for a person. In the latest full run (20 December 2026) it got all 37 hard test claims right with 0 unsafe decisions; a keyword baseline got 4 right. The run a day earlier got 36 of 37, and the one miss was paid without review, so a second check now runs before every automatic approval. Model results vary a little between runs, so 37 of 37 is not a promise of perfect accuracy. It cut LLM calls per claim from 12.2 to 8.9. It has 76 automated tests run in CI. Denials, payouts over $5,000, fraud signals and any disagreement go to a human adjuster. Invented policy citations are removed. A paused claim is saved in Postgres and survives restarts. The data is made up and it is not in production. Built with LangGraph, Gemini, FastAPI and Postgres.",
  },
  {
    id: "minicode",
    label: "mini-code-agent",
    keywords: ["code", "coding", "mcp", "mini", "reviewer", "planner", "agents", "tests"],
    text: "mini-code-agent is a multi-agent coding assistant. A planner, researcher, coder and reviewer work through MCP tool servers. A change is accepted only when the real tests pass and the reviewer approves, and agents cannot edit the tests. The orchestrator runs the tests itself instead of trusting the agent, and each agent can use only its own tools. It has 38 automated tests and 3 benchmark tasks with hidden tests. No model score has been published yet.",
  },
  {
    id: "docqa",
    label: "rag-document-qa",
    keywords: ["rag", "document", "documents", "retrieval", "search", "citation", "citations", "hallucination", "evaluate", "evaluation", "evals"],
    text: "rag-document-qa answers questions over documents with citations and says it does not know when the evidence is weak. It merges vector and keyword search. On its own 20-question test set it scored 0.97 citation precision, and the build fails if quality drops. That score is from its offline mode without an LLM, on a fictional company's documents. It has 59 automated tests. Passages that look like hidden instructions never reach the model.",
  },
  {
    id: "skills",
    label: "Skills",
    keywords: ["skill", "skills", "tech", "stack", "tools", "cloud", "aws", "azure", "python", "react", "know", "use", "frontend", "backend"],
    text: skills.map(([k, v]) => `${k}: ${v}.`).join(" "),
  },
  {
    id: "education",
    label: "Education",
    keywords: ["education", "degree", "university", "college", "study", "studied", "master", "masters"],
    text: education.map((e) => e.join(", ")).join(". ") + ".",
  },
  {
    id: "contact",
    label: "Contact",
    keywords: ["contact", "resume", "cv", "email", "hire", "reach", "available", "linkedin", "github", "relocate", "location", "where", "based"],
    text: `Vyshnavi is based in Dallas, Texas and is open to AI and machine learning engineering roles. Email ${links.email} or use LinkedIn. Her resume can be downloaded from the Download resume button at the top of this page.`,
  },
];
