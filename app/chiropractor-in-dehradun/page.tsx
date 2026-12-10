import type { Metadata } from "next";
import Link from "next/link";
import { FaqCards } from "@/components/Faq";
import { AsideCard, PageBanner, ServiceNav } from "@/components/Sections";
import { faqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chiropractor in Dehradun",
  description: "Spinal manipulation, drop-table technique and manual therapy by Dr. Kailash, FOMT (Australia), at Race Course, Dehradun — screened for safety first.",
  alternates: { canonical: "/chiropractor-in-dehradun" },
};

export default function Chiro() {
  return (
    <>
      <PageBanner title="Chiropractor *In Dehradun*" crumbs={[{ label: "Services", href: "/services" }, { label: "Chiropractic" }]} img="/images/spinal-manipulation-dehradun.jpg" pos="50% 45%" />
      <section className="section">
        <div className="wrap prose-wrap">
          <article className="prose">
            <h2>Is Dr. Kailash a chiropractor?</h2>
            <p>In India, chiropractic has no regulatory council, so the title itself is unregulated. Dr. Kailash is a registered physiotherapist with a Fellowship in Osteopathic Manipulative Therapy from Australia. He uses chiropractic-style, hands-on techniques — with the medical screening of a physiotherapist behind them.</p>

            <h2>Techniques we use</h2>
            <h3>Spinal manipulation</h3>
            <p>A quick, controlled push to a stiff joint. It may produce a &ldquo;click&rdquo; — that&apos;s gas released from joint fluid, not bones cracking.</p>
            <h3>Drop-table technique</h3>
            <p>The table section drops a few millimetres as the push is applied, so far less force is needed.</p>
            <figure>
              <img src="/images/spinal-manipulation-dehradun.jpg" alt="A lower back manipulation on the drop table" width={900} height={1371} loading="lazy" style={{ maxHeight: 520, objectFit: "cover" }} />
              <figcaption>A lower back manipulation on the drop table at our Race Course clinic.</figcaption>
            </figure>
            <h3>Mobilisation</h3>
            <p>Slower, repeated movements for joints that need a gentler approach.</p>
            <h3>Soft-tissue release</h3>
            <p>Hands-on work on tight muscles and fascia around the spine.</p>

            <h2>What it helps</h2>
            <ul>
              <li>Lower back pain and stiffness</li>
              <li>Neck and upper back pain</li>
              <li>Sciatica — depending on the cause</li>
            </ul>

            <div className="note note--warn">
              <strong>When manipulation isn&apos;t suitable.</strong> If your assessment shows signs such as a suspected fracture, severe osteoporosis or serious nerve involvement, Dr. Kailash will choose another approach or ask for a doctor&apos;s opinion first.
            </div>

            <h2>Cost</h2>
            <p>Fees are discussed after your assessment, before treatment starts. Message us on WhatsApp for a rough idea. Not sure which you need? Read <Link href="/blog/chiropractor-vs-physiotherapist">chiropractor vs physiotherapist</Link>.</p>

            <h2>Questions</h2>
            <FaqCards items={faqs.Chiropractic} />
          </article>
          <div className="sidebar"><ServiceNav /><AsideCard /></div>
        </div>
      </section>
    </>
  );
}
