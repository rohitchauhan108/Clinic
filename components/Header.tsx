"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { navLinks, site, waLink } from "@/lib/site";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`logo ${light ? "logo--light" : ""}`} aria-label={`${site.name} — home`}>
      <span className="logo__mark" aria-hidden="true"><Icon name="spine" size={22} /></span>
      <span className="logo__text">
        <strong>Dr. <em>Kailash</em></strong>
        <small>Physiotherapy &amp; Manual Therapy</small>
      </span>
    </Link>
  );
}

export function Socials({ className = "" }: { className?: string }) {
  return (
    <div className={`socials ${className}`}>
      <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Icon name="facebook" size={14} /></a>
      <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Icon name="instagram" size={14} /></a>
      <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Icon name="youtube" size={14} /></a>
      <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><Icon name="whatsapp" size={14} /></a>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 160);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <div className="site-head">
        <div className="topbar">
          <div className="wrap topbar__inner">
            <p><span className="topbar__ic"><Icon name="pin" size={13} /></span>{site.address.line1}, {site.address.short}</p>
            <p className="topbar__mid">Clinic Timing: {site.hoursShort}</p>
            <Socials className="topbar__social" />
          </div>
        </div>

        <div className={`navbar ${stuck ? "navbar--stuck" : ""}`}>
          <div className="navbar__pill">
            <Logo />
            <nav className="nav" aria-label="Main">
              {navLinks.map((l) =>
                l.children ? (
                  <div key={l.href} className="nav__item nav__item--has">
                    <Link href={l.href} className={`nav__link ${isActive(l.href) || pathname.includes("-in-dehradun") ? "is-active" : ""}`}>
                      {l.label} <Icon name="chevD" size={14} />
                    </Link>
                    <div className="nav__drop">
                      {l.children.map((c) => (
                        <Link key={c.href} href={c.href} className={pathname === c.href ? "is-active" : ""}>{c.label}</Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link key={l.href} href={l.href} className={`nav__link ${isActive(l.href) ? "is-active" : ""}`}>{l.label}</Link>
                )
              )}
            </nav>
            <div className="navbar__actions">
              <a href={site.phoneHref} className="navbar__icon" aria-label={`Call ${site.phone}`}><Icon name="phone" size={18} /></a>
              <a href={waLink("Hi Dr. Kailash, I'd like to book an appointment.")} target="_blank" rel="noopener noreferrer" className="navbar__icon" aria-label="WhatsApp"><Icon name="whatsapp" size={18} /></a>
              <Link href="/contact#book" className="abtn abtn--teal abtn--sm navbar__book">
                <span className="abtn__label">Book Now</span>
                <span className="abtn__knob"><Icon name="arrow" size={15} /></span>
              </Link>
              <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
                <Icon name="menu" size={22} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={`drawer ${open ? "drawer--open" : ""}`} aria-hidden={!open}>
        <div className="drawer__backdrop" onClick={() => setOpen(false)} />
        <aside className="drawer__panel" aria-label="Mobile menu">
          <div className="drawer__head">
            <Logo />
            <button className="burger" aria-label="Close menu" onClick={() => setOpen(false)}><Icon name="x" size={22} /></button>
          </div>
          <nav className="drawer__nav">
            {navLinks.map((l) =>
              l.children ? (
                <div key={l.href} className={`drawer__group ${sub ? "is-open" : ""}`}>
                  <button onClick={() => setSub((v) => !v)} aria-expanded={sub}>{l.label} <Icon name="chevD" size={18} /></button>
                  <div className="drawer__sub"><div>
                    {l.children.map((c) => <Link key={c.href} href={c.href}>{c.label}</Link>)}
                  </div></div>
                </div>
              ) : (
                <Link key={l.href} href={l.href}>{l.label}</Link>
              )
            )}
          </nav>
          <div className="drawer__foot">
            <a href={site.phoneHref} className="abtn abtn--dark"><span className="abtn__label">{site.phone}</span><span className="abtn__knob"><Icon name="phone" size={16} /></span></a>
            <Socials />
          </div>
        </aside>
      </div>
    </>
  );
}
