import { createFileRoute } from "@tanstack/react-router";
import { StudioShell } from "@/components/studio/studio-shell";
import { Eyebrow, ProcessSection, ApprovalSection, FinalCta } from "@/components/studio/home-sections";
import { pageHead } from "@/lib/studio-config";

export const Route = createFileRoute("/como-funciona")({
  head: () => pageHead("Como funciona"),
  component: Page,
});

function Page() {
  return <StudioShell><section className="route-intro"><div className="studio-container"><Eyebrow>Como funciona</Eyebrow><h1>Primeiro você vê. Depois decide.</h1><p>Escopo, prazo e investimento combinados antes. Pagamento somente após a aprovação do projeto.</p></div></section><ProcessSection/><ApprovalSection/><FinalCta/></StudioShell>;
}
