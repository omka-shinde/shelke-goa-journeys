import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/site-pages";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [
    { title: "Travel Services | Shelke Tours & Travels, Goa" },
    { name: "description", content: "Airport transfers, local sightseeing, outstation trips, family tours and customized travel packages from Goa." },
    { property: "og:title", content: "Travel Services in Goa" },
    { property: "og:description", content: "Find the right journey for your Goa visit and beyond." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ServicesPage,
});