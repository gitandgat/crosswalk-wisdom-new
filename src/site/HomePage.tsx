import { Link } from "react-router-dom";
import Layout, { Stripes } from "./Layout";
import { images, offers, person, projects } from "./content";

export default function HomePage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="max-w-site mx-auto px-6 md:px-12 pt-16 pb-20 md:pt-24 md:pb-28 grid lg:grid-cols-[3fr_2fr] gap-12 items-center">
        <div>
        <Stripes className="mb-8" />
        <p className="eyebrow mb-5">{person.name} · {person.place}</p>
        <h1 className="font-display text-5xl md:text-7xl text-ink leading-[1.05] max-w-4xl">
          Get stronger before you get sick.
        </h1>
        <p className="mt-8 text-lg md:text-xl text-muted max-w-2xl leading-relaxed">
          I'm Sahawat, an MD-trained personal trainer and health coach. I left medicine because I
          wanted to help people before illness starts, not after. Now I help people build the
          strength and habits that keep them well.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link to="/work-with-me" className="font-body text-sm font-medium px-6 py-3 rounded-sm bg-forest text-parchment hover:bg-ink transition-colors">
            Work with me
          </Link>
          <Link to="/about" className="font-body text-sm font-medium px-6 py-3 rounded-sm border border-ink/20 text-ink hover:border-ink transition-colors">
            Read my story
          </Link>
        </div>
        </div>
        <img
          src={images.crossingGuard.src}
          alt={images.crossingGuard.alt}
          className="w-full aspect-[4/5] object-cover object-[45%_50%] rounded-sm shadow-lg"
        />
      </section>

      {/* Short story */}
      <section className="bg-card border-y border-border">
        <div className="max-w-site mx-auto px-6 md:px-12 py-20 grid md:grid-cols-[1fr_2fr] gap-10">
          <div>
            <p className="eyebrow mb-6">Why prevention</p>
            <img src={images.crossing.src} alt={images.crossing.alt} className="w-full aspect-video object-cover rounded-sm" loading="lazy" />
          </div>
          <div className="space-y-5 text-lg text-ink/85 leading-relaxed max-w-prose2">
            <p>
              Medicine trained me to treat illness once it arrives. I'd rather help people before it
              does, with strength, food, sleep and less stress.
            </p>
            <p>
              Then I spent a year and a half as a crossing guard in Toronto, helping people get
              safely across the street. That's still how I think about health: small, careful steps,
              taken every day.
            </p>
            <Link to="/about" className="inline-block text-forest font-medium hover:underline">
              More about me →
            </Link>
          </div>
        </div>
      </section>

      {/* Offers */}
      <section className="max-w-site mx-auto px-6 md:px-12 py-20">
        <p className="eyebrow mb-4">How I can help</p>
        <h2 className="font-display text-3xl md:text-4xl text-ink mb-10">Three ways to work together</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {offers.map((o) => (
            <div key={o.title} className="bg-white/60 border border-border rounded-sm overflow-hidden flex flex-col">
              <img src={o.image.src} alt={o.image.alt} className="w-full h-44 object-cover" loading="lazy" />
              <div className="p-7 flex flex-col flex-1">
              <p className="text-xs uppercase tracking-widest2 text-muted mb-3">{o.where} · {o.status}</p>
              <h3 className="font-display text-2xl text-ink mb-3">{o.title}</h3>
              <p className="text-muted leading-relaxed flex-1">{o.body}</p>
              <a href={o.cta.href} className="mt-6 text-forest font-medium hover:underline">{o.cta.label} →</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects teaser */}
      <section className="bg-charcoal text-parchment">
        <div className="max-w-site mx-auto px-6 md:px-12 py-20">
          <p className="font-body text-xs font-medium tracking-widest2 uppercase text-forest-light/80 mb-4">Things I've built</p>
          <h2 className="font-display text-3xl md:text-4xl mb-10">Tools for better movement and coaching</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((p) => (
              <div key={p.name} className="border border-parchment/15 rounded-sm p-7">
                <p className="text-xs uppercase tracking-widest2 text-parchment/60 mb-3">{p.kind}</p>
                <h3 className="font-display text-2xl mb-3">{p.name}</h3>
                <p className="text-parchment/75 leading-relaxed">{p.summary}</p>
              </div>
            ))}
          </div>
          <Link to="/projects" className="inline-block mt-8 text-forest-light font-medium hover:underline">
            See all projects →
          </Link>
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-site mx-auto px-6 md:px-12 py-20 text-center">
        <h2 className="font-display text-3xl md:text-4xl text-ink mb-4">Have a question about your health or training?</h2>
        <p className="text-muted mb-8">Write to me.</p>
        <Link to="/contact" className="font-body text-sm font-medium px-6 py-3 rounded-sm bg-forest text-parchment hover:bg-ink transition-colors">
          Get in touch
        </Link>
      </section>
    </Layout>
  );
}
