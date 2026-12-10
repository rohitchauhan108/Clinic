import Image from "next/image";
import Hero from "@/components/Hero";
import BookingForm from "@/components/BookingForm";
import TreatmentMap from "@/components/TreatmentMap";
import ConditionsCarousel from "@/components/ConditionsCarousel";
import WhatWeDo from "@/components/WhatWeDo";
import Testimonials from "@/components/Testimonials";
import FaqTabs from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Motion";
import SectionHead, { ArrowBtn, Eyebrow, Hl } from "@/components/SectionHead";
import { AboutIntro, ServicesShowcase } from "@/components/Sections";
import { faqs, waLink } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Hero />
      <section id="book" className="appt-wrap"><BookingForm /></section>

      <AboutIntro />
      <ServicesShowcase />
      <TreatmentMap />

      {/* ——— Conditions (dark carousel) ——— */}
      <section className="dark section">
        <div className="wrap">
          <div className="split-head">
            <Reveal>
              <Eyebrow light>Healing Starts Here</Eyebrow>
              <h2 className="on-dark"><Hl text="Trusted Care For *Pain* And Physical *Recovery*" /></h2>
            </Reveal>
            <ArrowBtn href={waLink("Hi Dr. Kailash, I'd like to ask about my condition.")} variant="outline-light">Ask On WhatsApp</ArrowBtn>
          </div>
          <ConditionsCarousel />
        </div>
      </section>

      {/* ——— What we do ——— */}
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Guided By Proven Methods" title="Intentional Physiotherapy *Practicing* What Heals, *Avoiding What* Harms" />
          <WhatWeDo />
        </div>
      </section>

      {/* ——— Testimonials ——— */}
      <section className="dark section" id="reviews">
        <div className="wrap">
          <SectionHead light align="left" eyebrow="Testimonials" title="What Our *Patients Say* About Their Journey" />
          <div className="testi">
            <Reveal className="testi__media">
              <div className="testi__img"><Image src="/images/profile.jpg" alt="Dr. Kailash at the clinic" fill sizes="(max-width: 900px) 100vw, 520px" /></div>
              <a className="spinbadge" href="https://www.youtube.com/@drkailashphyisotherapist/" target="_blank" rel="noopener noreferrer" aria-label="Watch patient stories on YouTube">
                <svg viewBox="0 0 120 120" aria-hidden="true">
                  <defs><path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
                  <text><textPath href="#circ">• Real Patient Stories • Real Patient Stories </textPath></text>
                </svg>
                <span><Icon name="play" size={18} /></span>
              </a>
            </Reveal>
            <Reveal delay={120}><Testimonials /></Reveal>
          </div>
        </div>
      </section>

      {/* ——— FAQ ——— */}
      <section className="section">
        <div className="wrap">
          <FaqTabs groups={faqs} limit={6} />
          <div className="center-btn"><ArrowBtn href="/faq" variant="outline">View All Questions</ArrowBtn></div>
        </div>
      </section>
    </>
  );
}
