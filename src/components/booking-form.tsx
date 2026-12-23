import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import {
  bookingSchema,
  buildBookingMessage,
  buildContactMessage,
  contactSchema,
  createWhatsAppUrl,
  tripTypes,
  vehicleTypes,
  whatsappContacts,
} from "@/lib/booking";
import type { ContactEnquiry } from "@/lib/booking";
import type { ZodError } from "zod";
import { saveTravelEnquiry } from "@/lib/enquiries.functions";

type FieldErrors = Record<string, string>;

function collectErrors(error: ZodError): FieldErrors {
  const messages: FieldErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (typeof field === "string" && messages[field] === undefined) {
      messages[field] = issue.message;
    }
  }
  return messages;
}

function readFormValue(data: FormData, key: string): string {
  const value = data.get(key);
  return typeof value === "string" ? value : "";
}

function WhatsAppChoices({ message }: { message: string }) {
  return (
    <div className="whatsapp-choices">
      {whatsappContacts.map((contact) => (
        <a
          className="button button--whatsapp button--small"
          href={createWhatsAppUrl(contact.phone, message)}
          key={contact.phone}
          rel="noreferrer"
          target="_blank"
        >
          <span>Send to {contact.label}</span>
          <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      ))}
    </div>
  );
}

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  return message ? (
    <span className="field-error" id={id}>
      {message}
    </span>
  ) : null;
}

export function BookingForm({ compact = false }: { compact?: boolean }) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [readyMessage, setReadyMessage] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const saveEnquiry = useServerFn(saveTravelEnquiry);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setReadyMessage(null);
    setNotice(null);
    const formData = new FormData(event.currentTarget);
    const result = bookingSchema.safeParse({
      name: readFormValue(formData, "name"),
      phone: readFormValue(formData, "phone"),
      pickupLocation: readFormValue(formData, "pickupLocation"),
      dropLocation: readFormValue(formData, "dropLocation"),
      travelDate: readFormValue(formData, "travelDate"),
      travelTime: readFormValue(formData, "travelTime"),
      passengers: readFormValue(formData, "passengers"),
      vehicleType: readFormValue(formData, "vehicleType"),
      tripType: readFormValue(formData, "tripType"),
    });

    if (!result.success) {
      setErrors(collectErrors(result.error));
      return;
    }

    setErrors({});
    setReadyMessage(buildBookingMessage(result.data));
    setSaving(true);
    try {
      const saved = await saveEnquiry({ data: { type: "booking", details: result.data } });
      if (!saved.ok) setNotice(saved.message);
      else if ("notice" in saved) setNotice(saved.notice);
    } catch {
      setNotice("We couldn't save your enquiry. You can still send it through WhatsApp below.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className={`booking-card${compact ? " booking-card--compact" : ""}`} aria-labelledby="booking-title">
      <div className="booking-card__heading">
        <p className="eyebrow eyebrow--gold">A few details, then you’re on your way</p>
        <h2 id="booking-title">Plan your journey</h2>
        <p>Request a quote from our team. Your trip is not booked until confirmed with us.</p>
      </div>

      <form className="enquiry-form booking-form" noValidate onSubmit={handleSubmit}>
        <label className="form-field form-field--wide" htmlFor="pickupLocation">
          <span>Pickup location</span>
          <input id="pickupLocation" name="pickupLocation" placeholder="Airport, hotel or address" autoComplete="street-address" aria-invalid={Boolean(errors["pickupLocation"])} aria-describedby={errors["pickupLocation"] ? "pickupLocation-error" : undefined} />
          <FieldError id="pickupLocation-error" message={errors["pickupLocation"]} />
        </label>
        <label className="form-field form-field--wide" htmlFor="dropLocation">
          <span>Drop location</span>
          <input id="dropLocation" name="dropLocation" placeholder="Where would you like to go?" aria-invalid={Boolean(errors["dropLocation"])} aria-describedby={errors["dropLocation"] ? "dropLocation-error" : undefined} />
          <FieldError id="dropLocation-error" message={errors["dropLocation"]} />
        </label>
        <label className="form-field" htmlFor="travelDate">
          <span>Travel date</span>
          <input id="travelDate" name="travelDate" type="date" aria-invalid={Boolean(errors["travelDate"])} aria-describedby={errors["travelDate"] ? "travelDate-error" : undefined} />
          <FieldError id="travelDate-error" message={errors["travelDate"]} />
        </label>
        <label className="form-field" htmlFor="travelTime">
          <span>Pickup time</span>
          <input id="travelTime" name="travelTime" type="time" aria-invalid={Boolean(errors["travelTime"])} aria-describedby={errors["travelTime"] ? "travelTime-error" : undefined} />
          <FieldError id="travelTime-error" message={errors["travelTime"]} />
        </label>
        <label className="form-field" htmlFor="passengers">
          <span>Passengers</span>
          <input id="passengers" name="passengers" type="number" min="1" max="500" inputMode="numeric" placeholder="1" aria-invalid={Boolean(errors["passengers"])} aria-describedby={errors["passengers"] ? "passengers-error" : undefined} />
          <FieldError id="passengers-error" message={errors["passengers"]} />
        </label>
        <label className="form-field" htmlFor="vehicleType">
          <span>Vehicle type</span>
          <select id="vehicleType" name="vehicleType" defaultValue="" aria-invalid={Boolean(errors["vehicleType"])} aria-describedby={errors["vehicleType"] ? "vehicleType-error" : undefined}>
            <option value="" disabled>Choose a vehicle</option>
            {vehicleTypes.map((vehicle) => <option key={vehicle} value={vehicle}>{vehicle}</option>)}
          </select>
          <FieldError id="vehicleType-error" message={errors["vehicleType"]} />
        </label>
        <fieldset className="form-field form-field--wide trip-type-field">
          <legend>Trip type</legend>
          <div className="choice-row">
            {tripTypes.map((tripType) => (
              <label className="choice-pill" key={tripType}>
                <input type="radio" name="tripType" value={tripType} />
                <span>{tripType}</span>
              </label>
            ))}
          </div>
          <FieldError id="tripType-error" message={errors["tripType"]} />
        </fieldset>
        <label className="form-field" htmlFor="name">
          <span>Your name</span>
          <input id="name" name="name" autoComplete="name" maxLength={100} placeholder="Full name" aria-invalid={Boolean(errors["name"])} aria-describedby={errors["name"] ? "name-error" : undefined} />
          <FieldError id="name-error" message={errors["name"]} />
        </label>
        <label className="form-field" htmlFor="phone">
          <span>Phone number</span>
          <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={20} placeholder="+91 98765 43210" aria-invalid={Boolean(errors["phone"])} aria-describedby={errors["phone"] ? "phone-error" : undefined} />
          <FieldError id="phone-error" message={errors["phone"]} />
        </label>
        <label className="form-field form-field--trap" htmlFor="bookingWebsite" aria-hidden="true" tabIndex={-1}>
          <span>Leave this field empty</span><input id="bookingWebsite" name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <button className="button button--gold booking-submit" type="submit" disabled={saving}>
          {saving ? "Saving enquiry…" : "Get booking quote"} <ArrowUpRight aria-hidden="true" size={17} />
        </button>
      </form>

      {readyMessage ? (
        <div className="form-success" role="status">
          <div className="form-success__title"><CheckCircle2 aria-hidden="true" size={18} /> Your enquiry is ready</div>
          <p>Choose either number to open WhatsApp and send it. This is a request, not a confirmed booking.</p>
          <WhatsAppChoices message={readyMessage} />
        </div>
      ) : null}
      {notice ? <p className="form-notice" role="status">{notice}</p> : null}
    </section>
  );
}

