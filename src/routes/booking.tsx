import { createFileRoute } from "@tanstack/react-router";
import { BookingPage } from "@/components/site-pages";

export const Route = createFileRoute("/booking")({
  head: () => ({ meta: [
    { title: "Request a Travel Quote | Shelke Tours & Travels" },
    { name: "description", content: "Share your trip details with Shelke Tours & Travels and continue in WhatsApp to request a quotation." },
    { property: "og:title", content: "Request a Travel Quote" },
    { property: "og:description", content: "Tell us where you are going. Every submission is an enquiry, not a confirmed booking." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: BookingPage,
});