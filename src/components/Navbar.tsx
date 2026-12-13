import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "About", to: "/about" },
  { label: "Work with me", to: "/work-with-me" },
  { label: "Projects", to: "/projects" },
  { label: "Writing", to: "/writing" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `font-body text-sm transition-colors duration-200 ${isActive ? "text-ink" : "text-muted hover:text-ink"}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen ? "bg-parchment/95 backdrop-blur-sm border-b border-border" : "bg-parchment"
      }`}
    >
      <div className="max-w-site mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex flex-col leading-none" onClick={() => setMenuOpen(false)}>
          <span className="font-display text-lg md:text-xl text-ink tracking-tight">Sahawat Nilwatcharamanee</span>
          <span className="font-body text-[10px] tracking-widest2 uppercase text-muted mt-1">Crosswalk Wisdom</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="font-body text-sm font-medium px-5 py-2.5 rounded-sm bg-forest text-parchment hover:bg-ink transition-colors duration-200"
          >
            Contact
          </Link>
        </nav>

        <button className="md:hidden p-2 text-ink" onClick={() => setMenuOpen((o) => !o)} aria-label="Toggle menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-parchment border-b border-border px-6 pb-6 pt-2 flex flex-col gap-4"
          >
            {[...links, { label: "Contact", to: "/contact" }].map((l) => (
              <NavLink key={l.to} to={l.to} className={linkClass} onClick={() => setMenuOpen(false)}>
                {l.label}
              </NavLink>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
