import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { notifyOwner } from "@lovable.dev/email-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
import { bookingSchema, contactSchema } from "@/lib/booking";

const enquirySchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("booking"), details: bookingSchema }),
  z.object({ type: z.literal("contact"), details: contactSchema }),
]);

export const saveTravelEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => enquirySchema.parse(input))
  .handler(async ({ data }) => {
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key) {
      return { ok: false as const, message: "Enquiries are temporarily unavailable. Please contact us on WhatsApp." };
    }

    const { website: honeypot, ...details } = data.details;
    const id = crypto.randomUUID();
    const supabase = createClient<Database>(url, key, {
      auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    });

    const phoneDigits = details.phone.replace(/\D/g, "");
    const phone = phoneDigits.startsWith("91") ? phoneDigits : `91${phoneDigits}`;

    const row =
      data.type === "booking"
        ? {
            id,
            enquiry_type: "booking" as const,
            name: details.name,
            phone,
            pickup_location: details.pickupLocation,
            drop_location: details.dropLocation,
            travel_date: details.travelDate,
            pickup_time: details.travelTime,
            passengers: details.passengers,
            vehicle_type: details.vehicleType,
            trip_type: details.tripType,
          }
        : {
            id,
            enquiry_type: "contact" as const,
            name: details.name,
            phone,
            email: details.email || null,
            message: details.message,
          };

    const { error } = await supabase.from("travel_enquiries").insert(row);
    if (error) {
      console.error("Travel enquiry could not be saved.");
      return { ok: false as const, message: "We couldn't save your enquiry. Please contact us on WhatsApp." };
    }

    if (honeypot) return { ok: true as const, submissionId: id };

    const summary =
      data.type === "booking"
        ? `A booking quote enquiry was received.\n\nName: ${details.name}\nPhone: ${phone}\nPickup: ${details.pickupLocation}\nDrop: ${details.dropLocation}\nDate: ${details.travelDate}\nTime: ${details.travelTime}\nPassengers: ${details.passengers}\nVehicle: ${details.vehicleType}\nTrip type: ${details.tripType}\n\nThis is an enquiry only; no booking is confirmed.`
        : `A contact enquiry was received.\n\nName: ${details.name}\nPhone: ${phone}\nEmail: ${details.email || "Not provided"}\n\nMessage: ${details.message}`;

    await notifyOwner(
      {
        subject: data.type === "booking" ? "New Shelke Tours booking enquiry" : "New Shelke Tours contact enquiry",
        text: summary,
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `travel-enquiry-${id}`,
      },
    );

    return { ok: true as const, submissionId: id };
  });