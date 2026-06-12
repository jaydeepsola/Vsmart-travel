import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const links = [
  { to: "/", label: "Home" },
  { to: "/packages", label: "Packages" },
  { to: "/tickets", label: "Tickets" },
  { to: "/destinations", label: "Destinations" },
  { to: "/corporate", label: "Corporate" },
  { to: "/blog", label: "Travel Stories" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Only the home route has a full-bleed dark hero behind the header.
  // Every other route has light backgrounds, so the header must stay solid/light from the start.
  const hasDarkHero = location.pathname === "/";
  const solid = scrolled || !hasDarkHero;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 py-2 transition-all duration-500 ${
            solid ? "glass-light shadow-deep border border-border/60" : "bg-transparent"
          }`}
        >
          <Link to="/" className="flex items-center gap-3 group">
            <span className="h-11 w-11 rounded-xl overflow-hidden ring-1 ring-border bg-white shadow-sm">
              <img src={logo} alt="V-Smart Travel logo" className="h-full w-full object-cover" />
            </span>
            <span className={`font-display text-lg leading-tight transition-colors ${solid ? "text-foreground" : "text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"}`}>
              V-Smart <span className="text-gradient-sunset italic">Travel</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => {
              const active = l.to === "/" ? location.pathname === "/" : location.pathname.startsWith(l.to);
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                    solid ? "text-foreground hover:text-primary" : "text-white hover:text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)]"
                  } ${active ? "after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:h-1 after:w-1 after:rounded-full after:bg-sunset" : ""}`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center rounded-full bg-gradient-sunset px-5 py-2.5 text-sm font-semibold text-white shadow-glow ring-1 ring-white/20 hover:scale-[1.03] transition-transform"
            >
              Plan My Trip
            </Link>
            <button
              type="button"
              className={`lg:hidden p-2 rounded-md transition-colors ${solid ? "text-foreground hover:bg-muted" : "text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)]"}`}
              onClick={() => setOpen((o) => !o)}
              aria-label="Open menu"
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden mt-2 rounded-2xl glass-light shadow-deep p-4 animate-[fade-up_0.3s_ease-out]">
            <nav className="flex flex-col gap-1">
              {links.map((l) => (
                <Link key={l.to} to={l.to} className="px-4 py-3 rounded-xl text-foreground hover:bg-muted">
                  {l.label}
                </Link>
              ))}
              <Link to="/contact" className="mt-2 text-center rounded-xl bg-gradient-sunset px-5 py-3 font-semibold text-white">
                Plan My Trip
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
