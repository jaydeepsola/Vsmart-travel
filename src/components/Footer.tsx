import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";
import { EMAIL, FACEBOOK, INSTAGRAM, PHONE_DISPLAY, ADDRESS, MAP_LINK, waLink } from "@/lib/destinations";

export function Footer() {
  return (
    <footer className="relative mt-24 bg-gradient-ocean text-white">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-sunset to-transparent" />
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-12 w-12 rounded-xl overflow-hidden bg-white">
              <img src={logo} alt="V-Smart Travel" className="h-full w-full object-cover" />
            </span>
            <span className="font-display text-xl">V-Smart <em className="text-gradient-sunset not-italic">Travel</em></span>
          </div>
          <p className="mt-4 text-sm text-white/70 max-w-xs">
            Curated luxury travel experiences across India — beaches, palaces, mountains and wild safaris.
          </p>
          <div className="mt-5 flex gap-3">
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram" className="h-10 w-10 grid place-items-center rounded-full bg-white/10 hover:bg-sunset transition-colors">
              <Instagram className="h-5 w-5" />
            </a>
            <a href={FACEBOOK} target="_blank" rel="noreferrer" aria-label="Facebook" className="h-10 w-10 grid place-items-center rounded-full bg-white/10 hover:bg-sunset transition-colors">
              <Facebook className="h-5 w-5" />
            </a>
            <a href={waLink()} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="h-10 w-10 grid place-items-center rounded-full bg-white/10 hover:bg-[var(--whatsapp)] transition-colors">
              <Phone className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4">Explore</h4>
          <ul className="space-y-2 text-sm text-white/75">
            <li><Link to="/packages" className="hover:text-sunset">All Packages</Link></li>
            <li><Link to="/destinations" className="hover:text-sunset">Destinations Map</Link></li>
            <li><Link to="/corporate" className="hover:text-sunset">Corporate Travel</Link></li>
            <li><Link to="/blog" className="hover:text-sunset">Travel Stories</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4">Reach Us</h4>
          <ul className="space-y-3 text-sm text-white/75">
            <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5 text-sunset" /><a href={`tel:+916352297612`}>{PHONE_DISPLAY}</a></li>
            <li className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5 text-sunset" /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-sunset" /><a href={MAP_LINK} target="_blank" rel="noreferrer" className="hover:text-sunset">{ADDRESS}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4">Newsletter</h4>
          <p className="text-sm text-white/70 mb-3">Get monthly travel inspiration & exclusive package deals.</p>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input type="email" required placeholder="you@email.com" className="flex-1 rounded-full bg-white/10 border border-white/20 px-4 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-sunset" />
            <button className="rounded-full bg-gradient-sunset px-4 py-2 text-sm font-semibold">Join</button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/60">
          <p>© {new Date().getFullYear()} V-Smart Travel. All rights reserved.</p>
          <p>Crafted with love for travelers.</p>
        </div>
      </div>
    </footer>
  );
}
