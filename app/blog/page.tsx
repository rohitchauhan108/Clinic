import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import SectionHead from "@/components/SectionHead";
import { PageBanner } from "@/components/Sections";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Simple guides to pain, injuries and recovery from Dr. Kailash Physiotherapy Clinic, Dehradun.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  return (
    <>
      <PageBanner title="Our *Blog*" crumbs={[{ label: "Blog" }]} img="/images/chiropractor-vs-physiotherapist-cover.jpg" />
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Guides To Pain & Recovery" title="Simple, *Medically Reviewed* Guides" />
          <div className="blog-grid">
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="blog-card">
                <div className="blog-card__img">
                  <Image src={p.img} alt="" fill sizes="(max-width: 700px) 100vw, 400px" />
                  <span className="blog-card__date">{p.date}</span>
                </div>
                <div className="blog-card__body">
                  <p className="meta">{p.read} · Reviewed by Dr. Kailash</p>
                  <h2>{p.title}</h2>
                  <p>{p.excerpt}</p>
                  <span className="blog-card__more">Read More <Icon name="arrow" size={16} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
