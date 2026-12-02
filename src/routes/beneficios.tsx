import { createFileRoute } from "@tanstack/react-router";
import { StudioShell } from "@/components/studio/studio-shell";
import { Eyebrow, BenefitsSection, FinalCta } from "@/components/studio/home-sections";
import { pageHead } from "@/lib/studio-config";

export const Route = createFileRoute("/beneficios")({
  head: () => pageHead("Benefícios"),
  component: Page,
});

function Page() {
  return <StudioShell><section className="route-intro"><div className="studio-container"><Eyebrow>Benefícios</Eyebrow><h1>Um espaço que é seu.</h1><p>Por que um site profissional continua sendo um dos ativos mais duradouros de um negócio.</p></div></section><BenefitsSection/><FinalCta/></StudioShell>;
}
