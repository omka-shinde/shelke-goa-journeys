import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CarFront,
  Check,
  Clock3,
  Compass,
  Instagram,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { BookingForm, ContactForm } from "@/components/booking-form";
import { BrandMark, SiteFrame } from "@/components/site-shell";

const instagramUrl = "https://www.instagram.com/mr_royal_e_99";

const services = [
  { title: "Airport transfers", description: "Convenient pickup and drop services for your arrival, departure and onward journey.", icon: "01", image: "/shelke-goa-hero.jpg" },
  { title: "Local sightseeing", description: "Explore Goa’s celebrated beaches, churches, forts, markets and hidden corners.", icon: "02", image: "/shelke-north-goa.jpg" },
  { title: "Outstation trips", description: "Plan one-way and round-trip journeys from Goa to cities and Konkan destinations.", icon: "03", image: "/shelke-south-goa.jpg" },
  { title: "Family & group tours", description: "Tell us about your group and we’ll help you choose a suitable travel category.", icon: "04", image: "/shelke-fleet.jpg" },
  { title: "Customized tour packages", description: "Build a personal itinerary around the places and pace you have in mind.", icon: "05", image: "/shelke-heritage.jpg" },
] as const;

const destinations = [
  { title: "North Goa", places: "Baga · Calangute · Anjuna · Vagator · Chapora Fort", image: "/shelke-north-goa.jpg", number: "01" },
  { title: "South Goa", places: "Colva · Palolem · Agonda · Cabo de Rama · Margao Market", image: "/shelke-south-goa.jpg", number: "02" },
  { title: "Heritage & temples", places: "Basilica of Bom Jesus · Se Cathedral · Shri Mangueshi · Shantadurga", image: "/shelke-heritage.jpg", number: "03" },
  { title: "Nature & adventure", places: "Dudhsagar Falls · Spice plantations · Bondla · Salim Ali · Water sports", image: "/shelke-nature.jpg", number: "04" },
] as const;

const routeOptions = [
  { title: "Goa to Mumbai", details: ["One way or round trip", "Comfortable rides", "Multiple pickup points"] },
  { title: "Goa to Hyderabad", details: ["AC vehicle options", "Experienced drivers", "Safe, reliable travel"] },
  { title: "Goa to Pune", details: ["Doorstep pickup", "Flexible timing", "Request your best quote"] },
  { title: "Konkan routes", details: ["Ratnagiri · Sindhudurg", "Sawantwadi · Malvan", "Dapoli · Devgad"] },
] as const;

const fleetCategories = ["Hatchback", "Sedan", "SUV", "MUV", "Premium family vehicles", "Tempo Traveller / group vehicles"] as const;

