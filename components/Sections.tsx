import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icon";
import { Counter, Reveal } from "./Motion";
import SectionHead, { ArrowBtn, Eyebrow, Hl } from "./SectionHead";
import { services, site, type Service } from "@/lib/site";

/* ---------- About intro: centred headline with inline photo pills + stats ---------- */
export function AboutIntro({ showButtons = true }: { showButtons?: boolean }) {
  const stats = [
    { to: site.rating, dec: 1, suffix: "", title: "Google Rating", text: "Patients consistently rate their treatment and care highly." },
    { to: site.reviews, dec: 0, suffix: "+", title: "Happy Reviews", text: "Real Google reviews from patients across Dehradun." },
    { to: site.years, dec: 0, suffix: "+", title: "Years Of Practice", text: "Treating back pain, sports and gym injuries every day." },
    { to: services.length, dec: 0, suffix: "+", title: "Therapy Techniques", text: "From dry needling to drop-table manipulation." },
  ];
  return (
    <section className="about section" id="about">
      <div className="wrap">
        <Reveal className="about__head">
          <Eyebrow>About Us Care</Eyebrow>
          <h2 className="about__title">
            Expert Physiotherapy{" "}
            <span className="ipill"><Image src="/images/clinic.jpeg" alt="" width={160} height={64} /></span>{" "}
            And Chiropractic Care With{" "}
            <span className="ipill ipill--round"><Image src="/images/profile.jpg" alt="" width={72} height={72} /></span>{" "}
            International Training, Refined For Your{" "}
            <span className="ipill"><Image src="/images/dry-needling-dehradun.jpg" alt="" width={160} height={64} /></span>{" "}
            Recovery
          </h2>
        </Reveal>
        <div className="stats4">
          {stats.map((s, k) => (
            <Reveal key={s.title} className="stat4" delay={k * 90}>
              <strong><Counter to={s.to} decimals={s.dec} suffix={s.suffix} /></strong>
              <h3>{s.title}</h3>
              <span className="dotline" aria-hidden="true" />
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
        {showButtons && (
          <Reveal className="about__btns">
            <ArrowBtn href="/about" variant="teal">Know More</ArrowBtn>
            <ArrowBtn href={site.phoneHref} variant="outline" icon="phone">{site.phone}</ArrowBtn>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ---------- Service card ---------- */
export function ServiceCard({ s, tall = false }: { s: Service; tall?: boolean }) {
  return (
    <Link href={`/services/${s.slug}`} className={`scard ${tall ? "scard--tall" : ""} ${s.img ? "" : "scard--noimg"}`}>
      {s.img ? (
        <Image src={s.img} alt={`${s.title} at Dr. Kailash Physiotherapy, Dehradun`} fill sizes="(max-width: 700px) 100vw, 420px" />
      ) : (
        <span className="scard__art" aria-hidden="true"><Icon name={s.icon} size={120} /></span>
      )}
      <div className="scard__body">
        <div>
          <h3>{s.title}</h3>
          <p>{s.short.length > 70 ? s.short.slice(0, 68).trimEnd() + "…" : s.short}</p>
        </div>
        <span className="scard__btn" aria-hidden="true"><Icon name="arrow" size={18} /></span>
      </div>
    </Link>
  );
}

/* ---------- Dark services section (home) ---------- */
export function ServicesShowcase() {
  const pick = ["dry-needling", "modified-chiropractics", "manipulation-drop-table", "osteopathy", "fitness-evaluation"]
    .map((slug) => services.find((s) => s.slug === slug)!);
  return (
    <section className="dark section services" id="services">
      <div className="wrap">
        <SectionHead light eyebrow="Recover With Confidence" title="Expert *Therapy Focused* On Movement And Wellness" />
        <div className="sgrid">
          {pick.map((s, k) => (
            <Reveal key={s.slug} className={`sgrid__cell sgrid__cell--${k}`} delay={(k % 3) * 90}>
              <ServiceCard s={s} tall={k === 1} />
            </Reveal>
          ))}
        </div>
        <div className="center-btn">
          <ArrowBtn href="/services" variant="outline-light">View All Services</ArrowBtn>
        </div>
      </div>
    </section>
  );
}

/* ---------- Inner page banner ---------- */
export function PageBanner({ title, crumbs, img = "/images/clinic.jpeg", pos = "50% 50%" }: { title: string; crumbs: { label: string; href?: string }[]; img?: string; pos?: string }) {
  return (
    <section className="pbanner">
      <div className="pbanner__img"><Image src={img} alt="" fill priority sizes="100vw" style={{ objectPosition: pos }} /></div>
      <div className="wrap pbanner__inner">
        <h1><Hl text={title} /></h1>
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label}>
              <Icon name="chevR" size={14} />
              {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
}

/* ---------- Sidebar booking card ---------- */
export function AsideCard() {
  return (
    <aside className="aside-card">
      <h3>Book An <span className="hl">Assessment</span></h3>
      <p>Call or WhatsApp the clinic. Most patients are seen within a day or two.</p>
      <ul>
        <li><Icon name="pin" size={16} />{site.address.line1}, {site.address.short}</li>
        <li><Icon name="clock" size={16} />{site.hoursShort}</li>
      </ul>
      <ArrowBtn href={site.phoneHref} variant="teal" icon="phone">{site.phone}</ArrowBtn>
      <ArrowBtn href="/contact#book" variant="outline-light">Book Online</ArrowBtn>
    </aside>
  );
}

/* ---------- Services sidebar list ---------- */
export function ServiceNav({ current }: { current?: string }) {
  return (
    <nav className="svc-nav" aria-label="All services">
      <h3>All Services</h3>
      {services.map((s) => (
        <Link key={s.slug} href={`/services/${s.slug}`} className={s.slug === current ? "is-active" : ""}>
          {s.title}<Icon name="arrow" size={16} />
        </Link>
      ))}
    </nav>
  );
}
