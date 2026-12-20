import Ask from "@/components/Ask";
import { education, links, projects, roles, skills } from "@/lib/profile";

const nav = [["Projects", "projects"], ["Experience", "work"], ["Skills", "skills"], ["Contact", "contact"]];

function Step({ title, note, tone = "plain" }: { title: string; note: string; tone?: "plain" | "code" | "person" }) {
  const look = { plain: "bg-white", code: "bg-plum text-white", person: "bg-marigold" }[tone];
  return (
    <li className={`flex-1 rounded-xl px-4 py-3 ${look}`}>
      <strong className="block font-semibold">{title}</strong>
      <span className="text-[.9375rem] leading-snug">{note}</span>
    </li>
  );
}

function Bar({ name, n }: { name: string; n: number }) {
  return (
    <div>
      <p className="flex items-baseline justify-between gap-4">
        <span>{name}</span>
        <span className="font-display text-2xl font-bold">{n} of 37</span>
      </p>
      <div className="mt-1 h-4 rounded bg-white">
        <div className="h-4 rounded bg-plum" style={{ width: `${(n / 37) * 100}%` }} />
      </div>
    </div>
  );
}

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className="inline-flex min-h-11 items-center font-semibold text-plum underline decoration-2 underline-offset-4 hover:decoration-marigold">{children}</a>
);

