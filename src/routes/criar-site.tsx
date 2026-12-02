import { createFileRoute } from "@tanstack/react-router";
import { StudioShell } from "@/components/studio/studio-shell";
import { Configurator } from "@/components/studio/configurator";
import { pageHead } from "@/lib/studio-config";

export const Route = createFileRoute("/criar-site")({
  validateSearch: (search: Record<string, unknown>): { segmento?: string } => typeof search["segmento"] === "string" ? { segmento: search["segmento"] } : {},
  head: () => pageHead("Criar meu site", "Conte sobre seu negócio em poucos passos e envie seu projeto pelo WhatsApp."),
  component: Page,
});

function Page() {
  const { segmento } = Route.useSearch();
  return <StudioShell><Configurator initialSegment={segmento}/></StudioShell>;
}
