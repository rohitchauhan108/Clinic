import type { Metadata } from "next";
import ConditionsCarousel from "@/components/ConditionsCarousel";
import FaqTabs from "@/components/Faq";
import { Reveal } from "@/components/Motion";
import SectionHead, { ArrowBtn, Eyebrow, Hl } from "@/components/SectionHead";
import { PageBanner, ServiceCard } from "@/components/Sections";
import { faqs, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services — Physiotherapy, Chiropractic, Dry Needling & More",
  description: "All treatments at Dr. Kailash Physiotherapy, Dehradun: dry needling, modified chiropractics, drop-table manipulation, osteopathy, electrotherapy, kinesio taping and more.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <PageBanner title="Our *Services*" crumbs={[{ label: "Services" }]} img="/images/spinal-manipulation-dehradun.jpg" pos="50% 40%" />

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Recover With Confidence" title="Expert *Therapy Focused* On Movement And Wellness" text="Every plan mixes the techniques that suit your body — hands-on work to calm the pain, and exercise rehab so it doesn't come back." />
          <div className="sgrid-all">
            {services.map((s, k) => (
              <Reveal key={s.slug} delay={(k % 3) * 90}><ServiceCard s={s} /></Reveal>
            ))}
          </div>
          <div className="duo">
            <Reveal className="duo__card">
              <Eyebrow>Physiotherapy</Eyebrow>
              <h3><Hl text="Physiotherapist *In Dehradun*" /></h3>
              <p>Back, joint and sports injury care — exercise rehab, manual therapy, dry needling, electrotherapy and cupping.</p>
              <ArrowBtn href="/physiotherapist-in-dehradun" variant="teal">Read More</ArrowBtn>
            </Reveal>
            <Reveal className="duo__card duo__card--dark" delay={100}>
              <Eyebrow light>Chiropractic</Eyebrow>
              <h3><Hl text="Chiropractor *In Dehradun*" /></h3>
              <p>Spinal manipulation, drop-table technique and mobilisation — always screened for safety first.</p>
              <ArrowBtn href="/chiropractor-in-dehradun" variant="outline-light">Read More</ArrowBtn>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="dark section">
        <div className="wrap">
          <SectionHead light align="left" eyebrow="Healing Starts Here" title="Conditions *We Treat*" />
          <ConditionsCarousel />
        </div>
      </section>

      <section className="section">
        <div className="wrap"><FaqTabs groups={{ "Our Treatments": faqs["Our Treatments"], Chiropractic: faqs.Chiropractic }} /></div>
      </section>
    </>
  );
}
