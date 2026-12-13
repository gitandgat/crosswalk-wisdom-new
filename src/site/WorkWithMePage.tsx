import Layout, { PageHeader } from "./Layout";
import { offers } from "./content";

export default function WorkWithMePage() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Work with me"
        title="Strength and habits that keep you well."
        intro="Whether you want to train in person, change a few habits or follow a structured program, we start with where you are and build from there."
      />
      <section className="max-w-site mx-auto px-6 md:px-12 pb-20 space-y-6">
        {offers.map((o) => (
          <div key={o.title} className="bg-white/60 border border-border rounded-sm p-8 md:p-10 grid md:grid-cols-[1fr_2fr] gap-6">
            <div>
              <img src={o.image.src} alt={o.image.alt} className="w-full aspect-video object-cover rounded-sm mb-5" loading="lazy" />
              <p className="text-xs uppercase tracking-widest2 text-muted mb-2">{o.where}</p>
              <h2 className="font-display text-3xl text-ink">{o.title}</h2>
              <p className="mt-3 inline-block text-xs font-medium px-3 py-1 rounded-full bg-forest-light text-forest">{o.status}</p>
            </div>
            <div>
              <p className="text-lg text-ink/85 leading-relaxed">{o.body}</p>
              <a href={o.cta.href} className="inline-block mt-6 font-body text-sm font-medium px-6 py-3 rounded-sm bg-forest text-parchment hover:bg-ink transition-colors">
                {o.cta.label}
              </a>
            </div>
          </div>
        ))}
        <p className="text-sm text-muted max-w-prose2 pt-4">
          Coaching and training are not medical care. If you have a health condition, please check
          with your doctor before starting a new exercise program.
        </p>
      </section>
    </Layout>
  );
}
