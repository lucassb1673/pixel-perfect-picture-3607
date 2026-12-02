import { createFileRoute } from "@tanstack/react-router";
import { StudioShell } from "@/components/studio/studio-shell";
import { Hero, ProjectsSection, TransformationSection, BenefitsSection, CustomSection, ProcessSection, ApprovalSection, FaqSection, ConfiguratorInvitation, FinalCta } from "@/components/studio/home-sections";
import { pageHead, studioConfig } from "@/lib/studio-config";

export const Route = createFileRoute("/")({
  head: () => pageHead(`Sites personalizados para empresas`, studioConfig.description),
  component: Index,
});

function Index() {
  return <StudioShell><Hero/><ProjectsSection/><TransformationSection/><BenefitsSection/><CustomSection/><ProcessSection/><ApprovalSection/><FaqSection/><ConfiguratorInvitation/><FinalCta/></StudioShell>;
}
