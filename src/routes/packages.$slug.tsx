import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, X, MessageCircle, Send, ArrowLeft, Clock, Calendar, MapPin } from "lucide-react";
import { waLink } from "@/lib/destinations";
import { useDestinations, useDestination } from "@/lib/packages-db";
import { EnquiryForm } from "@/components/EnquiryForm";

export const Route = createFileRoute("/packages/$slug")({
  head: ({ params }) => ({
    meta: [
      { title: `${params.slug} Travel Package | V-Smart Travel` },
      { name: "description", content: `Explore our curated ${params.slug} travel package — itinerary, highlights, and instant WhatsApp enquiry.` },
    ],
  }),
  component: PackageDetail,
});

function PackageDetail() {
  const { slug } = Route.useParams();
  const { data: destinations = [], isLoading } = useDestinations();
  const d = useDestination(slug);
  const wa = waLink();

  if (!d) {
    if (isLoading) {
      return <div className="min-h-screen flex items-center justify-center text-muted-foreground">Loading…</div>;
    }
    throw notFound();
  }

  return (
    <div>
      <section className="relative h-[70vh] min-h-[480px] w-full overflow-hidden">
        <img src={d.image} alt={d.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/60 to-ocean-deep/30" />
        <div className="relative h-full flex flex-col justify-end pb-16 px-6 max-w-7xl mx-auto text-white">
          <Link to="/packages" className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-sunset mb-4">
            <ArrowLeft className="h-4 w-4" /> All packages
          </Link>
          <p className="text-xs uppercase tracking-[0.3em] text-sunset-soft">{d.region}</p>
          <h1 className="mt-2 font-display text-5xl sm:text-7xl">{d.name}</h1>
          <p className="mt-2 text-white/80 max-w-2xl text-lg">{d.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-6 text-sm">
            <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4 text-sunset" />Approx {d.duration}</span>
            <span className="inline-flex items-center gap-2"><Calendar className="h-4 w-4 text-sunset" />{d.bestTime}</span>
            <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-sunset" />India</span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 lg:grid-cols-[1.6fr,1fr]">
        <div className="space-y-12">
          <section>
            <h2 className="font-display text-3xl">Overview</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">{d.overview}</p>
          </section>

          <section>
            <h2 className="font-display text-3xl">Travel highlights</h2>
            <ul className="mt-5 grid sm:grid-cols-2 gap-3">
              {d.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 rounded-2xl bg-card border border-border p-4">
                  <Check className="h-5 w-5 text-sunset mt-0.5 shrink-0" />
                  <span className="text-sm">{h}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-display text-3xl">Day-wise itinerary</h2>
            <ol className="mt-6 space-y-4">
              {d.itinerary.map((item) => (
                <li key={item.day} className="relative pl-8 pb-4 border-l-2 border-sunset/30">
                  <span className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-gradient-sunset ring-4 ring-background" />
                  <p className="text-xs uppercase tracking-widest text-sunset font-semibold">{item.day}</p>
                  <h3 className="font-display text-xl mt-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{item.detail}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="grid sm:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-display text-xl mb-4">Inclusions</h3>
              <ul className="space-y-2">
                {d.inclusions.map((i) => (
                  <li key={i} className="flex items-start gap-2 text-sm"><Check className="h-4 w-4 text-primary mt-0.5" />{i}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-display text-xl mb-4">Exclusions</h3>
              <ul className="space-y-2">
                {d.exclusions.map((i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground"><X className="h-4 w-4 text-destructive mt-0.5" />{i}</li>
                ))}
              </ul>
            </div>
          </section>

          <section id="enquire">
            <h2 className="font-display text-3xl">Enquire about {d.name}</h2>
            <div className="mt-6 rounded-3xl border border-border bg-card p-6">
              <EnquiryForm defaultDestination={d.name} />
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-28 self-start">
          <div className="rounded-3xl border border-border bg-card p-7 shadow-deep">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Package</p>
            <p className="mt-1 font-display text-3xl text-primary">Approx {d.duration}</p>
            <p className="mt-1 text-sm text-muted-foreground">{d.region} · Best time: {d.bestTime}</p>

            <div className="mt-6 space-y-3">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full rounded-full text-white font-semibold py-3 transition-transform hover:scale-[1.02]" style={{ background: "var(--whatsapp)" }}>
                <MessageCircle className="h-4 w-4" /> WhatsApp Inquiry
              </a>
              <a href="#enquire" className="flex items-center justify-center gap-2 w-full rounded-full bg-gradient-sunset text-white font-semibold py-3 shadow-glow hover:scale-[1.02] transition-transform">
                <Send className="h-4 w-4" /> Send Enquiry
              </a>
              <Link to="/contact" className="flex items-center justify-center w-full rounded-full border border-input bg-card font-semibold py-3 hover:border-sunset">
                Book Now
              </Link>
            </div>

            <p className="mt-5 text-xs text-muted-foreground">No payment required to enquire. Our expert will share a custom quote.</p>
          </div>

          <div className="mt-8">
            <h4 className="font-display text-lg mb-3">You may also like</h4>
            <div className="space-y-3">
              {destinations.filter((x) => x.slug !== d.slug).slice(0, 3).map((r) => (
                <Link key={r.slug} to="/packages/$slug" params={{ slug: r.slug }} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3 hover:border-sunset transition-colors">
                  <img src={r.image} alt={r.name} className="h-14 w-14 rounded-xl object-cover" />
                  <div className="min-w-0">
                    <p className="font-medium truncate">{r.name}</p>
                    <p className="text-xs text-muted-foreground">Approx {r.duration} · {r.region}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
