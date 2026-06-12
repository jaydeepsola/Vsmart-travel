import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle, Clock } from "lucide-react";
import type { Destination } from "@/lib/destinations";
import { waLink } from "@/lib/destinations";
import { PackageDialog } from "./PackageDialog";

export function DestinationCard({ d, index = 0 }: { d: Destination; index?: number }) {
  const wa = waLink();
  const [open, setOpen] = useState(false);
  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="group relative overflow-hidden rounded-3xl bg-card shadow-deep hover-lift"
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            src={d.image}
            alt={`${d.name} travel package`}
            loading="lazy"
            decoding="async"
            width={1280}
            height={1600}
            className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep/95 via-ocean-deep/30 to-transparent" />
          <span className="absolute top-4 left-4 rounded-full glass px-3 py-1 text-xs font-medium text-white">
            {d.region}
          </span>
          <div className="absolute inset-x-0 bottom-0 p-6 text-white">
            <h3 className="font-display text-2xl">{d.name}</h3>
            <p className="text-white/80 text-sm mt-1">{d.tagline}</p>
            <div className="mt-3 flex items-center gap-4 text-xs text-white/80">
              <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> Approx {d.duration}</span>
            </div>

            <div className="mt-5 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-white text-foreground px-4 py-2 text-xs font-semibold hover:bg-sunset hover:text-white transition-colors"
              >
                View Package <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white transition-colors"
                style={{ background: "var(--whatsapp)" }}
              >
                <MessageCircle className="h-3.5 w-3.5" /> Inquire
              </a>
            </div>
          </div>
        </div>
      </motion.article>
      <PackageDialog destination={d} open={open} onOpenChange={setOpen} />
    </>
  );
}
