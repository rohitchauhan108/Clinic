"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { Icon } from "./Icon";
import { Eyebrow } from "./SectionHead";
import { services, site, waLink } from "@/lib/site";

const times = ["Morning (10 AM – 1 PM)", "Evening (3 PM – 8 PM)"];

export default function BookingForm() {
  const [sent, setSent] = useState(false);
  const today = new Date().toISOString().slice(0, 10);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const msg =
      `Hi Dr. Kailash, my name is ${d.get("name")} and I'm looking for ${d.get("service")}. ` +
      `You can reach me at ${d.get("phone")}. My preferred date is ${d.get("date") || "the earliest available"}, ` +
      `${String(d.get("time")).toLowerCase()}.`;
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <div className="appt">
      <div className="appt__card">
        <div className="appt__aside">
          <Eyebrow light>Schedule With Ease</Eyebrow>
          <h2>Register <span className="hl">Appointment</span></h2>
          <div className="appt__clients">
            <span>Happy Clients</span>
            <div className="appt__faces">
              <Image src="/images/anjali.png" alt="" width={38} height={38} />
              <Image src="/images/saurabh.png" alt="" width={38} height={38} />
              <Image src="/images/niktia.png" alt="" width={38} height={38} />
              <b>{site.reviews}+</b>
            </div>
          </div>
        </div>

        <form className="appt__form" onSubmit={onSubmit}>
          <div className="appt__flow">
            <span className="appt__say">Hey, My Name Is</span>
            <label className="appt__field"><span className="sr-only">Your name</span>
              <input name="name" required placeholder="Your Name *" autoComplete="name" />
            </label>
            <span className="appt__say">And I&apos;m Looking For</span>
            <label className="appt__field appt__field--select"><span className="sr-only">Type of service</span>
              <select name="service" required defaultValue="">
                <option value="" disabled>Type of Services *</option>
                <option value="an assessment">An assessment</option>
                <option value="physiotherapy">Physiotherapy</option>
                <option value="chiropractic treatment">Chiropractic</option>
                {services.map((s) => <option key={s.slug} value={s.title.toLowerCase()}>{s.title}</option>)}
              </select>
              <Icon name="chevD" size={16} />
            </label>
            <span className="appt__say">Connect With Me At</span>
            <label className="appt__field"><span className="sr-only">Phone number</span>
              <input name="phone" required type="tel" inputMode="tel" placeholder="Phone Number *" autoComplete="tel" pattern="[0-9+\s-]{8,}" />
            </label>
            <span className="appt__say">My Preferred Date Is</span>
            <label className="appt__field"><span className="sr-only">Preferred date</span>
              <input name="date" type="date" min={today} />
            </label>
            <span className="appt__say">And Preferred Time Is</span>
            <label className="appt__field appt__field--select"><span className="sr-only">Preferred time</span>
              <select name="time" defaultValue={times[0]}>
                {times.map((t) => <option key={t}>{t}</option>)}
              </select>
              <Icon name="chevD" size={16} />
            </label>
            <span className="appt__say">To Begin Healing!</span>
          </div>
          <button type="submit" className="appt__submit">
            <span>Schedule Your Visit</span>
            <span className="abtn__knob"><Icon name="arrow" size={18} /></span>
          </button>
          <p className="appt__note" role="status">
            {sent ? "WhatsApp opened with your request — press send and the clinic will confirm your time." : "Your request opens in WhatsApp. Nothing is stored on this website."}
          </p>
        </form>
      </div>
    </div>
  );
}