function PageIntro({ label, title, description, image }: { label: string; title: string; description: string; image?: string }) {
  return (
    <section className={`page-intro${image ? " page-intro--image" : ""}`}>
      {image ? <img src={image} alt="" width={1536} height={1024} fetchPriority="high" /> : null}
      <div className="container page-intro__inner">
        <p className="eyebrow eyebrow--gold">{label}</p>
        <h1>{title}</h1>
        <p className="page-intro__description">{description}</p>
        <Link className="button button--gold" to="/booking">Plan your journey <ArrowUpRight aria-hidden="true" size={17} /></Link>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, description, align = "left" }: { eyebrow: string; title: string; description?: string; align?: "left" | "center" }) {
  return (
    <div className={`section-heading${align === "center" ? " section-heading--center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

function TrustStrip() {
  const items = [
    { title: "Safe & reliable", icon: ShieldCheck },
    { title: "On-time service", icon: Clock3 },
    { title: "Comfortable rides", icon: CarFront },
    { title: "Best price on request", icon: Sparkles },
  ];
  return (
    <div className="trust-strip">
      <div className="container trust-strip__grid">
        {items.map(({ title, icon: Icon }) => <div className="trust-item" key={title}><Icon aria-hidden="true" size={20} /><span>{title}</span></div>)}
      </div>
    </div>
  );
}

function ServiceCards({ featured = false }: { featured?: boolean }) {
  return (
    <div className={`service-grid${featured ? " service-grid--featured" : ""}`}>
      {services.map((service) => (
        <article className="service-card" key={service.title}>
          <div className="service-card__image-wrap">
            <img src={service.image} alt="" width={1536} height={1024} loading="lazy" />
            <span className="service-card__number">{service.icon}</span>
          </div>
          <div className="service-card__body">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <Link className="text-link" to="/booking">Book now <ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
        </article>
      ))}
    </div>
  );
}

function DestinationCards() {
  return (
    <div className="destination-grid">
      {destinations.map((destination) => (
        <article className="destination-card" key={destination.title}>
          <img src={destination.image} alt="" width={1536} height={1024} loading="lazy" />
          <div className="destination-card__overlay">
            <span className="destination-card__number">{destination.number}</span>
            <h3>{destination.title}</h3>
            <p>{destination.places}</p>
            <Link className="destination-card__link" to="/booking">Explore with us <ArrowUpRight aria-hidden="true" size={15} /></Link>
          </div>
        </article>
      ))}
    </div>
  );
}

function RouteCards() {
  return (
    <div className="route-grid">
      {routeOptions.map((route) => (
        <article className="route-card" key={route.title}>
          <div className="route-card__icon"><MapPin aria-hidden="true" size={20} /></div>
          <h3>{route.title}</h3>
          <ul>{route.details.map((detail) => <li key={detail}><Check aria-hidden="true" size={15} />{detail}</li>)}</ul>
          <Link className="text-link" to="/booking">Request a quote <ArrowRight aria-hidden="true" size={16} /></Link>
        </article>
      ))}
    </div>
  );
}

function WhyChooseUs() {
  const values = [
    [ShieldCheck, "Safe & reliable travel", "Thoughtful service from pickup through arrival."],
    [Compass, "Goa local knowledge", "Explore familiar landmarks and plan the places you care about."],
    [Clock3, "On-time pickup", "Share your schedule and pickup details when you request a quote."],
    [CarFront, "Comfort-led journeys", "Choose a vehicle category that fits your trip and group."],
    [Sparkles, "Clear quotations", "Tell us what you need and ask for the trip price before confirming."],
    [UsersRound, "Personal service", "Family travel, group outings and custom itineraries are welcome."],
  ] as const;
  return (
    <div className="why-grid">
      {values.map(([Icon, title, text]) => <article className="why-card" key={title}><span className="why-card__icon"><Icon aria-hidden="true" size={22} /></span><div><h3>{title}</h3><p>{text}</p></div></article>)}
    </div>
  );
}

function QuoteCta({ dark = false }: { dark?: boolean }) {
  return (
    <section className={`quote-cta${dark ? " quote-cta--dark" : ""}`}>
      <div className="container quote-cta__inner">
        <div><p className="eyebrow eyebrow--gold">Goa &amp; journeys across India</p><h2>Your next journey starts with a conversation.</h2><p>Share your route and travel details. Our team will help with a quotation.</p></div>
        <Link className="button button--gold" to="/booking">Request a quote <ArrowUpRight aria-hidden="true" size={17} /></Link>
      </div>
    </section>
  );
}

function InstagramSection() {
  return (
    <section className="instagram-section">
      <div className="container instagram-section__inner">
        <div className="instagram-section__copy"><span className="instagram-icon"><Instagram aria-hidden="true" size={22} /></span><p className="eyebrow">A little inspiration for the road</p><h2>Follow our travel journey</h2><p>Find Shelke Tours &amp; Travels on Instagram and keep exploring Goa with us.</p><a className="button button--outline-light" href={instagramUrl} target="_blank" rel="noreferrer">Visit Instagram <ArrowUpRight aria-hidden="true" size={16} /></a></div>
        <a className="instagram-qr" href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Open Shelke Tours & Travels on Instagram">
          <img src="/__l5e/assets-v1/e41ecacf-9aeb-40f9-9885-dc36c2b2a8b0/shelke-instagram-qr.png" alt="Instagram QR code for Shelke Tours & Travels" width={320} height={320} loading="lazy" />
          <span>Scan to follow</span>
        </a>
      </div>
    </section>
  );
}

function SampleTestimonials() {
  return (
    <section className="section section--cream">
      <div className="container">
        <SectionHeading eyebrow="Guest notes" title="Good journeys stay with you." description="Sample layout only — verified guest reviews can be added when supplied." align="center" />
        <div className="testimonial-grid">
          {[1, 2, 3].map((item) => <article className="testimonial-card" key={item}><span className="sample-label">Sample content</span><p>Replace this sample with a real guest review before publishing.</p><strong>Guest name to be supplied</strong></article>)}
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <SiteFrame>
      <section className="home-hero">
        <img className="home-hero__image" src="/shelke-goa-hero.jpg" alt="Two white travel cars on a palm-lined Goa coastal road at sunset" width={1792} height={1008} fetchPriority="high" />
        <div className="home-hero__shade" />
        <div className="container home-hero__content">
          <div className="home-hero__copy">
            <BrandMark inverse />
            <p className="eyebrow eyebrow--gold">Your Goa journey, thoughtfully planned</p>
            <h1>Explore Goa<br /><em>like never before.</em></h1>
            <p className="home-hero__lead">Discover Goa and beyond with comfortable, safe and reliable travel services.</p>
            <div className="home-hero__actions"><Link className="button button--gold" to="/booking">Book your ride <ArrowUpRight aria-hidden="true" size={17} /></Link><Link className="button button--outline-light" to="/sightseeing">Explore our tours <ArrowRight aria-hidden="true" size={16} /></Link></div>
            <p className="home-hero__script">Your Journey, Our Priority</p>
          </div>
          <div className="home-hero__form"><BookingForm compact /></div>
        </div>
        <a className="home-hero__scroll" href="#discover"><span>Discover Goa</span><ArrowDown aria-hidden="true" size={15} /></a>
      </section>
      <TrustStrip />
      <section className="section section--cream" id="discover"><div className="container"><div className="section-row"><SectionHeading eyebrow="Thoughtful travel, made personal" title="The road to Goa starts here." description="From airport pickup to a day discovering the coast, let's make your time on the road feel easy." /><Link className="text-link section-row__link" to="/about">Get to know us <ArrowRight aria-hidden="true" size={16} /></Link></div><ServiceCards featured /></div></section>
      <section className="section"><div className="container"><div className="section-row"><SectionHeading eyebrow="A little bit of everything" title="Find your Goa." description="Beaches, heritage, quiet nature and lively corners — shape a sightseeing day around what you love." /><Link className="text-link section-row__link" to="/sightseeing">All sightseeing <ArrowRight aria-hidden="true" size={16} /></Link></div><DestinationCards /></div></section>
      <section className="section section--dark"><div className="container"><SectionHeading eyebrow="A good journey is more than the destination" title="Travel with care at every turn." description="Friendly planning, local knowledge and comfort-focused travel for your Goa visit and beyond." /><WhyChooseUs /></div></section>
      <section className="section section--cream"><div className="container"><div className="section-row"><SectionHeading eyebrow="From Goa, further afield" title="Outstation trips, your way." description="Mumbai, Hyderabad, Pune and Konkan routes — share your travel plan and request a quotation." /><Link className="text-link section-row__link" to="/outstation">See all routes <ArrowRight aria-hidden="true" size={16} /></Link></div><RouteCards /></div></section>
      <section className="fleet-teaser"><div className="fleet-teaser__image"><img src="/shelke-fleet.jpg" alt="Illustrative range of vehicle categories for travel" width={1536} height={1024} loading="lazy" /></div><div className="fleet-teaser__copy"><p className="eyebrow eyebrow--gold">Room for the journey</p><h2>Choose what fits your trip.</h2><p>Explore vehicle categories for solo travel, families and groups. Exact vehicle options, capacity and availability are confirmed on enquiry.</p><Link className="button button--gold" to="/fleet">Explore vehicle categories <ArrowUpRight aria-hidden="true" size={17} /></Link></div></section>
      <SampleTestimonials />
      <InstagramSection />
      <QuoteCta dark />
    </SiteFrame>
  );
}

export function AboutPage() {
  return <SiteFrame><PageIntro label="A Goa travel partner" title="Your journey, our priority." description="Shelke Tours & Travels helps guests explore Goa and travel beyond with care, comfort and local perspective." image="/shelke-goa-hero.jpg" /><section className="section"><div className="container about-story"><div><p className="eyebrow">Made for the journey</p><h2>Thoughtful travel, rooted in Goa.</h2></div><div><p>Whether you are arriving at the airport, planning a day of sightseeing or heading out of Goa, start with a conversation about the trip you have in mind.</p><p>We welcome families, groups and custom travel plans. Share your pickup, destination and timing to request a quotation. A form submission is an enquiry only; your trip is not confirmed until the details are agreed with the team.</p><Link className="text-link" to="/booking">Plan a journey <ArrowRight aria-hidden="true" size={16} /></Link></div></div></section><section className="section section--cream"><div className="container"><SectionHeading eyebrow="What matters to us" title="Comfort and clarity, from the first hello." /><WhyChooseUs /></div></section><QuoteCta dark /></SiteFrame>;
}

export function ServicesPage() {
  return <SiteFrame><PageIntro label="Travel services" title="A better way to get there." description="Airport transfers, sightseeing, outstation journeys and travel plans shaped around you." image="/shelke-goa-hero.jpg" /><section className="section section--cream"><div className="container"><ServiceCards featured /></div></section><QuoteCta dark /></SiteFrame>;
}

export function SightseeingPage() {
  return <SiteFrame><PageIntro label="All Goa tours & sightseeing" title="Explore Goa like never before." description="From North Goa's lively beaches to the heritage of Old Goa and the quiet coves of the south, make room for the places that move you." image="/shelke-south-goa.jpg" /><section className="section"><div className="container"><SectionHeading eyebrow="Four ways to explore" title="A day out, the Goa way." description="Choose a region or combine your favourites when you request a sightseeing quote." /><DestinationCards /></div></section><QuoteCta dark /></SiteFrame>;
}

export function OutstationPage() {
  return <SiteFrame><PageIntro label="Out of station from Goa" title="Go further, comfortably." description="From city connections to Konkan coast journeys, tell us where you are headed and request a trip quote." image="/shelke-goa-hero.jpg" /><section className="section section--cream"><div className="container"><SectionHeading eyebrow="Popular journeys" title="Pick a direction." description="One-way and round-trip enquiries welcome. Rates are shared on request; no prices are listed here." /><RouteCards /><p className="route-note">Popular Konkan stops include Ratnagiri, Sindhudurg, Sawantwadi, Malvan, Dapoli and Devgad.</p></div></section><QuoteCta dark /></SiteFrame>;
}

export function FleetPage() {
  return <SiteFrame><PageIntro label="Our vehicle categories" title="Space for every kind of trip." description="Browse illustrative categories, then ask the team about current vehicles, capacity, luggage and availability." image="/shelke-fleet.jpg" /><section className="section section--cream"><div className="container"><div className="fleet-disclaimer"><CarFront aria-hidden="true" size={23} /><p>These are vehicle categories, not a confirmed inventory. Exact models, passenger and luggage capacity, air conditioning and availability are shared when you enquire.</p></div><div className="fleet-category-grid">{fleetCategories.map((category, index) => <article className="fleet-category" key={category}><span>0{index + 1}</span><h2>{category}</h2><p>Ask us to confirm the right option for your route and group.</p><Link className="text-link" to="/booking">Request details <ArrowRight aria-hidden="true" size={16} /></Link></article>)}</div></div></section><QuoteCta dark /></SiteFrame>;
}

export function ContactPage() {
  return <SiteFrame><PageIntro label="We’re here to help" title="Let’s talk about your trip." description="Reach Shelke Tours & Travels in Goa and tell us what you are planning." /><section className="section section--cream"><div className="container contact-layout"><div className="contact-details"><p className="eyebrow">Shelke Tours &amp; Travels</p><h2>Goa, India</h2><p>For a quick conversation, choose either WhatsApp number. Your message opens ready to send; nothing is sent until you press Send in WhatsApp.</p><a href="https://wa.me/919673736248?text=Hello%20Shelke%20Tours%20%26%20Travels%2C%20I%20would%20like%20to%20enquire%20about%20a%20trip." className="contact-number"><MessageCircle aria-hidden="true" size={20} />+91 96737 36248<ArrowUpRight aria-hidden="true" size={15} /></a><a href="https://wa.me/918080181161?text=Hello%20Shelke%20Tours%20%26%20Travels%2C%20I%20would%20like%20to%20enquire%20about%20a%20trip." className="contact-number"><MessageCircle aria-hidden="true" size={20} />+91 80801 81161<ArrowUpRight aria-hidden="true" size={15} /></a><a href={instagramUrl} className="text-link" target="_blank" rel="noreferrer">Follow us on Instagram <ArrowUpRight aria-hidden="true" size={15} /></a></div><ContactForm /></div></section><InstagramSection /></SiteFrame>;
}

export function BookingPage() {
  return <SiteFrame><PageIntro label="Start planning" title="Tell us about your journey." description="Share a few trip details and request a quotation. Your booking is not confirmed until our team agrees the details with you." /><section className="section section--cream"><div className="container booking-page-layout"><div className="booking-aside"><p className="eyebrow">Your journey, our priority</p><h2>One conversation can take you anywhere.</h2><p>Complete the form, then choose which Shelke Tours &amp; Travels WhatsApp number to send your enquiry to. Your details are also saved privately for the business to follow up.</p><span><ShieldCheck aria-hidden="true" size={18} /> Enquiry only — not a confirmed booking</span></div><BookingForm /></div></section></SiteFrame>;
}