import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useDestinations } from "@/lib/packages-db";
import { INDIA_PATH, INDIA_VIEWBOX } from "@/lib/india-map-data";

export function IndiaMap() {
  const [active, setActive] = useState<string | null>(null);
  const { data: destinations = [] } = useDestinations();
  const activeDest = destinations.find((d) => d.slug === active);

  return (
    <div className="relative grid gap-8 lg:grid-cols-[1.1fr,1fr] items-center">
      <div className="relative aspect-square w-full max-w-[560px] mx-auto">
        <svg viewBox={INDIA_VIEWBOX} className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="indiaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.78 0.12 225)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="oklch(0.32 0.10 250)" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <path d={INDIA_PATH} fill="url(#indiaGrad)" stroke="oklch(0.32 0.10 250)" strokeWidth="0.4" />
          {destinations.map((d) => (
            <g key={d.slug} className="cursor-pointer" onMouseEnter={() => setActive(d.slug)} onClick={() => setActive(d.slug)}>
              <circle cx={d.mapX} cy={d.mapY} r={active === d.slug ? 2.4 : 1.4} fill="oklch(0.74 0.17 60)" className="transition-all duration-300">
                <animate attributeName="r" values="1.4;2.2;1.4" dur="2.4s" repeatCount="indefinite" />
              </circle>
              <circle cx={d.mapX} cy={d.mapY} r="3.5" fill="oklch(0.74 0.17 60)" opacity={active === d.slug ? 0.25 : 0.1} />
              {active === d.slug && (
                <text x={d.mapX} y={d.mapY - 3.5} textAnchor="middle" fontSize="2.6" fill="oklch(0.24 0.08 252)" fontWeight="600">
                  {d.name}
                </text>
              )}
            </g>
          ))}
        </svg>
        <p className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-muted-foreground">Tap a pin to preview the destination</p>
      </div>

      <div className="min-h-[360px] relative">
        <AnimatePresence mode="wait">
          {activeDest ? (
            <motion.div
              key={activeDest.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5 }}
              className="overflow-hidden rounded-3xl shadow-deep bg-card"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={activeDest.image} alt={activeDest.name} className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep/85 to-transparent" />
                <div className="absolute bottom-4 left-5 text-white">
                  <p className="text-xs uppercase tracking-widest text-sunset-soft">{activeDest.region}</p>
                  <h3 className="font-display text-3xl">{activeDest.name}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm text-muted-foreground">{activeDest.overview}</p>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                  <span>{activeDest.duration}</span>
                  <Link to="/packages/$slug" params={{ slug: activeDest.slug }} className="ml-auto rounded-full bg-gradient-sunset px-5 py-2 text-xs font-semibold text-white">
                    View Package
                  </Link>
                </div>

              </div>
            </motion.div>
          ) : (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="rounded-3xl border-2 border-dashed border-border p-10 text-center">
              <h3 className="font-display text-2xl">India, your way</h3>
              <p className="mt-2 text-muted-foreground text-sm">Hover or tap any of the {destinations.length} glowing pins to start dreaming of your next escape.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
