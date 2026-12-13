import { Link } from "react-router-dom";
import Layout, { PageHeader } from "./Layout";
import { posts } from "../data/posts";
import { featuredPostSlugs } from "./content";

export default function WritingPage() {
  const list = featuredPostSlugs
    .map((slug) => posts.find((p) => p.slug === slug))
    .filter((p): p is (typeof posts)[number] => Boolean(p));

  return (
    <Layout>
      <PageHeader
        eyebrow="Writing"
        title="Notes on strength, habits and staying well."
        intro="I write about prevention: training for the decades ahead, recovering from burnout, and the small habits that add up."
      />
      <section className="max-w-site mx-auto px-6 md:px-12 pb-20 grid md:grid-cols-2 gap-6">
        {list.map((p) => (
          <Link key={p.slug} to={`/blog/${p.slug}`} className="group bg-white/60 border border-border rounded-sm overflow-hidden flex flex-col hover:border-forest transition-colors">
            <img src={p.image} alt={p.imageAlt} className="w-full h-52 object-cover" loading="lazy" />
            <div className="p-6 flex-1 flex flex-col">
              <p className="text-xs uppercase tracking-widest2 text-muted mb-2">{p.date} · {p.readTime}</p>
              <h2 className="font-display text-2xl text-ink group-hover:text-forest transition-colors">{p.title}</h2>
              <p className="mt-3 text-muted leading-relaxed">{p.excerpt}</p>
            </div>
          </Link>
        ))}
      </section>
    </Layout>
  );
}
