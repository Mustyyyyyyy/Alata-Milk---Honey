      import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
      <Link to="/" className="text-xl font-bold tracking-wide">
          Alata <span className="text-brand">Milk & Honey</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm text-white/80">
          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <a
          href="https://maps.google.com"
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-medium transition hover:bg-white/20"
        >
          Directions
        </a>
      </div>
    </header>
  );
}