export default function Page() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-white focus:p-3">Skip to content</a>
      <header className="band sticky top-0 z-10 flex flex-wrap items-center justify-between gap-x-6 bg-white py-2">
        <a href="#main" className="inline-flex min-h-11 items-center font-display text-lg font-bold">Vyshnavi Moparthi</a>
        <nav aria-label="Main" className="-mx-2 flex">
          {nav.map(([name, id]) => (
            <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center rounded-lg px-2 text-[.9375rem] font-medium hover:text-plum hover:underline sm:px-3 sm:text-base">{name}</a>
          ))}
        </nav>
      </header>

      <main id="main">
        <section className="band relative grid items-center gap-10 overflow-hidden bg-blush py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-20">
          <svg aria-hidden="true" viewBox="0 0 600 600" className="pointer-events-none absolute -right-80 -top-24 lg:-right-[34rem] xl:-right-80 h-[130%] text-blush-deep" fill="none" stroke="currentColor" strokeWidth="34">
            <path d="M-40 300H140C230 300 200 120 300 120H640M140 300C230 300 200 300 300 300H640M140 300C230 300 200 480 300 480H640" />
            <g fill="currentColor" stroke="none"><circle cx="140" cy="300" r="46" /><circle cx="330" cy="120" r="46" /><circle cx="330" cy="300" r="46" /><circle cx="330" cy="480" r="46" /></g>
          </svg>
          <div className="relative">
            <h1 className="text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-[1.05] text-plum">I build AI agents, and the checks that make them safe to use.</h1>
            <p className="mt-5 max-w-[34rem] text-lg">I’m Vyshnavi, an AI engineer in Dallas with 5+ years in machine learning and generative AI. I take systems from business requirements to production: agents, RAG, APIs and the apps people use.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={`mailto:${links.email}`} className="inline-flex min-h-12 items-center rounded-xl bg-marigold px-6 font-semibold text-ink hover:bg-marigold-deep">Email me</a>
              <a href={links.resume} target="_blank" className="inline-flex min-h-12 items-center rounded-xl px-6 font-semibold ring-2 ring-inset ring-plum text-plum hover:bg-plum hover:text-white">Resume (PDF)</a>
            </div>
          </div>
          <div className="relative"><Ask /></div>
        </section>

        <section id="projects" aria-labelledby="projects-h" className="band py-16 lg:py-20">
          <h2 id="projects-h" className="text-4xl font-bold">Projects</h2>
          <article id="claimpilot" className="mt-8 rounded-3xl bg-blush p-6 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
              <div>
                <h3 className="text-3xl font-bold">ClaimPilot</h3>
                <p className="mt-3 max-w-[38rem] text-lg">A team of agents that processes auto insurance claims. They read the claim, check the policy and look for fraud. They never decide about money.</p>
                <p className="mt-3 max-w-[38rem]">One bad approval got past it in testing, so every automatic approval now gets a second check. I haven’t re-run all 37 claims since adding it.</p>
                <p className="mt-3 text-soft">LangGraph, Gemini, FastAPI, Postgres, Docker</p>
                <Out href={projects.claimpilot}>ClaimPilot on GitHub</Out>
              </div>
              <div className="space-y-5 self-center">
                <p className="font-semibold">Correct decision and payout on hard test claims</p>
                <Bar name="Agents with rules" n={36} />
                <Bar name="Keyword baseline" n={4} />
                <p className="text-sm text-soft">Claims written for this project, not real customer data.</p>
              </div>
            </div>
            <ol aria-label="How a claim moves through ClaimPilot" className="mt-9 flex flex-col gap-2 md:flex-row">
              <Step title="Read" note="An agent pulls facts from the customer’s words" />
              <Step title="Check" note="Coverage and fraud agents work side by side" />
              <Step title="Decide" note="Rules in code set the decision and payout" tone="code" />
              <Step title="Review" note="Risky claims and denials wait for a person" tone="person" />
              <Step title="Reply" note="An agent writes the customer letter" />
            </ol>
          </article>

          <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
            <article id="minicode" className="flex flex-col items-start">
              <h3 className="text-2xl font-bold">mini-code-agent</h3>
              <p className="mt-2">A coding assistant made of four agents: planner, researcher, coder and reviewer, all working through MCP tool servers. A change is accepted only when the real tests pass and the reviewer approves. Agents can’t edit the tests.</p>
              <p className="mt-3 text-soft">Python, MCP, RAG, hidden-test benchmarks</p>
              <Out href={projects.minicode}>mini-code-agent on GitHub</Out>
            </article>
            <article id="docqa" className="flex flex-col items-start">
              <h3 className="text-2xl font-bold">rag-document-qa</h3>
              <p className="mt-2">Answers questions over your documents, cites its sources, and says “I don’t know” when the evidence is weak. It scored 0.97 citation precision on my own 20-question test set, and the build fails if quality drops.</p>
              <p className="mt-3 text-soft">Python, FastAPI, hybrid search, evaluation in CI</p>
              <Out href={projects.docqa}>rag-document-qa on GitHub</Out>
            </article>
          </div>
        </section>

        <section id="work" aria-labelledby="work-h" className="band border-t border-line py-16 lg:py-20">
          <h2 id="work-h" className="text-4xl font-bold">Experience</h2>
          <ol className="mt-8 space-y-12">
            {roles.map((r) => (
              <li key={r.title} className="grid gap-3 md:grid-cols-[18rem_1fr] md:gap-12">
                <div>
                  <h3 className="text-xl font-bold leading-snug">{r.title}</h3>
                  <p className="mt-1 text-soft">{r.dates}</p>
                </div>
                <div className="max-w-[44rem]">
                  <p className="font-medium">{r.about}</p>
                  <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-marigold-deep">
                    {r.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="skills" aria-labelledby="skills-h" className="band border-t border-line py-16 lg:py-20">
          <h2 id="skills-h" className="text-4xl font-bold">Skills</h2>
          <dl className="mt-8 grid gap-x-16 gap-y-8 md:grid-cols-2">
            {skills.map(([k, v]) => (
              <div key={k}>
                <dt className="font-display text-xl font-bold">{k}</dt>
                <dd className="mt-1">{v}</dd>
              </div>
            ))}
          </dl>
          <h2 id="education" className="mt-16 text-4xl font-bold">Education</h2>
          <ul className="mt-6 grid gap-x-16 gap-y-6 md:grid-cols-2">
            {education.map(([degree, school, years]) => (
              <li key={degree}>
                <p className="font-display text-xl font-bold leading-snug">{degree}</p>
                <p className="mt-1">{school}</p>
                <p className="text-soft">{years}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="contact" className="band bg-plum py-16 text-white">
        <h2 className="text-4xl font-bold">Hiring for an AI team?</h2>
        <p className="mt-3 max-w-[36rem] text-lg text-white/90">I’m open to AI and machine learning engineering roles. Read my resume, or send me a note.</p>
        <p className="mt-6"><a href={`mailto:${links.email}`} className="inline-flex min-h-11 items-center font-display text-[clamp(1.1rem,4.4vw,1.75rem)] font-bold text-marigold underline decoration-2 underline-offset-8 [overflow-wrap:anywhere]">{links.email}</a></p>
        <p className="mt-6 flex gap-6">
          <a href={links.resume} target="_blank" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Resume (PDF)</a>
          <a href={links.linkedin} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">LinkedIn</a>
          <a href={links.github} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">GitHub</a>
        </p>
      </footer>
    </>
  );
}
