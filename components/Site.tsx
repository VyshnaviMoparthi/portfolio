import { links } from "@/lib/profile";

const nav = [["Projects", "projects"], ["Experience", "work"], ["Skills", "skills"], ["Contact", "contact"]];

export const Out = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className="inline-flex min-h-11 items-center font-semibold text-plum underline decoration-2 underline-offset-4 hover:decoration-marigold">{children}</a>
);

export function Header({ home = false }: { home?: boolean }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-white focus:p-3">Skip to content</a>
      <header className="band sticky top-0 z-10 flex flex-wrap items-center justify-between gap-x-6 bg-white py-2">
        <a href={home ? "#main" : "/"} className="inline-flex min-h-11 items-center font-display text-lg font-bold">Vyshnavi Moparthi</a>
        <nav aria-label="Main" className="-mx-2 flex">
          {nav.map(([name, id]) => (
            <a key={id} href={home || id === "contact" ? `#${id}` : `/#${id}`} className="inline-flex min-h-11 items-center rounded-lg px-2 text-[.9375rem] font-medium hover:text-plum hover:underline sm:px-3 sm:text-base">{name}</a>
          ))}
        </nav>
      </header>
    </>
  );
}

export function Footer() {
  const link = "inline-flex min-h-11 items-center font-semibold underline underline-offset-4";
  return (
    <footer id="contact" className="band bg-plum py-16 text-white">
      <h2 className="text-4xl font-bold">Hiring for an AI team?</h2>
      <p className="mt-3 max-w-[36rem] text-lg text-white/90">I’m open to AI and machine learning engineering roles. Read my resume, or send me a note.</p>
      <p className="mt-6"><a href={`mailto:${links.email}`} className="inline-flex min-h-11 items-center font-display text-[clamp(1.1rem,4.4vw,1.75rem)] font-bold text-marigold underline decoration-2 underline-offset-8 [overflow-wrap:anywhere]">{links.email}</a></p>
      <p className="mt-6 flex flex-wrap gap-x-6">
        <a href={links.resume} download className={link}>Download resume</a>
        <a href={links.linkedin} className={link}>LinkedIn</a>
        <a href={links.github} className={link}>GitHub</a>
      </p>
    </footer>
  );
}
