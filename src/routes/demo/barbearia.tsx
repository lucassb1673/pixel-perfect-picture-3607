import { createFileRoute } from "@tanstack/react-router";
import { BarberDemo } from "@/components/demos/barber-demo";
import { pageHead } from "@/lib/studio-config";
export const Route = createFileRoute("/demo/barbearia")({ head: () => pageHead("Distrito · demonstração de barbearia"), component: BarberDemo });
