import Layout, { PageHeader } from "./Layout";
import { images, projects } from "./content";

export default function ProjectsPage() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Projects"
        title="Tools I've built."
        intro="I build small, practical tools for movement and coaching, mostly with AI coding assistants. Here's what I've made so far."
      />
      <div className="max-w-site mx-auto px-6 md:px-12 pb-10">
        <img src={images.workspace.src} alt={images.workspace.alt} className="w-full h-64 md:h-80 object-cover object-center rounded-sm" />
      </div>
      <section className="max-w-site mx-auto px-6 md:px-12 pb-20 space-y-8">
        {projects.map((p) => (
          <article key={p.name} className="bg-white/60 border border-border rounded-sm p-8 md:p-10">
            <p className="text-xs uppercase tracking-widest2 text-muted mb-2">{p.kind}</p>
            <h2 className="font-display text-3xl md:text-4xl text-ink mb-4">{p.name}</h2>
            <p className="text-lg text-ink/85 leading-relaxed max-w-prose2">{p.summary}</p>
            <ul className="mt-6 space-y-2 text-ink/80">
              {p.details.map((d) => (
                <li key={d} className="flex gap-3">
                  <span aria-hidden="true" className="text-forest">—</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">Built with {p.built}</p>
            {p.link && (
              <a href={p.link.href} className="inline-block mt-6 text-forest font-medium hover:underline">
                {p.link.label} →
              </a>
            )}
          </article>
        ))}
      </section>
    </Layout>
  );
}
