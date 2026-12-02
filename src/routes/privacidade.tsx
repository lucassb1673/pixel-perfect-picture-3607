import { createFileRoute } from "@tanstack/react-router";
import { StudioShell } from "@/components/studio/studio-shell";
import { Eyebrow } from "@/components/studio/home-sections";
import { pageHead, studioConfig } from "@/lib/studio-config";

export const Route = createFileRoute("/privacidade")({
  head: () => pageHead("Política de privacidade"),
  component: Page,
});

function Page() {
  return <StudioShell><section className="route-intro"><div className="studio-container"><Eyebrow>Privacidade</Eyebrow><h1>Política de privacidade</h1></div></section><div className="studio-container privacy-copy">
    <h2>Quais informações tratamos</h2><p>As respostas do formulário “Criar meu site” ficam apenas no seu navegador. Elas não são enviadas a nenhum servidor do {studioConfig.name}; apenas montam uma mensagem que você decide enviar pelo WhatsApp.</p>
    <h2>WhatsApp</h2><p>Ao clicar para enviar, você é direcionado ao WhatsApp, que trata a conversa conforme a política própria desse serviço.</p>
    <h2>Medição de visitas</h2><p>Quando houver uma ferramenta de medição configurada, ela registra apenas eventos de navegação e a origem da visita, nunca as respostas do formulário.</p>
    <h2>Demonstrações</h2><p>As demonstrações apresentam empresas fictícias. Nenhuma reserva, agendamento ou contato feito nelas é real ou armazenado.</p>
  </div></StudioShell>;
}
