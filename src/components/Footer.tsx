import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-border mt-auto">
    <div className="max-w-site mx-auto px-6 md:px-12 py-10 flex flex-col md:flex-row gap-4 md:items-center md:justify-between text-sm text-muted">
      <p>© {new Date().getFullYear()} Sahawat Nilwatcharamanee · Crosswalk Wisdom · Ottawa</p>
      <nav className="flex gap-6">
        <Link to="/about" className="hover:text-ink">About</Link>
        <Link to="/projects" className="hover:text-ink">Projects</Link>
        <Link to="/writing" className="hover:text-ink">Writing</Link>
        <Link to="/contact" className="hover:text-ink">Contact</Link>
      </nav>
    </div>
  </footer>
);
export default Footer;
