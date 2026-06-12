import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { destinations } from "@/lib/destinations";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Travel Stories & Guides | V-Smart Travel" },
      { name: "description", content: "Travel inspiration, destination guides and itineraries — Goa, Manali, Udaipur, hill stations of India and more from V-Smart Travel." },
      { property: "og:title", content: "Travel Stories | V-Smart Travel" },
      { property: "og:description", content: "Destination guides and travel inspiration from V-Smart Travel." },
    ],
  }),
  component: BlogPage,
});

const stories = [
  { slug: "best-time-goa", title: "Best Time to Visit Goa", excerpt: "When the sunsets are softest, the beaches calmest and the seafood freshest. A month-by-month guide to picking your Goa window.", image: destinations.find((d) => d.slug === "goa")!.image, read: "5 min read" },
  { slug: "top-udaipur", title: "Top Places in Udaipur", excerpt: "Beyond the City Palace — secret rooftops, hidden havelis and the best golden-hour spots around Lake Pichola.", image: destinations.find((d) => d.slug === "udaipur")!.image, read: "7 min read" },
  { slug: "manali-guide", title: "Manali Travel Guide", excerpt: "Solang Valley adventures, Rohtang Pass, old Manali cafés and the underrated hot springs — your full Himalayan playbook.", image: destinations.find((d) => d.slug === "manali")!.image, read: "8 min read" },
  { slug: "hill-stations-india", title: "Best Hill Stations in India", excerpt: "From Shimla's colonial Ridge to Saputara's Sahyadri mists — eight escapes where the heat never finds you.", image: destinations.find((d) => d.slug === "shimla")!.image, read: "6 min read" },
  { slug: "jaisalmer-desert", title: "Jaisalmer Desert Safari Guide", excerpt: "What to expect from a Sam dunes camel safari, where to stay overnight in luxury tents, and how to time the sunset just right.", image: destinations.find((d) => d.slug === "jaisalmer")!.image, read: "6 min read" },
  { slug: "jawai-leopards", title: "Jawai — India's Wild Secret", excerpt: "Why this granite-and-leopard land in southern Rajasthan deserves a spot on every wildlife lover's list.", image: destinations.find((d) => d.slug === "jawai-safari")!.image, read: "5 min read" },
];

function BlogPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-xs uppercase tracking-[0.3em] text-sunset font-semibold">Travel Stories</p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl">Inspiration, before you pack.</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">Hand-picked destination guides, itineraries and seasonal travel tips from our team on the road.</p>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((s) => (
            <article key={s.slug} className="group rounded-3xl overflow-hidden bg-card border border-border hover-lift">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="p-6">
                <p className="text-xs text-muted-foreground">{s.read}</p>
                <h2 className="mt-2 font-display text-2xl group-hover:text-sunset transition-colors">{s.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{s.excerpt}</p>
                <Link to="/contact" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Plan this trip <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
