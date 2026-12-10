import type { Metadata } from "next";
import Link from "next/link";
import { FaqCards } from "@/components/Faq";
import { AsideCard, PageBanner, ServiceNav } from "@/components/Sections";
import { faqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Physiotherapist in Dehradun",
  description: "Back, joint and sports injury physiotherapy by Dr. Kailash at Race Course, Dehradun — exercise rehab, manual therapy, dry needling, electrotherapy and cupping.",
  alternates: { canonical: "/physiotherapist-in-dehradun" },
};

export default function Physio() {
  return (
    <>
      <PageBanner title="Physiotherapist *In Dehradun*" crumbs={[{ label: "Services", href: "/services" }, { label: "Physiotherapy" }]} img="/images/dry-needling-dehradun.jpg" pos="50% 60%" />
      <section className="section">
        <div className="wrap prose-wrap">
          <article className="prose">
            <h2>More than short-term relief</h2>
            <p>Pain limits everything — sleep, work, training, time with family. Good physiotherapy doesn&apos;t just quiet the pain for a few hours. It finds the reason it hurts and rebuilds the movement, strength and control that keep it from coming back.</p>
            <p>Dr. Kailash holds a Masters in Sports Physiotherapy and a Fellowship in Osteopathic Manipulative Therapy (Australia), and is registered with the Indian Association of Physiotherapists (Reg. No. 64555).</p>

            <h2>Conditions we treat</h2>
            <ul>
              <li>Back pain, slip disc and sciatica</li>
              <li>Neck pain and cervical spondylosis</li>
              <li>Frozen shoulder and shoulder pain</li>
              <li>Knee pain and ligament injuries</li>
              <li>Heel pain and plantar fasciitis</li>
              <li>Sports and gym injuries — sprains, strains, tears</li>
              <li>Recovery after surgery</li>
            </ul>

            <h2>How we treat</h2>
            <h3>Exercise rehab</h3>
            <p>The part that prevents recurrence. You get a small set of targeted exercises, progressed as you improve.</p>
            <h3>Manual therapy & manipulation</h3>
            <p>Hands-on mobilisation and manipulation to restore joint movement and ease muscle guarding.</p>
            <h3>Dry needling</h3>
            <p>Fine needles release trigger points in tight muscle — sometimes combined with a mild current for deeper relief.</p>
            <figure>
              <img src="/images/dry-needling-dehradun.jpg" alt="Dry needling with electrical stimulation for calf and heel pain" width={900} height={1366} loading="lazy" style={{ maxHeight: 520, objectFit: "cover" }} />
              <figcaption>Dry needling with electrical stimulation for calf and heel pain.</figcaption>
            </figure>
            <h3>Electrotherapy</h3>
            <p>Electrical stimulation to calm pain and support healing alongside active treatment.</p>
            <h3>Cupping therapy</h3>
            <p>Suction cups that lift and loosen soft tissue. Marks fade within days. The evidence for cupping is limited, so we use it alongside other care, never on its own.</p>

            <h2>Gym and sports injury rehab</h2>
            <p>Dr. Kailash has treated many professional bodybuilders, so lifting injuries are a big part of his work. Rehab runs in stages — pain-free movement, then strength, then a gradual return to your training loads — planned around how you actually train.</p>

            <div className="note">Not sure whether you need a physiotherapist or a chiropractor? Read our <Link href="/blog/chiropractor-vs-physiotherapist">simple guide</Link>.</div>

            <h2>Questions</h2>
            <FaqCards items={faqs["Our Treatments"].slice(0, 2).concat(faqs.General.slice(3, 5))} />
          </article>
          <div className="sidebar"><ServiceNav /><AsideCard /></div>
        </div>
      </section>
    </>
  );
}
