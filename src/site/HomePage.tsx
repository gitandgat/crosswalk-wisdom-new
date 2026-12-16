import Layout, { PhotoPlaceholder, Stripes } from "./Layout";
import { credentials, offers, person } from "./content";

export default function HomePage() {
  return (
    <Layout>
      {/* Who I am */}
      <section className="max-w-site mx-auto px-6 md:px-12 pt-16 pb-16 md:pt-24 grid lg:grid-cols-[3fr_2fr] gap-12 items-center">
        <div>
          <Stripes className="mb-8" />
          <p className="eyebrow mb-5">{person.name} · {person.place}</p>
          <h1 className="font-display text-5xl md:text-6xl text-ink leading-[1.05] max-w-3xl">
            Get stronger before you get sick.
          </h1>
          <div className="mt-8 space-y-5 text-lg text-ink/85 leading-relaxed max-w-prose2">
            <p>
              I'm Sahawat, a personal trainer and health coach in Ottawa. I'm originally from
              Thailand and trained as a doctor. I left medicine because I wanted to help people
              prevent illness before it starts, rather than treat it after.
            </p>
            <p>
              From 2024 to 2026 I was a crossing guard in Toronto, helping people get safely across
              the street. I coach the same way: small, careful steps, repeated every day.
            </p>
          </div>
          <a href="#contact" className="inline-block mt-10 font-body text-sm font-medium px-6 py-3 rounded-sm bg-forest text-parchment hover:bg-ink transition-colors">
            Get in touch
          </a>
        </div>
        <PhotoPlaceholder className="shadow-lg" />
      </section>

      {/* What I offer */}
      <section id="offer" className="bg-card border-y border-border scroll-mt-20">
        <div className="max-w-site mx-auto px-6 md:px-12 py-16">
          <p className="eyebrow mb-4">What I offer</p>
          <div className="grid md:grid-cols-3 gap-6">
            {offers.map((o) => (
              <div key={o.title} className="bg-white/60 border border-border rounded-sm p-7 flex flex-col">
                <p className="text-xs uppercase tracking-widest2 text-muted mb-3">{o.where} · {o.status}</p>
                <h2 className="font-display text-2xl text-ink mb-3">{o.title}</h2>
                <p className="text-muted leading-relaxed flex-1">{o.body}</p>
                <a href={o.cta.href} className="mt-6 text-forest font-medium hover:underline">{o.cta.label} →</a>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted max-w-prose2">
            Training and coaching are not medical care. I don't practise medicine or diagnose. If
            you have a health condition, please check with your doctor before starting a new
            exercise program.
          </p>
        </div>
      </section>

      {/* Certifications */}
      <section id="credentials" className="max-w-site mx-auto px-6 md:px-12 py-16 scroll-mt-20">
        <p className="eyebrow mb-6">Training and certifications</p>
        <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-3 text-lg text-ink/85 max-w-3xl">
          {credentials.map((c) => (
            <li key={c} className="flex gap-3">
              <span aria-hidden="true" className="text-forest">—</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-charcoal text-parchment scroll-mt-20">
        <div className="max-w-site mx-auto px-6 md:px-12 py-16">
          <p className="font-body text-xs font-medium tracking-widest2 uppercase text-forest-light/80 mb-4">Contact</p>
          <h2 className="font-display text-3xl md:text-4xl mb-4">Let's talk.</h2>
          <p className="text-parchment/75 mb-8 max-w-prose2">
            Tell me a little about where you're starting and what you'd like to be able to do.
          </p>
          <a href={`mailto:${person.email}`} className="font-display text-2xl md:text-3xl text-forest-light underline decoration-1 underline-offset-8 break-all hover:text-parchment">
            {person.email}
          </a>
        </div>
      </section>
    </Layout>
  );
}
