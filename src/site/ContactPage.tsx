import Layout, { PageHeader } from "./Layout";
import { person } from "./content";

export default function ContactPage() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk."
        intro="Questions about training, coaching or one of my projects? Send me an email and tell me a little about where you're starting."
      />
      <section className="max-w-site mx-auto px-6 md:px-12 pb-24">
        <a
          href={`mailto:${person.email}`}
          className="inline-block font-display text-2xl md:text-4xl text-forest hover:text-ink underline decoration-1 underline-offset-8 break-all"
        >
          {person.email}
        </a>
        <p className="mt-8 text-muted">Based in {person.place}. Online coaching anywhere.</p>
      </section>
    </Layout>
  );
}
