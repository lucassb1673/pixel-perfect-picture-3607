import { createFileRoute } from "@tanstack/react-router";
import { ArchitectureDemo } from "@/components/demos/architecture-demo";
import { pageHead } from "@/lib/studio-config";
export const Route = createFileRoute("/demo/arquitetura")({ head: () => pageHead("Átrio · demonstração de arquitetura"), component: ArchitectureDemo });
