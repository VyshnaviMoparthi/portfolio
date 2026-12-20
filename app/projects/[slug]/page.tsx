import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Footer, Header, Out } from "@/components/Site";
import { caseStudies, type Box } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => caseStudies.find((c) => c.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = find((await params).slug);
  return c ? { title: `${c.name}, by Vyshnavi Moparthi`, description: c.tagline } : {};
}

const look = { agent: "bg-white", code: "bg-plum text-white", person: "bg-marigold" };
const by = { agent: "AI agent", code: "Plain code", person: "Person" };

function Node({ b }: { b: Box }) {
  return (
    <div className={`flex flex-1 flex-col rounded-xl px-4 py-3 ${look[b.kind]}`}>
      <span className="text-sm">{b.by ?? by[b.kind]}</span>
      <strong className="font-display text-lg font-bold leading-tight">{b.title}</strong>
      <span className="mt-1 text-[.9375rem] leading-snug">{b.note}</span>
    </div>
  );
}

const H = ({ children }: { children: React.ReactNode }) => <h2 className="text-3xl font-bold">{children}</h2>;

export default async function Page({ params }: Props) {
  const c = find((await params).slug);
  if (!c) notFound();
  const others = caseStudies.filter((o) => o.slug !== c.slug);
  return (
    <>
      <Header />
      <main id="main">
        <section className="band bg-blush py-14 lg:py-16">
          <Out href="/#projects">All projects</Out>
          <h1 className="mt-2 text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-[1.05] text-plum">{c.name}</h1>
          <p className="mt-4 max-w-[44rem] text-xl">{c.tagline}</p>
          <dl className="mt-8 grid gap-6 sm:grid-cols-3">
            {c.facts.map(([n, t]) => (
              <div key={t} className="flex flex-col-reverse justify-end">
                <dt>{t}</dt>
                <dd className="font-display text-3xl font-bold text-plum">{n}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="band grid gap-x-16 gap-y-8 py-14 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <H>The problem</H>
            <p className="mt-3 max-w-[42rem] text-lg">{c.problem}</p>
          </div>
          <div>
            <H>Built with</H>
            <p className="mt-3">{c.stack}</p>
            <Out href={c.repo}>Code on GitHub</Out>
          </div>
        </section>

        <section className="band bg-blush py-14">
          <H>How it works</H>
          <ol className="mt-6 flex flex-col gap-2 lg:flex-row">
            {c.flow.map((stage, i) => (
              <li key={i} className="flex flex-1 flex-col items-stretch gap-2 lg:flex-row">
                {i > 0 && (
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0 rotate-90 self-center text-plum lg:rotate-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 2l6 6-6 6" /></svg>
                )}
                <div className="flex flex-1 flex-col gap-2 sm:max-lg:flex-row">{stage.map((b) => <Node key={b.title} b={b} />)}</div>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-[46rem]">{c.flowNote}</p>
          {c.image && (
            <figure className="mt-10">
              <Image src={c.image.src} alt={c.image.alt} width={c.image.width} height={c.image.height} sizes="(min-width: 1200px) 1152px, 100vw" className="h-auto w-full rounded-xl border border-line" />
              <figcaption className="mt-2 text-sm text-soft">{c.image.caption}</figcaption>
            </figure>
          )}
        </section>

        <section className="band py-14">
          <H>What could go wrong, and what stops it</H>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {c.decisions.map((d) => (
              <li key={d.risk} className="grid gap-x-10 gap-y-1 py-4 md:grid-cols-[1fr_1.4fr_8.5rem] md:items-baseline">
                <strong className="font-semibold">{d.risk}</strong>
                <span>{d.answer}</span>
                <a href={d.file} className="inline-flex min-h-11 items-center font-semibold text-plum underline underline-offset-4 md:min-h-0">{d.file.split("/").pop()}</a>
              </li>
            ))}
          </ul>
        </section>

        <section className="band bg-blush py-14">
          <H>{c.results.title}</H>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr>{c.results.head.map((h, i) => <th key={i} scope="col" className="py-2 pr-4 align-bottom font-semibold">{h || <span className="sr-only">Measure</span>}</th>)}</tr>
              </thead>
              <tbody>
                {c.results.rows.map((r) => (
                  <tr key={r[0]} className="border-t border-plum/25">
                    {r.map((cell, i) => i === 0
                      ? <th key={i} scope="row" className="py-3 pr-4 font-medium">{cell}</th>
                      : <td key={i} className={`py-3 pr-4 ${/^[\d.]+( of \d+)?$/.test(cell) ? "whitespace-nowrap font-display text-lg font-bold text-plum sm:text-xl" : ""}`}>{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 max-w-[46rem]">{c.results.note}</p>
          <p className="mt-3 flex flex-wrap gap-x-6">{c.links.map(([t, u]) => <Out key={u} href={u}>{t}</Out>)}</p>
        </section>

        <section className="band grid gap-x-16 gap-y-12 py-14 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <H>What I learned</H>
            <div className="mt-5 space-y-6">
              {c.lessons.map((l) => (
                <div key={l.title}>
                  <h3 className="text-xl font-bold">{l.title}</h3>
                  <p className="mt-1 max-w-[42rem]">{l.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <H>What it doesn’t do yet</H>
            <ul className="mt-5 list-disc space-y-3 pl-5 marker:text-marigold-deep">{c.limits.map((l) => <li key={l}>{l}</li>)}</ul>
          </div>
        </section>

        <nav aria-label="Other projects" className="band flex flex-wrap items-center gap-x-8 border-t border-line py-6">
          {others.map((o) => <Out key={o.slug} href={`/projects/${o.slug}`}>{o.name}</Out>)}
        </nav>
      </main>
      <Footer />
    </>
  );
}
