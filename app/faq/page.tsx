import type { Metadata } from "next";
import FaqTabs from "@/components/Faq";
import { ArrowBtn } from "@/components/SectionHead";
import { PageBanner } from "@/components/Sections";
import { faqs, site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about physiotherapy and chiropractic treatment at Dr. Kailash Physiotherapy, Race Course, Dehradun — hours, fees, sessions and safety.",
  alternates: { canonical: "/faq" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: Object.values(faqs).flat().map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function FaqPage() {
  return (
    <>
      <PageBanner title="Frequently Asked *Questions*" crumbs={[{ label: "FAQ" }]} img="/images/chiropractor-vs-physiotherapist-cover.jpg" />
      <section className="section">
        <div className="wrap">
          <FaqTabs groups={faqs} />
          <div className="center-btn row-btns">
            <ArrowBtn href={waLink("Hi Dr. Kailash, I have a question.")} variant="teal" icon="whatsapp">Ask On WhatsApp</ArrowBtn>
            <ArrowBtn href={site.phoneHref} variant="outline" icon="phone">{site.phone}</ArrowBtn>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
