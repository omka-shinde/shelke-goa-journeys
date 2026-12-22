import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/site-pages";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact Shelke Tours & Travels | Goa" },
    { name: "description", content: "Contact Shelke Tours & Travels in Goa by WhatsApp or send a travel enquiry." },
    { property: "og:title", content: "Contact Shelke Tours & Travels" },
    { property: "og:description", content: "Reach our Goa travel team and tell us about your trip." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ContactPage,
});