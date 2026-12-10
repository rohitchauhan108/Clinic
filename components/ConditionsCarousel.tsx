"use client";

import { useRef } from "react";
import { Icon } from "./Icon";
import { conditionCards, waLink } from "@/lib/site";

export default function ConditionsCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".ccard");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + 24), behavior: "smooth" });
  };

  return (
    <>
      <div className="ccar" ref={track}>
        {conditionCards.map((c) => (
          <article key={c.title} className="ccard">
            <div className="ccard__top">
              {c.tag && <span className="ccard__tag">{c.tag}</span>}
              <span className="ccard__icon"><Icon name={c.icon} size={56} /></span>
              <a className="ccard__notch" href={waLink(`Hi Dr. Kailash, I'd like help with ${c.title.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" aria-label={`Ask about ${c.title} on WhatsApp`}>
                <Icon name="whatsapp" size={20} />
              </a>
            </div>
            <div className="ccard__bottom">
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <span className="ccard__rate"><Icon name="star" size={14} /> Treated daily</span>
            </div>
          </article>
        ))}
      </div>
      <div className="ccar__nav">
        <button onClick={() => scroll(-1)} aria-label="Previous conditions"><Icon name="arrow" size={18} style={{ transform: "scaleX(-1)" }} /></button>
        <button onClick={() => scroll(1)} aria-label="Next conditions"><Icon name="arrow" size={18} /></button>
      </div>
    </>
  );
}
