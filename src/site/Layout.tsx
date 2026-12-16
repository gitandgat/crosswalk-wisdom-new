import type { ReactNode } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export function Stripes({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`h-2 w-24 ${className}`}
      style={{
        backgroundImage:
          "repeating-linear-gradient(90deg, #2C5F4A 0px, #2C5F4A 10px, transparent 10px, transparent 16px)",
      }}
    />
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-parchment flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="max-w-site mx-auto px-6 md:px-12 pt-16 pb-10 md:pt-24">
      <Stripes className="mb-6" />
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h1 className="font-display text-4xl md:text-6xl text-ink leading-tight max-w-3xl">{title}</h1>
      {intro && <p className="mt-6 text-lg text-muted max-w-prose2 leading-relaxed">{intro}</p>}
    </section>
  );
}

// Marks where Sahawat's own photo goes. Swap for an <img> once he sends one.
export function PhotoPlaceholder({ className = "" }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Photo of Sahawat coming soon"
      className={`w-full aspect-[4/5] rounded-sm border-2 border-dashed border-forest/40 bg-forest-light flex flex-col items-center justify-center text-center p-8 ${className}`}
    >
      <p className="font-display text-2xl text-forest">Your photo goes here</p>
      <p className="mt-2 text-sm text-forest/80 max-w-[16rem]">A clear, friendly photo of you, ideally training someone or at the gym.</p>
    </div>
  );
}
