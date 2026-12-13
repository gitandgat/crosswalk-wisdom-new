import { Link } from "react-router-dom";
import Layout, { PageHeader } from "./Layout";
import { credentials, images } from "./content";

export default function AboutPage() {
  return (
    <Layout>
      <PageHeader eyebrow="About" title="From treating illness to helping people stay well." />
      <section className="max-w-site mx-auto px-6 md:px-12 pb-20 grid md:grid-cols-[2fr_1fr] gap-14">
        <div className="space-y-6 text-lg text-ink/85 leading-relaxed max-w-prose2">
          <p>
            I'm Sahawat. I'm originally from Thailand, and I trained as a doctor. I left clinical
            medicine because I wanted to prevent illness before it starts, rather than treat it after.
          </p>
          <p>
            Since then I've trained as a health coach with IIN and as a personal trainer with NASM,
            and worked a range of jobs in Canada while building toward this work.
          </p>
          <p>
            From 2024 to 2026 I was a crossing guard in Toronto, helping people get safely from one
            side of the street to the other. It taught me that safety is built from small steps,
            repeated every day. That's how I coach now.
          </p>
          <p>
            Today I live in Ottawa. I'm setting up in-person personal training, I coach people on
            the habits that keep them healthy, and I build simple tools that make movement and
            coaching easier to follow. In January 2027 I'm starting a health promotion bridge
            program to keep learning.
          </p>
          <p>
            I don't practise medicine and I don't diagnose. What I bring from my medical training is
            a solid grounding in how the body works and a strong respect for when to send someone to
            their doctor.
          </p>
          <Link to="/work-with-me" className="inline-block text-forest font-medium hover:underline">
            See how I can help →
          </Link>
        </div>
        <aside className="space-y-6 h-fit">
          <img src={images.crossingGuard.src} alt={images.crossingGuard.alt} className="w-full aspect-[4/5] object-cover object-[45%_50%] rounded-sm" />
          <div className="bg-card border border-border rounded-sm p-7">
          <p className="eyebrow mb-5">Training and credentials</p>
          <ul className="space-y-3 text-ink/85">
            {credentials.map((c) => (
              <li key={c} className="flex gap-3">
                <span aria-hidden="true" className="text-forest">—</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
          </div>
        </aside>
      </section>
    </Layout>
  );
}
