"use client";

import type { FormEvent } from "react";
import { Icon } from "./Icon";
import { waLink } from "@/lib/site";

/** One-line pill form from the footer: phone in, WhatsApp out. */
export function CallbackForm() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    window.open(waLink(`Hi Dr. Kailash, please call me back on ${d.get("phone")}.`), "_blank", "noopener,noreferrer");
  }
  return (
    <form className="pillform" onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="cb-phone">Your phone number</label>
      <input id="cb-phone" name="phone" type="tel" required placeholder="Your Phone Number" pattern="[0-9+\s-]{8,}" autoComplete="tel" />
      <button type="submit"><span>Call Me Back</span><span className="abtn__knob"><Icon name="arrow" size={16} /></span></button>
    </form>
  );
}

/** Larger message form used on the contact page. */
export default function QuickMessage() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    window.open(waLink(`Hi Dr. Kailash, I'm ${d.get("name")} (${d.get("phone")}). ${d.get("message")}`), "_blank", "noopener,noreferrer");
  }
  return (
    <form className="mform" onSubmit={onSubmit}>
      <div className="mform__row">
        <label><span>Your Name *</span><input name="name" required autoComplete="name" /></label>
        <label><span>Phone Number *</span><input name="phone" type="tel" required autoComplete="tel" pattern="[0-9+\s-]{8,}" /></label>
      </div>
      <label><span>How Can We Help? *</span><textarea name="message" required rows={4} placeholder="e.g. Lower back pain for two weeks, worse when sitting" /></label>
      <button type="submit" className="appt__submit"><span>Send Message on WhatsApp</span><span className="abtn__knob"><Icon name="whatsapp" size={18} /></span></button>
    </form>
  );
}
