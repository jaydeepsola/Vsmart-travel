import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useDestinations } from "@/lib/packages-db";
import { DestinationCard } from "@/components/DestinationCard";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "Travel Packages — Goa, Manali, Udaipur & more | V-Smart Travel" },
      { name: "description", content: "Browse curated travel packages across India — beaches, mountains, palaces, wildlife. Customizable, luxury stays, instant WhatsApp inquiries." },
      { property: "og:title", content: "Travel Packages | V-Smart Travel" },
      { property: "og:description", content: "Curated travel packages across India by V-Smart Travel." },
    ],
  }),
  component: PackagesPage,
});

const filters = ["All", "Beach", "Mountain", "Heritage", "Wildlife", "Hill Station"] as const;

function PackagesPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const { data: destinations = [] } = useDestinations();
  const list = filter === "All" ? destinations : destinations.filter((d) => d.region === filter);

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-xs uppercase tracking-[0.3em] text-sunset font-semibold">All Packages</p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl">Find your perfect escape</h1>
        <p className="mt-4 text-muted-foreground max-w-2xl">Fifteen iconic destinations across India, each crafted for unforgettable moments.</p>

        <div className="mt-10 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition-colors ${
                filter === f ? "bg-gradient-sunset border-transparent text-white shadow-glow" : "bg-card border-border text-foreground hover:border-sunset"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((d, i) => (
            <DestinationCard key={d.slug} d={d} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
