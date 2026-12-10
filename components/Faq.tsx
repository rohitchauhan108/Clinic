"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import { Reveal } from "./Motion";
import { Eyebrow, Hl } from "./SectionHead";
import type { Faq } from "@/lib/site";

export function FaqCards({ items }: { items: Faq[] }) {
  return (
    <div className="faqgrid">
      {items.map((f) => (
        <article key={f.q} className="faqcard">
          <span className="faqcard__icon"><Icon name={f.icon} size={26} /></span>
          <div>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function FaqTabs({ groups, title = "Commonly *Asked* Questions", limit }: { groups: Record<string, Faq[]>; title?: string; limit?: number }) {
  const names = Object.keys(groups);
  const [tab, setTab] = useState(names[0]);
  const items = limit ? groups[tab].slice(0, limit) : groups[tab];
  return (
    <>
      <div className="faqhead">
        <Reveal>
          <Eyebrow>Ask. Learn. Understand.</Eyebrow>
          <h2><Hl text={title} /></h2>
        </Reveal>
        <div className="ptabs" role="tablist" aria-label="FAQ topics">
          {names.map((n) => (
            <button key={n} role="tab" aria-selected={tab === n} className={tab === n ? "is-active" : ""} onClick={() => setTab(n)}>{n}</button>
          ))}
        </div>
      </div>
      <div key={tab} className="fade-swap"><FaqCards items={items} /></div>
    </>
  );
}
