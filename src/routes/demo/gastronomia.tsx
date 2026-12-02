import { createFileRoute } from "@tanstack/react-router";
import { RestaurantDemo } from "@/components/demos/restaurant-demo";
import { pageHead } from "@/lib/studio-config";
export const Route = createFileRoute("/demo/gastronomia")({ head: () => pageHead("Savorê · demonstração de gastronomia"), component: RestaurantDemo });