export function ContactForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [readyMessage, setReadyMessage] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const saveEnquiry = useServerFn(saveTravelEnquiry);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setReadyMessage(null);
    setNotice(null);
    const formData = new FormData(event.currentTarget);
    const result = contactSchema.safeParse({
      name: readFormValue(formData, "contactName"),
      phone: readFormValue(formData, "contactPhone"),
      email: readFormValue(formData, "email"),
      message: readFormValue(formData, "message"),
    });
    if (!result.success) {
      setErrors(collectErrors(result.error));
      return;
    }
    setErrors({});
    const enquiry: ContactEnquiry = result.data;
    setReadyMessage(buildContactMessage(enquiry));
    setSaving(true);
    try {
      const saved = await saveEnquiry({ data: { type: "contact", details: enquiry } });
      if (!saved.ok) setNotice(saved.message);
      else if ("notice" in saved) setNotice(saved.notice);
    } catch {
      setNotice("We couldn't save your enquiry. You can still send it through WhatsApp below.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="contact-form-wrap">
      <form className="enquiry-form contact-form" noValidate onSubmit={handleSubmit}>
        <div className="form-intro">
          <p className="eyebrow eyebrow--gold">We’re happy to help</p>
          <h2>Tell us what you have in mind</h2>
          <p>Share a few details and continue in WhatsApp to send your enquiry.</p>
        </div>
        <label className="form-field" htmlFor="contactName">
          <span>Name</span>
          <input id="contactName" name="contactName" autoComplete="name" maxLength={100} placeholder="Your name" aria-invalid={Boolean(errors["name"])} aria-describedby={errors["name"] ? "contactName-error" : undefined} />
          <FieldError id="contactName-error" message={errors["name"]} />
        </label>
        <label className="form-field" htmlFor="contactPhone">
          <span>Phone</span>
          <input id="contactPhone" name="contactPhone" type="tel" autoComplete="tel" maxLength={20} placeholder="+91 98765 43210" aria-invalid={Boolean(errors["phone"])} aria-describedby={errors["phone"] ? "contactPhone-error" : undefined} />
          <FieldError id="contactPhone-error" message={errors["phone"]} />
        </label>
        <label className="form-field form-field--wide" htmlFor="email">
          <span>Email <small>(optional)</small></span>
          <input id="email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" aria-invalid={Boolean(errors["email"])} aria-describedby={errors["email"] ? "email-error" : undefined} />
          <FieldError id="email-error" message={errors["email"]} />
        </label>
        <label className="form-field form-field--wide" htmlFor="message">
          <span>Message</span>
          <textarea id="message" name="message" rows={5} maxLength={1000} placeholder="Tell us about your trip or question" aria-invalid={Boolean(errors["message"])} aria-describedby={errors["message"] ? "message-error" : undefined} />
          <FieldError id="message-error" message={errors["message"]} />
        </label>
        <label className="form-field form-field--trap" htmlFor="contactWebsite" aria-hidden="true" tabIndex={-1}>
          <span>Leave this field empty</span><input id="contactWebsite" name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <button className="button button--gold booking-submit" type="submit" disabled={saving}>
          {saving ? "Saving enquiry…" : "Continue to WhatsApp"} <ArrowUpRight aria-hidden="true" size={17} />
        </button>
      </form>
      {readyMessage ? (
        <div className="form-success" role="status">
          <div className="form-success__title"><CheckCircle2 aria-hidden="true" size={18} /> Your message is ready</div>
          <p>Choose either number to open WhatsApp and send it. The message is not sent until you press send there.</p>
          <WhatsAppChoices message={readyMessage} />
        </div>
      ) : null}
      {notice ? <p className="form-notice" role="status">{notice}</p> : null}
    </div>
  );
}