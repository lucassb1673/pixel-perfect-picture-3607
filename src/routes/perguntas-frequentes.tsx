import { createFileRoute } from "@tanstack/react-router";
import { StudioShell } from "@/components/studio/studio-shell";
import { Eyebrow, FaqSection, FinalCta } from "@/components/studio/home-sections";
import { pageHead } from "@/lib/studio-config";

export const Route = createFileRoute("/perguntas-frequentes")({
  head: () => pageHead("Perguntas frequentes"),
  component: Page,
});

function Page() {
  return <StudioShell><section className="route-intro"><div className="studio-container"><Eyebrow>Perguntas frequentes</Eyebrow><h1>Respostas claras.</h1><p>O que você precisa saber antes de começar seu projeto.</p></div></section><FaqSection/><FinalCta/></StudioShell>;
}
