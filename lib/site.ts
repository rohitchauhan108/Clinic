// Single source of truth for clinic content (migrated from dehradunphysiotherapyclinic.com)

export const site = {
  name: "Dr. Kailash Physiotherapy",
  legalName: "Dr. Kailash Physiotherapy Clinic",
  url: "https://www.dehradunphysiotherapyclinic.com",
  doctor: "Dr. Kailash",
  phone: "+91 70788 19026",
  phoneHref: "tel:+917078819026",
  whatsapp: "917078819026",
  email: "kashyapK496@gmail.com",
  address: {
    line1: "2nd Floor, 90 D, Guru Nanak Vihar",
    line2: "Race Course, Dehradun, Uttarakhand",
    short: "Race Course, Dehradun",
  },
  mapsUrl: "https://maps.app.goo.gl/Vt4Q4wNYRAgvMKPc8",
  mapsEmbed:
    "https://maps.google.com/maps?q=Dr.%20Kailash%20Physiotherapy%2C%2090%20D%2C%20Guru%20Nanak%20Vihar%2C%20Race%20Course%2C%20Dehradun&z=15&output=embed",
  hours: [
    { days: "Mon – Sat", time: "10:00 AM – 1:00 PM, 3:00 PM – 8:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  hoursShort: "Mon – Sat: 10 AM – 1 PM & 3 PM – 8 PM",
  rating: 4.8,
  reviews: 261,
  years: 5,
  iapReg: "64555",
  social: {
    facebook: "https://www.facebook.com/dr.kailashphysio/",
    instagram: "https://www.instagram.com/dr.kailashphysiotherapist/",
    youtube: "https://www.youtube.com/@drkailashphyisotherapist/",
  },
};

export const waLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const qualifications = [
  "M.I.A.P — Indian Association of Physiotherapists, Reg. No. 64555",
  "Masters in Sports Physiotherapy",
  "FOMT — Fellowship in Osteopathy Manipulative Therapy (Australia)",
  "Certified in Lumbo-Pelvic Dysfunction",
  "ISOMT certified — International Sports & Orthopaedic Manual Therapy",
  "Advanced chiropractic techniques",
  "Manual therapy & electrotherapy",
  "Dry needling & cupping therapy",
];

export type IconName =
  | "osteo" | "needle" | "bolt" | "tape" | "align" | "pulse" | "acu" | "spine" | "table";

export type Service = {
  slug: string;
  title: string;
  icon: IconName;
  img?: string;
  short: string;
  intro: string;
  helps: string[];
  expect: string[];
};

export const services: Service[] = [
  {
    slug: "dry-needling", title: "Dry Needling", icon: "needle", img: "/images/dry-needling-dehradun.jpg",
    short: "Fine needles release trigger points and tight bands in muscle, easing pain and restoring movement.",
    intro: "Dry needling uses very fine, sterile needles placed into tight bands of muscle (trigger points). The muscle releases, blood flow improves and pain settles — often within the same session. Sometimes a mild current is added for deeper relief.",
    helps: ["Neck and shoulder tightness", "Lower back pain", "Calf, heel and plantar fascia pain", "Sports and gym muscle strains", "Tension headaches"],
    expect: ["A quick muscle twitch as the trigger point releases", "Mild soreness for a day, like after a workout", "Combined with stretches and exercise for lasting results"],
  },
  {
    slug: "modified-chiropractics", title: "Modified Chiropractics", icon: "spine", img: "/images/spinal-manipulation-dehradun.jpg",
    short: "Gentle spinal manipulation, adapted for safety after a careful screening of your spine.",
    intro: "Chiropractic-style spinal manipulation, modified to use the least force needed. Every patient is screened first, and techniques are chosen to suit your spine, age and comfort.",
    helps: ["Stiff, locked lower back", "Neck and upper back stiffness", "Sciatica (depending on the cause)", "Postural pain from long sitting"],
    expect: ["A quick, controlled push — sometimes with a click", "Pressure rather than pain", "Mobility work and exercises to keep the joint moving"],
  },
  {
    slug: "manipulation-drop-table", title: "Manipulation Drop Table", icon: "table", img: "/images/chiropractor-vs-physiotherapist-cover.jpg",
    short: "A table that drops a few millimetres, so joints are mobilised precisely with far less force.",
    intro: "On a drop table, a section of the table drops a few millimetres as the adjustment is made. The drop does much of the work, so far less force is needed — ideal for patients who are nervous about manipulation.",
    helps: ["Lower back and pelvic pain", "Sacroiliac joint dysfunction", "Upper back stiffness", "Patients who prefer a gentler adjustment"],
    expect: ["A soft thud as the table section drops", "No twisting of the spine", "Often combined with cupping or soft-tissue release"],
  },
  {
    slug: "osteopathy", title: "Osteopathy", icon: "osteo", img: "/images/osteopathy.jpg",
    short: "Hands-on therapy that looks at how your joints, muscles and posture work together — and treats the whole chain.",
    intro: "Osteopathic manual therapy treats the body as a connected system. Dr. Kailash's Australian FOMT fellowship trains him to find where restriction in one area causes pain in another — and to release it with precise hands-on techniques.",
    helps: ["Chronic back and neck pain", "Pelvic and hip imbalance", "Rib and thoracic stiffness", "Pain that keeps moving around"],
    expect: ["A whole-body movement assessment", "Gentle mobilisation, muscle energy and soft-tissue techniques", "A home plan to hold the improvement"],
  },
  {
    slug: "fitness-evaluation", title: "Fitness Evaluation", icon: "pulse", img: "/images/fitness-evaluation.jpg",
    short: "A measured look at strength, mobility and movement quality before you return to training.",
    intro: "Before you go back to the gym, the pitch or the trail, we test how you actually move: strength, mobility, balance and control. You leave with clear numbers and a plan to close the gaps.",
    helps: ["Returning to sport after injury", "Bodybuilders and lifters with recurring niggles", "Runners with repeated pain", "Anyone starting a new training plan"],
    expect: ["Movement screening and strength tests", "Clear explanation of what's limiting you", "A written progression plan"],
  },
  {
    slug: "electrotherapy", title: "Electrotherapy", icon: "bolt",
    short: "Gentle electrical stimulation to calm pain and support tissue healing between active sessions.",
    intro: "Electrotherapy uses mild electrical current (such as TENS and muscle stimulation) to calm pain signals and help muscles activate. It's a support tool — used alongside manual therapy and exercise, never instead of them.",
    helps: ["Acute back and neck pain", "Post-surgical pain and swelling", "Muscle weakness after injury", "Nerve-related pain"],
    expect: ["A tingling or buzzing sensation", "15–20 minutes during your session", "Settings adjusted to your comfort"],
  },
  {
    slug: "kinesio-taping", title: "Kinesio Taping", icon: "tape",
    short: "Elastic taping that supports joints and muscles while you move, train or recover.",
    intro: "Kinesio tape is a stretchy, breathable tape applied in specific patterns to support muscles and joints without restricting movement. It can reduce pain and swelling and remind your body how to move well.",
    helps: ["Knee pain and patellar tracking", "Shoulder instability", "Ankle sprains", "Swelling after injury"],
    expect: ["Tape that stays on for 2–4 days", "Safe to shower and train in", "Guidance on removing it gently"],
  },
  {
    slug: "body-alignment", title: "Body Alignment", icon: "align", img: "/images/body-alignment.jpg",
    short: "Postural correction that resets how load travels through your spine, hips and shoulders.",
    intro: "Poor alignment means some joints and muscles take more load than they should. We assess your posture and movement, correct restrictions with manual therapy and retrain the muscles that hold you upright.",
    helps: ["Rounded shoulders and 'tech neck'", "Uneven hips or leg length differences", "Back pain from long sitting", "Recurring injuries on one side"],
    expect: ["A posture and movement assessment", "Hands-on correction", "Simple daily exercises"],
  },
  {
    slug: "electro-acupuncture", title: "Electro Acupuncture", icon: "acu", img: "/images/dry-needling-dehradun.jpg",
    short: "Acupuncture points combined with mild current for deeper, longer-lasting pain relief.",
    intro: "Electro acupuncture connects fine needles at specific points to a gentle electrical current. The stimulation helps release muscle tension and reduce pain for longer than needling alone.",
    helps: ["Chronic lower back pain", "Sciatica and nerve pain", "Knee osteoarthritis pain", "Stubborn trigger points"],
    expect: ["A mild pulsing sensation", "Around 15 minutes per session", "Used alongside exercise rehab"],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

export const conditions = [
  "Back pain", "Neck pain", "Sciatica", "Slip disc", "Sports injuries", "Knee pain",
  "Frozen shoulder", "Cervical spondylosis", "Heel pain", "Post-surgical rehab", "Gym injuries", "Posture correction",
];

export const conditionCards: { title: string; text: string; icon: IconName; tag?: string }[] = [
  { title: "Back Pain", text: "Lower, upper and chronic back pain", icon: "spine", tag: "Most treated" },
  { title: "Neck Pain", text: "Cervical spondylosis, stiffness", icon: "align" },
  { title: "Sciatica", text: "Nerve pain down the leg", icon: "bolt", tag: "Common" },
  { title: "Slip Disc", text: "Disc herniation and prolapse", icon: "table" },
  { title: "Sports Injuries", text: "Sprains, tears and overuse", icon: "pulse" },
  { title: "Knee Pain", text: "Ligament injuries and arthritis", icon: "osteo" },
  { title: "Shoulder Pain", text: "Frozen shoulder, rotator cuff", icon: "tape" },
  { title: "Heel Pain", text: "Plantar fasciitis, Achilles pain", icon: "needle" },
];

export type Hotspot = { id: string; title: string; text: string; img: string; href: string; side: "l" | "r"; y: number };

// Thumbnails are stills from free Mixkit stock videos (Mixkit License).
export const hotspots: Hotspot[] = [
  { id: "neck", title: "Neck Stiffness", text: "Manual therapy and gentle mobilisation for cervical pain.", img: "/images/cond-neck.jpg", href: "/services/osteopathy", side: "l", y: 12 },
  { id: "shoulder", title: "Frozen Shoulder", text: "Restore reach and sleep without shoulder pain.", img: "/images/cond-shoulder.jpg", href: "/services/kinesio-taping", side: "r", y: 4 },
  { id: "back", title: "Slip Disc & Back Pain", text: "Drop-table manipulation and core rehab.", img: "/images/cond-back.jpg", href: "/services/manipulation-drop-table", side: "l", y: 46 },
  { id: "sciatica", title: "Sciatica & Leg Pain", text: "Ease nerve pain travelling down the leg.", img: "/images/cond-leg.jpg", href: "/services/electro-acupuncture", side: "r", y: 40 },
];

export const testimonials = [
  { name: "Anjali Kumari", img: "/images/anjali.png", stars: 5,
    quote: "I had a great experience here. Results are very good. I can also recommend other persons to go there for treatment. So humble and best doctor. Also the vibes of this clinic are good and peaceful." },
  { name: "Shaurabh Bhatt", img: "/images/saurabh.png", stars: 5,
    quote: "Worth the money what you spent here — detailed explanation of my issues. I felt immediately better and noticed that something has changed in my body. I felt free and flexible, more comfortable. Excellent service from both Dr. and receptionist. No waiting time and very friendly." },
  { name: "Nitika Thapa", img: "/images/niktia.png", stars: 5,
    quote: "It was an amazing experience, such a relief from the pain. Thank you Dr. Kailash, highly recommend to everyone. Great work and highly professional. He is enthusiastic in new techniques which proved beneficial for me." },
];

export type Faq = { q: string; a: string; icon: IconName };

export const faqs: Record<string, Faq[]> = {
  General: [
    { icon: "osteo", q: "Who is the best physiotherapist in Dehradun?", a: "Dr. Kailash is widely regarded as one of the best physiotherapists in Dehradun. He holds a FOMT from Australia, a Masters in Sports Physiotherapy, and is certified by ISOMT. His clinic is at Race Course, Dehradun." },
    { icon: "pulse", q: "What are the clinic hours?", a: "Monday to Saturday, 10 AM – 1 PM and 3 PM – 8 PM. Closed on Sunday. Book by phone or WhatsApp on +91 70788 19026." },
    { icon: "align", q: "Where is the clinic located?", a: "2nd Floor, 90 D, Guru Nanak Vihar, Race Course, Dehradun, Uttarakhand." },
    { icon: "tape", q: "Do I need a doctor's referral?", a: "No. You can book directly. If your symptoms need a doctor's opinion or a scan, we will tell you and refer you." },
    { icon: "bolt", q: "What should I wear to a session?", a: "Comfortable, loose clothing that lets you move and gives access to the painful area." },
    { icon: "acu", q: "How much does treatment cost?", a: "Fees are discussed after your assessment, before any treatment begins. Message us on WhatsApp for a rough idea." },
  ],
  "Our Treatments": [
    { icon: "spine", q: "What conditions does Dr. Kailash treat?", a: "Back pain, neck pain, sciatica, slip disc, sports injuries, knee pain, shoulder pain, frozen shoulder, cervical spondylosis and post-surgical rehabilitation." },
    { icon: "pulse", q: "How many sessions will I need?", a: "It depends on the condition and how you respond. You get a plan with regular check-ins, not a fixed package." },
    { icon: "needle", q: "Does dry needling hurt?", a: "You feel a brief twitch as the muscle releases, then an ache that fades quickly. Mild soreness for a day is normal." },
    { icon: "osteo", q: "Can physiotherapy help after surgery?", a: "Yes. Post-surgical rehab restores movement, strength and confidence safely, in stages that match your surgeon's guidance." },
  ],
  Chiropractic: [
    { icon: "spine", q: "Is there a chiropractor in Dehradun?", a: "Yes. Dr. Kailash offers chiropractic-style treatment including Modified Chiropractics and Manipulation Drop Table therapy, built on a registered physiotherapy foundation." },
    { icon: "table", q: "Does manipulation hurt?", a: "Mostly you feel pressure. Mild soreness for a day or two is common and settles on its own." },
    { icon: "bolt", q: "What is the “click” sound?", a: "Gas released from the fluid inside the joint — not bones cracking. Treatment can work without any click at all." },
    { icon: "acu", q: "Do I need an X-ray first?", a: "Usually not. Your assessment includes a safety screen, and you will be told if imaging is needed." },
  ],
};

export const approach = {
  do: [
    { title: "In-Depth Evaluation", text: "Every first visit includes movement tests and a safety screen, so we treat the cause — not just the sore spot.", icon: "pulse" as IconName },
    { title: "Transparent Guidance", text: "You understand what is wrong, why each treatment is chosen, and what it costs before we begin.", icon: "acu" as IconName },
    { title: "Compassion & Care", text: "Plans built around your goals — lifting again, running, or simply sitting through a workday without pain.", icon: "osteo" as IconName },
    { title: "Measured Progress", text: "Regular check-ins track your improvement session by session, so you can see the results.", icon: "align" as IconName },
  ],
  dont: [
    { title: "No Rushed Diagnoses", text: "We never start treatment before we understand what is causing your pain.", icon: "pulse" as IconName },
    { title: "No Fixed Packages", text: "You pay for the sessions you actually need — not a pre-sold bundle.", icon: "acu" as IconName },
    { title: "No Waiting Queues", text: "Appointments run on time. Patients regularly mention there was no waiting.", icon: "osteo" as IconName },
    { title: "No Forced Manipulation", text: "If your spine isn't suited to manipulation, we choose a gentler approach.", icon: "spine" as IconName },
  ],
};

export const visitSteps = [
  { title: "Consultation", text: "You tell us where it hurts, how it started and what you want to get back to." },
  { title: "Assessment", text: "Movement tests and a safety screen find the cause — not just the sore spot." },
  { title: "Your Plan", text: "A clear diagnosis, the options, the number of sessions and the fees, before anything starts." },
  { title: "Treatment & Home Care", text: "Hands-on care in the clinic plus simple exercises that stop the pain coming back." },
];

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const navLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services", href: "/services",
    children: [
      { label: "All Services", href: "/services" },
      { label: "Physiotherapy", href: "/physiotherapist-in-dehradun" },
      { label: "Chiropractic", href: "/chiropractor-in-dehradun" },
      ...services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];
