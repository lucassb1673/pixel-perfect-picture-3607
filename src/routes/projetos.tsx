import { createFileRoute } from "@tanstack/react-router";
import { StudioShell } from "@/components/studio/studio-shell";
import { Eyebrow, ProjectsSection, FinalCta } from "@/components/studio/home-sections";
import { pageHead } from "@/lib/studio-config";

export const Route = createFileRoute("/projetos")({
  head: () => pageHead("Projetos"),
  component: Page,
});

function Page() {
  return <StudioShell><section className="route-intro"><div className="studio-container"><Eyebrow>Projetos</Eyebrow><h1>Três negócios. Três experiências.</h1><p>Demonstrações conceituais criadas para mostrar como cada identidade pode ganhar uma presença digital própria.</p></div></section><ProjectsSection/><FinalCta/></StudioShell>;
}
