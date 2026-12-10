"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowBtn, Hl } from "./SectionHead";

// Background video: Mixkit "Woman receiving physiotherapy on her shoulders" (#13039), free under the Mixkit License.
const VIDEO = "/videos/hero-physiotherapy.mp4";
const POSTER = "/images/hero-poster.jpg";

const slides = [
  {
    kicker: "Trusted Care",
    title: "Move *Freely,* Live *Pain‑Free* Again",
    text: "FOMT Australia certified physiotherapy & chiropractic care in Dehradun for back pain, sciatica, slip disc and sports injuries.",
    cta: { label: "See All Services", href: "/services" },
  },
  {
    kicker: "Expert Care",
    title: "Rehabilitate *Your Body* & Take Back *Your Life*",
    text: "Find the cause, not just the sore spot — with treatment plans built around how you live, work and train.",
    cta: { label: "Book Your Session", href: "/contact#book" },
  },
  {
    kicker: "Motion Restored",
    title: "Gentle *Hands-On* Therapy For *Spine & Joints*",
    text: "Drop-table manipulation, dry needling, cupping and exercise rehab — always after a careful safety screen.",
    cta: { label: "Get Started", href: "/about" },
  },
];

export default function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const v = video.current;
    if (v) {
      if (reduce) v.pause();
      else v.play().catch(() => { /* autoplay blocked: poster stays visible */ });
    }
    if (paused || reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 7000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section className="hero" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="hero__media" aria-hidden="true">
        <video ref={video} className="hero__video" src={VIDEO} poster={POSTER} autoPlay muted loop playsInline preload="auto" />
      </div>

      {slides.map((s, n) => (
        <div key={s.kicker} className={`hero__slide ${n === i ? "is-active" : ""}`} aria-hidden={n !== i}>
          <div className="wrap hero__content">
            <p className="eyebrow eyebrow--light hero__kicker">{s.kicker}</p>
            {n === 0 ? (
              <h1 className="hero__title"><Hl text={s.title} /></h1>
            ) : (
              <p className="hero__title"><Hl text={s.title} /></p>
            )}
            <p className="hero__text">{s.text}</p>
            <div className="hero__cta">
              <ArrowBtn href={s.cta.href} variant="outline-light">{s.cta.label}</ArrowBtn>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
