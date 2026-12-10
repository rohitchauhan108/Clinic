import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Motion";
import QuickMessage from "@/components/QuickMessage";
import { ArrowBtn, Eyebrow, Hl } from "@/components/SectionHead";
import { PageBanner } from "@/components/Sections";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Book an Appointment",
  description: "Book physiotherapy or chiropractic treatment with Dr. Kailash at 2nd Floor, 90 D, Guru Nanak Vihar, Race Course, Dehradun. Call +91 70788 19026.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  const cards = [
    { icon: "pin", title: "Visit The Clinic", lines: [site.address.line1, site.address.line2], href: site.mapsUrl, cta: "Get Directions" },
    { icon: "phone", title: "Call Or WhatsApp", lines: [site.phone, "Calls & messages during clinic hours"], href: site.phoneHref, cta: "Call Now" },
    { icon: "clock", title: "Opening Hours", lines: site.hours.map((h) => `${h.days}: ${h.time}`), href: "#book", cta: "Book Online" },
    { icon: "mail", title: "Email Us", lines: [site.email, "We reply within one working day"], href: `mailto:${site.email}`, cta: "Send Email" },
  ];
  return (
    <>
      <PageBanner title="Contact *Us*" crumbs={[{ label: "Contact" }]} img="/images/clinic.jpeg" />

      <section className="section">
        <div className="wrap">
          <div className="ccards">
            {cards.map((c, k) => (
              <Reveal key={c.title} className="cinfo" delay={k * 80}>
                <span className="cinfo__icon"><Icon name={c.icon} size={26} /></span>
                <h3>{c.title}</h3>
                {c.lines.map((l) => <p key={l}>{l}</p>)}
                <a href={c.href} className="cinfo__link" {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{c.cta} <Icon name="arrow" size={15} /></a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="book" className="appt-wrap appt-wrap--page"><BookingForm /></section>

      <section className="section">
        <div className="wrap cmap">
          <Reveal className="cmap__form">
            <Eyebrow>Send A Message</Eyebrow>
            <h2><Hl text="Have A *Question?*" /></h2>
            <p className="lead-p">Tell us what&apos;s bothering you and we&apos;ll reply on WhatsApp during clinic hours.</p>
            <QuickMessage />
          </Reveal>
          <Reveal className="cmap__map" delay={100}>
            <iframe title="Map to Dr. Kailash Physiotherapy, Race Course, Dehradun" src={site.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <div className="cmap__pin"><ArrowBtn href={site.mapsUrl} variant="white" icon="pin">Open In Google Maps</ArrowBtn></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
