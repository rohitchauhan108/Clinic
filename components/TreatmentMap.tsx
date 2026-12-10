import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./Motion";
import Spine3D from "./Spine3D";
import SectionHead, { ArrowBtn, Hl } from "./SectionHead";
import { hotspots, site } from "@/lib/site";

export default function TreatmentMap() {
  return (
    <section className="tmap section">
      <div className="wrap">
        <SectionHead eyebrow="Therapy That Fits For You" title="Receive *Tailored* Physio *Treatment*" />
        <div className="tmap__stage">
          <div className="tmap__core" aria-hidden="true">
            <span className="tmap__ring tmap__ring--1" />
            <span className="tmap__ring tmap__ring--2" />
            <Spine3D className="tmap__spine" />
          </div>
          {hotspots.map((h, k) => (
            <Reveal key={h.id} className={`tcard tcard--${h.side}`} delay={k * 120} style={{ top: `${h.y}%` }}>
              <span className="tcard__thumb"><Image src={h.img} alt="" fill sizes="92px" /></span>
              <div>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
                <Link href={h.href}>View Services</Link>
              </div>
              <span className="tcard__line" aria-hidden="true" />
            </Reveal>
          ))}
        </div>

        <Reveal className="strengthen">
          <div className="strengthen__img">
            <Image src="/images/dry-needling-dehradun.jpg" alt="Dry needling with electrical stimulation at the clinic" fill sizes="(max-width: 900px) 100vw, 560px" />
          </div>
          <div className="strengthen__body">
            <h3><Hl text="Strengthen *With* Physiotherapy" /></h3>
            <p>&ldquo;Pain limits everything. Good physiotherapy finds out why it hurts and restores movement — not just short-term relief.&rdquo;</p>
            <p className="strengthen__by">— {site.doctor}, Masters in Sports Physiotherapy</p>
            <ArrowBtn href="/physiotherapist-in-dehradun" variant="teal">Explore Physiotherapy</ArrowBtn>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
