import { createFileRoute } from "@tanstack/react-router";
import { IndiaMap } from "@/components/IndiaMap";

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      { title: "Interactive India Destinations Map | V-Smart Travel" },
      { name: "description", content: "Explore our 15 curated India travel destinations on an interactive map — Goa, Manali, Udaipur, Jawai, Jaisalmer and more." },
      { property: "og:title", content: "India Destinations Map | V-Smart Travel" },
      { property: "og:description", content: "Tap any pin to discover your next escape across India." },
    ],
  }),
  component: DestinationsPage,
});

function DestinationsPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-xs uppercase tracking-[0.3em] text-sunset font-semibold">Interactive Map</p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl">Where shall we take you?</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">Click any glowing pin to preview the destination, its highlights and the best time to visit.</p>
        <div className="mt-14">
          <IndiaMap />
        </div>
      </div>
    </div>
  );
}
