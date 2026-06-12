import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Check, X, MessageCircle, Clock, Calendar, MapPin, Tag, ChevronLeft, ChevronRight } from "lucide-react";
import type { Destination } from "@/lib/destinations";
import { waLink } from "@/lib/destinations";

export function PackageDialog({
  destination,
  open,
  onOpenChange,
}: {
  destination: Destination | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [imgIdx, setImgIdx] = useState(0);
  const d = destination;
  if (!d) return null;

  // For now each destination has one cover image — gallery falls back to a single slide.
  const images = [d.image];
  const wa = waLink(`I'm Interested for travelling — ${d.name}`);

  const next = () => setImgIdx((i) => (i + 1) % images.length);
  const prev = () => setImgIdx((i) => (i - 1 + images.length) % images.length);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-5xl w-[95vw] p-0 overflow-hidden border-white/10 bg-card/80 backdrop-blur-2xl shadow-deep rounded-3xl max-h-[92vh]"
      >
        <DialogTitle className="sr-only">{d.name} travel package</DialogTitle>
        <DialogDescription className="sr-only">{d.tagline}</DialogDescription>

        <AnimatePresence mode="wait">
          <motion.div
            key={d.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid lg:grid-cols-[1.1fr,1fr] max-h-[92vh] overflow-y-auto"
          >
            {/* Image / Gallery */}
            <div className="relative h-72 lg:h-auto min-h-[320px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={imgIdx}
                  src={images[imgIdx]}
                  alt={`${d.name} — ${imgIdx + 1}`}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep/90 via-ocean-deep/30 to-transparent" />

              {images.length > 1 && (
                <>
                  <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 grid place-items-center rounded-full glass text-white hover:bg-white/20">
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 grid place-items-center rounded-full glass text-white hover:bg-white/20">
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              <div className="absolute top-4 left-4 flex gap-2">
                <span className="rounded-full glass px-3 py-1 text-xs font-medium text-white">{d.region}</span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-xs uppercase tracking-[0.3em] text-sunset-soft">Travel Package</p>
                <h2 className="mt-1 font-display text-4xl sm:text-5xl">{d.name}</h2>
                <p className="text-white/85 mt-1">{d.tagline}</p>
              </div>
            </div>

            {/* Details */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl border border-border/60 bg-background/50 p-3">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Duration</p>
                  <p className="mt-1 font-semibold inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-sunset" /> Approx {d.duration}</p>
                </div>
                <div className="rounded-2xl border border-border/60 bg-background/50 p-3">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Best Time</p>
                  <p className="mt-1 font-semibold inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-sunset" /> {d.bestTime}</p>
                </div>
                <div className="rounded-2xl border border-border/60 bg-background/50 p-3">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Region</p>
                  <p className="mt-1 font-semibold inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-sunset" /> {d.region}</p>
                </div>
                <div className="rounded-2xl border border-border/60 bg-background/50 p-3">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Starting Price</p>
                  <p className="mt-1 font-semibold inline-flex items-center gap-1.5"><Tag className="h-3.5 w-3.5 text-sunset" /> *****</p>
                </div>
              </div>

              <div>
                <h3 className="font-display text-xl">Overview</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d.overview}</p>
              </div>

              <div>
                <h3 className="font-display text-xl">Travel highlights</h3>
                <ul className="mt-3 grid sm:grid-cols-2 gap-2">
                  {d.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm">
                      <Check className="h-4 w-4 text-sunset mt-0.5 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-xl">Day-wise itinerary</h3>
                <ol className="mt-3 space-y-3">
                  {d.itinerary.map((it) => (
                    <li key={it.day} className="relative pl-6 border-l-2 border-sunset/30 pb-1">
                      <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-gradient-sunset ring-4 ring-card" />
                      <p className="text-[10px] uppercase tracking-widest text-sunset font-semibold">{it.day}</p>
                      <p className="font-medium text-sm">{it.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{it.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div className="rounded-2xl border border-border/60 bg-background/50 p-4">
                  <h4 className="font-semibold text-sm mb-2">Included facilities</h4>
                  <ul className="space-y-1.5">
                    {d.inclusions.map((i) => (
                      <li key={i} className="flex items-start gap-2 text-xs">
                        <Check className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" />{i}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-border/60 bg-background/50 p-4">
                  <h4 className="font-semibold text-sm mb-2">Exclusions</h4>
                  <ul className="space-y-1.5">
                    {d.exclusions.map((i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <X className="h-3.5 w-3.5 text-destructive mt-0.5 shrink-0" />{i}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="sticky bottom-0 -mx-6 sm:-mx-8 px-6 sm:px-8 pt-4 pb-2 bg-gradient-to-t from-card via-card/95 to-transparent">
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full text-white font-semibold py-3 text-sm transition-transform hover:scale-[1.02]"
                    style={{ background: "var(--whatsapp)" }}
                  >
                    <MessageCircle className="h-4 w-4" /> WhatsApp Inquiry
                  </a>
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full bg-gradient-sunset text-white font-semibold py-3 text-sm shadow-glow hover:scale-[1.02] transition-transform"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
