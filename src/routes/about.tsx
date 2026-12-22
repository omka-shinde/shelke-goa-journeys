import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site-pages";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About Shelke Tours & Travels | Goa" },
    { name: "description", content: "Meet Shelke Tours & Travels, your Goa-based partner for comfortable local and outstation journeys." },
    { property: "og:title", content: "About Shelke Tours & Travels" },
    { property: "og:description", content: "Your Journey, Our Priority. Explore Goa and beyond with a local travel team." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: AboutPage,
});