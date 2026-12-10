import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Motion";
import { Eyebrow, Hl } from "@/components/SectionHead";
import { AsideCard, PageBanner, ServiceCard, ServiceNav } from "@/components/Sections";
import { serviceBySlug, services, visitSteps } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  return {
    title: `${s.title} in Dehradun`,
    description: `${s.short} ${s.title} by Dr. Kailash at Race Course, Dehradun.`,
    alternates: { canonical: `/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();
  const related = services.filter((r) => r.slug !== s.slug).slice(0, 3);

  return (
    <>
      <PageBanner title={`${s.title} *In Dehradun*`} crumbs={[{ label: "Services", href: "/services" }, { label: s.title }]} img={s.img ?? "/images/clinic.jpeg"} pos="50% 40%" />

      <section className="section">
        <div className="wrap prose-wrap">
          <article className="prose">
            <div className="svc-hero">
              {s.img ? (
                <Image src={s.img} alt={`${s.title} at Dr. Kailash Physiotherapy`} fill sizes="(max-width: 900px) 100vw, 760px" style={{ objectPosition: "50% 40%" }} />
              ) : (
                <span className="svc-hero__art"><Icon name={s.icon} size={140} /></span>
              )}
            </div>
            <Eyebrow>Treatment Overview</Eyebrow>
            <h2><Hl text={`What Is *${s.title}?*`} /></h2>
            <p>{s.intro}</p>

            <div className="two-boxes">
              <Reveal className="ibox">
                <h3>Helps With</h3>
                <ul className="ticks">{s.helps.map((h) => <li key={h}><Icon name="check" size={16} />{h}</li>)}</ul>
              </Reveal>
              <Reveal className="ibox ibox--dark" delay={100}>
                <h3>What To Expect</h3>
                <ul className="ticks">{s.expect.map((h) => <li key={h}><Icon name="check" size={16} />{h}</li>)}</ul>
              </Reveal>
            </div>

            <h2><Hl text="How Your *Treatment* Works" /></h2>
            <ol className="steps steps--compact">
              {visitSteps.map((v, k) => (
                <li key={v.title} className="step">
                  <span className="step__num">{String(k + 1).padStart(2, "0")}</span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </li>
              ))}
            </ol>

            <div className="note">Every treatment starts with an assessment and a safety screen. If {s.title.toLowerCase()} isn&apos;t right for you, Dr. Kailash will recommend a better option.</div>
          </article>
          <div className="sidebar">
            <ServiceNav current={s.slug} />
            <AsideCard />
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <div className="split-head">
            <div><Eyebrow>Explore More</Eyebrow><h2><Hl text="Related *Services*" /></h2></div>
          </div>
          <div className="sgrid-all">
            {related.map((r) => <ServiceCard key={r.slug} s={r} />)}
          </div>
        </div>
      </section>
    </>
  );
}
