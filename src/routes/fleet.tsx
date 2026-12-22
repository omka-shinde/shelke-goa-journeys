import { createFileRoute } from "@tanstack/react-router";
import { FleetPage } from "@/components/site-pages";

export const Route = createFileRoute("/fleet")({
  head: () => ({ meta: [
    { title: "Vehicle Categories | Shelke Tours & Travels" },
    { name: "description", content: "Browse illustrative travel vehicle categories and request current availability and a quote from Shelke Tours & Travels." },
    { property: "og:title", content: "Vehicle Categories" },
    { property: "og:description", content: "Choose a vehicle category for your Goa journey. Exact options are confirmed on enquiry." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: FleetPage,
});