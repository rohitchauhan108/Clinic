import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { Reveal } from "./Motion";
import { Icon } from "./Icon";

/** "Expert *Therapy Focused* On Movement" → words between asterisks become teal. */
export function Hl({ text }: { text: string }) {
  return (
    <>
      {text.split("*").map((part, i) =>
        i % 2 ? <span key={i} className="hl">{part}</span> : <Fragment key={i}>{part}</Fragment>
      )}
    </>
  );
}

export function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return <p className={`eyebrow ${light ? "eyebrow--light" : ""}`}>{children}</p>;
}

export default function SectionHead({
  eyebrow, title, text, align = "center", light = false, className = "",
}: { eyebrow: string; title: string; text?: string; align?: "left" | "center"; light?: boolean; className?: string }) {
  return (
    <Reveal className={`shead shead--${align} ${light ? "shead--light" : ""} ${className}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2><Hl text={title} /></h2>
      {text && <p className="shead__text">{text}</p>}
    </Reveal>
  );
}

/** Pill button with the round arrow "knob" used throughout the reference theme. */
export function ArrowBtn({
  href, children, variant = "teal", icon = "arrow", external = false, className = "",
}: { href: string; children: ReactNode; variant?: "teal" | "outline" | "outline-light" | "dark" | "white"; icon?: string; external?: boolean; className?: string }) {
  const cls = `abtn abtn--${variant} ${className}`;
  const inner = (
    <>
      <span className="abtn__label">{children}</span>
      <span className="abtn__knob"><Icon name={icon} size={18} /></span>
    </>
  );
  if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{inner}</a>;
  }
  return <Link href={href} className={cls}>{inner}</Link>;
}
