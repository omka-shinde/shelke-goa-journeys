import { createFileRoute } from "@tanstack/react-router";
import { OutstationPage } from "@/components/site-pages";

export const Route = createFileRoute("/outstation")({
  head: () => ({ meta: [
    { title: "Outstation Trips from Goa | Shelke Tours & Travels" },
    { name: "description", content: "Request a quote for Goa to Mumbai, Hyderabad, Pune and Konkan journeys with Shelke Tours & Travels." },
    { property: "og:title", content: "Outstation Trips from Goa" },
    { property: "og:description", content: "Plan a comfortable journey from Goa to cities and Konkan destinations." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: OutstationPage,
});