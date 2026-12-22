import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site-pages";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shelke Tours & Travels | Explore Goa Like Never Before" },
      { name: "description", content: "Discover Goa and beyond with comfortable, safe and reliable travel services from Shelke Tours & Travels. Request a trip quote on WhatsApp." },
      { property: "og:title", content: "Shelke Tours & Travels | Explore Goa Like Never Before" },
      { property: "og:description", content: "Goa sightseeing, airport transfers and journeys across India. Your Journey, Our Priority." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});
