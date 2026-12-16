import { Link } from "react-router-dom";

const links = [
  { label: "What I offer", href: "/#offer" },
  { label: "Certifications", href: "/#credentials" },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-parchment/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-site mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex flex-col leading-none">
          <span className="font-display text-lg md:text-xl text-ink tracking-tight">Sahawat Nilwatcharamanee</span>
          <span className="font-body text-[10px] tracking-widest2 uppercase text-muted mt-1">Crosswalk Wisdom</span>
        </Link>
        <nav className="flex items-center gap-6 md:gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hidden sm:inline font-body text-sm text-muted hover:text-ink transition-colors">
              {l.label}
            </a>
          ))}
          <a href="/#contact" className="font-body text-sm font-medium px-5 py-2.5 rounded-sm bg-forest text-parchment hover:bg-ink transition-colors">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
