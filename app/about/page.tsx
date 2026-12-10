import type { Metadata } from "next";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Motion";
import SectionHead, { ArrowBtn, Eyebrow, Hl } from "@/components/SectionHead";
import { AboutIntro, PageBanner } from "@/components/Sections";
import Testimonials from "@/components/Testimonials";
import WhatWeDo from "@/components/WhatWeDo";
import { qualifications, site, visitSteps } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Dr. Kailash",
  description: "Meet Dr. Kailash — Masters in Sports Physiotherapy, FOMT (Australia), ISOMT certified, IAP Reg. No. 64555 — at Race Course, Dehradun.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <PageBanner title="About *Dr. Kailash*" crumbs={[{ label: "About" }]} img="/images/clinic.jpeg" />

      <section className="section">
        <div className="wrap doc">
          <Reveal className="doc__media">
            <div className="doc__img"><Image src="/images/profile.jpg" alt="Dr. Kailash, physiotherapist in Dehradun" fill sizes="(max-width: 900px) 100vw, 520px" /></div>
            <div className="doc__badge">
              <strong>{site.years}+</strong>
              <span>Years Of<br />Experience</span>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <Eyebrow>Meet Your Physiotherapist</Eyebrow>
              <h2><Hl text="Physiotherapy With A *Manual Therapist's* Hands" /></h2>
              <p className="lead-p">Dr. Kailash is a leading physiotherapist in Dehradun with international certifications and extensive experience in treating complex musculoskeletal conditions.</p>
              <p className="lead-p">He has treated many professional bodybuilders, so gym and lifting injuries are a large part of his work — alongside everyday back, neck and joint pain. Every plan combines hands-on treatment with exercise rehab, so the pain doesn&apos;t come back.</p>
            </Reveal>
            <Reveal as="ul" className="quals" delay={120}>
              {qualifications.map((q) => (
                <li key={q}><span><Icon name="check" size={14} /></span>{q}</li>
              ))}
            </Reveal>
            <Reveal className="row-btns" delay={200}>
              <ArrowBtn href="/contact#book" variant="teal">Book A Consultation</ArrowBtn>
              <ArrowBtn href={site.phoneHref} variant="outline" icon="phone">{site.phone}</ArrowBtn>
            </Reveal>
          </div>
        </div>
      </section>

      <AboutIntro showButtons={false} />

      <section className="dark section">
        <div className="wrap">
          <SectionHead light eyebrow="Your First Visit" title="From First Call To *Feeling Better*" />
          <ol className="steps">
            {visitSteps.map((s, k) => (
              <Reveal as="li" key={s.title} className="step" delay={k * 100}>
                <span className="step__num">{String(k + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Guided By Proven Methods" title="Intentional Physiotherapy *Practicing* What Heals" />
          <WhatWeDo />
        </div>
      </section>

      <section className="dark section">
        <div className="wrap testi testi--narrow">
          <SectionHead light align="left" eyebrow="Testimonials" title="What Our *Patients Say*" />
          <Testimonials />
        </div>
      </section>
    </>
  );
}
