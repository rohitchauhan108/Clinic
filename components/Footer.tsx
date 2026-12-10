import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icon";
import { Logo, Socials } from "./Header";
import { CallbackForm } from "./QuickMessage";
import { services, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__band" aria-hidden="true">
        <Image src="/images/clinic.jpeg" alt="" fill sizes="100vw" />
      </div>

      <div className="footer__main">
        <div className="wrap footer__grid">
          <div className="footer__brand">
            <Logo light />
            <p>Leading physiotherapy clinic in Dehradun providing expert treatment with international standards.</p>
            <Socials className="footer__social" />
            <div className="footer__links">
              <div>
                <h3>Clinic</h3>
                <Link href="/about">About Dr. Kailash</Link>
                <Link href="/services">All Services</Link>
                <Link href="/blog">Blog</Link>
                <Link href="/faq">FAQ</Link>
                <Link href="/contact">Contact</Link>
              </div>
              <div>
                <h3>Treatments</h3>
                <Link href="/physiotherapist-in-dehradun">Physiotherapy</Link>
                <Link href="/chiropractor-in-dehradun">Chiropractic</Link>
                {services.slice(0, 3).map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.title}</Link>)}
              </div>
            </div>
          </div>

          <div className="footer__card">
            <h2>We&apos;re Here With Reliable Support Always</h2>
            <p>For prompt assistance and individual attention, get in touch. We&apos;re only a phone call or WhatsApp message away.</p>
            <CallbackForm />
            <div className="footer__contacts">
              <a href={site.phoneHref}><span><Icon name="phone" size={14} /></span>{site.phone}</a>
              <a href={`mailto:${site.email}`}><span><Icon name="mail" size={14} /></span>{site.email}</a>
            </div>
            <div className="footer__contacts footer__contacts--sm">
              <span><span><Icon name="pin" size={14} /></span>{site.address.line1}, {site.address.line2}</span>
              <span><span><Icon name="clock" size={14} /></span>{site.hoursShort} · Sunday closed</span>
            </div>
            <div className="footer__bottom">
              <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
              <p><Link href="/faq">FAQ</Link> | <Link href="/contact">Contact</Link></p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
