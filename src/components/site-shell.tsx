import { useState } from "react";
import { ArrowUpRight, Instagram, Menu, MessageCircle, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { createWhatsAppUrl, whatsappContacts } from "@/lib/booking";

const navItems = [
  { to: "/about", label: "About" },
  { to: "/sightseeing", label: "Sightseeing" },
  { to: "/services", label: "Services" },
  { to: "/outstation", label: "Outstation" },
  { to: "/fleet", label: "Our fleet" },
  { to: "/contact", label: "Contact" },
] as const;

const instagramUrl = "https://www.instagram.com/mr_royal_e_99";

export function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className={`brand-lockup${inverse ? " brand-lockup--inverse" : ""}`}>
      <svg className="brand-mark" viewBox="0 0 64 64" role="img" aria-label="Shelke crest">
        <path className="brand-mark__wing" d="M7 25 2 17l18 5-10-10 18 7M57 25l5-8-18 5 10-10-18 7" />
        <path className="brand-mark__shield" d="M32 8 48 14v16c0 12-7 20-16 26-9-6-16-14-16-26V14z" />
        <path className="brand-mark__crown" d="m24 8 3-5 5 4 5-4 3 5M24 8h16" />
        <text className="brand-mark__letter" x="32" y="39" textAnchor="middle">S</text>
        <path className="brand-mark__starline" d="M20 53h5m14 0h5" />
      </svg>
      <span className="brand-lockup__copy">
        <span className="brand-lockup__name">Shelke</span>
        <span className="brand-lockup__descriptor">Tours &amp; Travels</span>
      </span>
    </span>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-utility">
        <div className="container site-utility__inner">
          <span>Serving Goa &amp; journeys across India</span>
          <span className="site-utility__tagline">Your Journey, Our Priority</span>
        </div>
      </div>
      <div className="container site-header__main">
        <Link aria-label="Shelke Tours & Travels home" className="brand-link" to="/">
          <BrandMark />
        </Link>
        <button
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav aria-label="Main navigation" className={`site-nav${menuOpen ? " site-nav--open" : ""}`} id="primary-navigation">
          {navItems.map((item) => (
            <Link key={item.to} onClick={() => setMenuOpen(false)} to={item.to}>{item.label}</Link>
          ))}
          <Link className="button button--gold site-nav__cta" onClick={() => setMenuOpen(false)} to="/booking">
            Book your ride <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link aria-label="Shelke Tours & Travels home" className="brand-link" to="/">
            <BrandMark inverse />
          </Link>
          <p className="footer-script">Your Journey, Our Priority</p>
          <p>Thoughtful journeys across Goa and beyond, with comfort and care at every turn.</p>
          <a className="footer-social" href={instagramUrl} rel="noreferrer" target="_blank">
            <Instagram aria-hidden="true" size={18} /> Follow our travel journey <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          <Link to="/about">About us</Link>
          <Link to="/sightseeing">Goa sightseeing</Link>
          <Link to="/services">Our services</Link>
          <Link to="/outstation">Outstation trips</Link>
          <Link to="/fleet">Our fleet</Link>
        </div>
        <div className="footer-column">
          <h2>Plan a trip</h2>
          <Link to="/booking">Request a quote</Link>
          <Link to="/contact">Contact us</Link>
          <a href={createWhatsAppUrl(whatsappContacts[0].phone, "Hello Shelke Tours & Travels, I would like to enquire about a trip.")} rel="noreferrer" target="_blank">WhatsApp us</a>
          <span>Goa, India</span>
        </div>
        <div className="footer-column footer-column--contact">
          <h2>Speak with our team</h2>
          {whatsappContacts.map((contact) => (
            <a href={createWhatsAppUrl(contact.phone, "Hello Shelke Tours & Travels, I would like to enquire about a trip.")} key={contact.phone} rel="noreferrer" target="_blank">
              <MessageCircle aria-hidden="true" size={16} /> {contact.label}
            </a>
          ))}
          <span className="footer-note">Quotes are shared on request. Enquiries do not confirm a booking.</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Shelke Tours &amp; Travels</span>
        <span>Goa, India <span aria-hidden="true">·</span> Travel with care</span>
      </div>
    </footer>
  );
}

function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const message = "Hello Shelke Tours & Travels, I would like to enquire about a trip.";

  return (
    <div className="whatsapp-float">
      {open ? (
        <div className="whatsapp-float__menu" id="whatsapp-options">
          <p>Choose a number to chat</p>
          {whatsappContacts.map((contact) => (
            <a href={createWhatsAppUrl(contact.phone, message)} key={contact.phone} rel="noreferrer" target="_blank">
              <MessageCircle aria-hidden="true" size={16} /> {contact.label} <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          ))}
        </div>
      ) : null}
      <button
        aria-controls="whatsapp-options"
        aria-expanded={open}
        aria-label={open ? "Close WhatsApp contact options" : "Open WhatsApp contact options"}
        className="whatsapp-float__button"
        onClick={() => setOpen((isOpen) => !isOpen)}
        type="button"
      >
        {open ? <X aria-hidden="true" size={22} /> : <MessageCircle aria-hidden="true" size={22} />}
        <span>{open ? "Close" : "Chat with us"}</span>
      </button>
    </div>
  );
}

export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}