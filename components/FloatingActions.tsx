"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { site, waLink } from "@/lib/site";

export default function FloatingActions() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const C = 2 * Math.PI * 22;

  return (
    <div className="fab">
      <a className="fab__btn fab__btn--wa" href={waLink("Hi Dr. Kailash, I'd like to book an appointment.")} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <Icon name="whatsapp" size={26} />
        <span className="fab__tip">Chat on WhatsApp</span>
      </a>
      <a className="fab__btn fab__btn--call" href={site.phoneHref} aria-label={`Call ${site.phone}`}>
        <Icon name="phone" size={22} />
        <span className="fab__tip">{site.phone}</span>
      </a>
      <button
        className={`fab__btn fab__btn--top ${progress > 0.08 ? "is-visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <svg className="fab__ring" viewBox="0 0 50 50" aria-hidden="true">
          <circle cx="25" cy="25" r="22" strokeDasharray={C} strokeDashoffset={C * (1 - progress)} />
        </svg>
        <Icon name="arrowUp" size={20} />
      </button>
    </div>
  );
}
