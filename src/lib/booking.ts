import { z } from "zod";

export const vehicleTypes = [
  "Hatchback",
  "Sedan",
  "SUV",
  "MUV",
  "Premium family vehicle",
  "Tempo Traveller / group vehicle",
] as const;

export const tripTypes = ["One Way", "Round Trip"] as const;

const indianPhone = z
  .string()
  .trim()
  .max(20, "Enter a phone number with no more than 20 characters.")
  .refine((value) => {
    const digits = value.replace(/\D/g, "");
    return (
      (digits.length === 10 && /^[6-9]/.test(digits)) ||
      (digits.length === 12 && digits.startsWith("91") && /^[6-9]/.test(digits.slice(2)))
    );
  }, "Enter a valid Indian mobile number.");

export const bookingSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100, "Name is too long."),
  phone: indianPhone,
  pickupLocation: z.string().trim().min(2, "Enter a pickup location.").max(120),
  dropLocation: z.string().trim().min(2, "Enter a drop location.").max(120),
  travelDate: z.string().trim().min(1, "Choose a travel date.").max(20),
  travelTime: z.string().trim().min(1, "Choose a pickup time.").max(20),
  passengers: z.coerce.number().int("Enter a whole number.").min(1, "At least one passenger is required.").max(500),
  vehicleType: z.enum(vehicleTypes, { error: "Choose a vehicle type." }),
  tripType: z.enum(tripTypes, { error: "Choose a trip type." }),
  website: z.string().trim().max(120).optional().default(""),
});

export type BookingEnquiry = z.infer<typeof bookingSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100, "Name is too long."),
  phone: indianPhone,
  email: z
    .string()
    .trim()
    .max(254, "Email address is too long.")
    .refine((value) => value === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), "Enter a valid email address."),
  message: z.string().trim().min(5, "Write a short message.").max(1000, "Message is too long."),
  website: z.string().trim().max(120).optional().default(""),
});

export type ContactEnquiry = z.infer<typeof contactSchema>;

export const whatsappContacts = [
  { label: "+91 96737 36248", phone: "919673736248" },
  { label: "+91 80801 81161", phone: "918080181161" },
] as const;

export function createWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, "");
  if (!/^91[6-9]\d{9}$/.test(digits)) {
    throw new Error("A valid Indian WhatsApp number is required.");
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildBookingMessage(enquiry: BookingEnquiry): string {
  return [
    "Hello Shelke Tours & Travels,",
    "",
    "I would like to enquire about a trip.",
    "",
    `Name: ${enquiry.name}`,
    `Phone: ${enquiry.phone}`,
    `Pickup: ${enquiry.pickupLocation}`,
    `Drop: ${enquiry.dropLocation}`,
    `Date: ${enquiry.travelDate}`,
    `Time: ${enquiry.travelTime}`,
    `Passengers: ${enquiry.passengers}`,
    `Vehicle: ${enquiry.vehicleType}`,
    `Trip Type: ${enquiry.tripType}`,
    "",
    "Please share the best quotation.",
    "",
    "Thank you.",
  ].join("\n");
}

export function buildContactMessage(enquiry: ContactEnquiry): string {
  return [
    "Hello Shelke Tours & Travels,",
    "",
    "I have a travel enquiry.",
    "",
    `Name: ${enquiry.name}`,
    `Phone: ${enquiry.phone}`,
    ...(enquiry.email ? [`Email: ${enquiry.email}`] : []),
    `Message: ${enquiry.message}`,
  ].join("\n");
}