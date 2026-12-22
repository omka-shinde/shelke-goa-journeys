import { createFileRoute } from "@tanstack/react-router";
import { SightseeingPage } from "@/components/site-pages";

export const Route = createFileRoute("/sightseeing")({
  head: () => ({ meta: [
    { title: "Goa Sightseeing Tours | Shelke Tours & Travels" },
    { name: "description", content: "Explore North and South Goa, heritage churches, temples, waterfalls and nature with a sightseeing quote from Shelke Tours & Travels." },
    { property: "og:title", content: "Goa Sightseeing Tours" },
    { property: "og:description", content: "Beaches, heritage, temples and nature tours across Goa." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: SightseeingPage,
});