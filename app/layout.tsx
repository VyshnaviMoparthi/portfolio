import type { Metadata } from "next";
import "@fontsource-variable/familjen-grotesk/wght.css";
import "@fontsource-variable/hanken-grotesk/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vyshnavi Moparthi, AI engineer",
  description: "AI engineer in Dallas building LLM agents, RAG systems and the evaluations that keep them reliable.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
