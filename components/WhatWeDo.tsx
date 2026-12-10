"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import { approach } from "@/lib/site";

export default function WhatWeDo() {
  const [not, setNot] = useState(false);
  const items = not ? approach.dont : approach.do;

  return (
    <div className="wwd">
      <div className="wwd__toggle">
        <button className={!not ? "is-on" : ""} onClick={() => setNot(false)}>What We Do</button>
        <button className="wwd__switch" role="switch" aria-checked={not} aria-label="Show what we don't do" onClick={() => setNot((v) => !v)}>
          <span />
        </button>
        <button className={not ? "is-on" : ""} onClick={() => setNot(true)}>What We Never Do</button>
      </div>

      <div className="wwd__grid" key={String(not)}>
        {items.map((it, k) => (
          <article key={it.title} className={`wwd__card wwd__card--${k}`}>
            <div className="wwd__inner" style={{ animationDelay: `${k * 90}ms` }}>
              <span className="wwd__icon"><Icon name={not ? "x" : it.icon} size={40} /></span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </div>
          </article>
        ))}
        <div className="wwd__center"><span>{not ? "What We Never Do" : "What We Do"}</span></div>
      </div>
    </div>
  );
}
