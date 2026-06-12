import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { destinations as seed, type Destination } from "@/lib/destinations";

export type PackageRow = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  region: string;
  duration: string;
  image: string;
  map_x: number | null;
  map_y: number | null;
  highlights: string[];
  overview: string;
  best_time: string;
  itinerary: unknown;
  inclusions: string[];
  exclusions: string[];
  published: boolean;
  sort_order: number;
};

export function mapRow(r: PackageRow): Destination {
  return {
    slug: r.slug,
    name: r.name,
    tagline: r.tagline ?? "",
    duration: r.duration ?? "",
    image: r.image ?? "",
    region: (r.region || "Beach") as Destination["region"],
    mapX: Number(r.map_x ?? 0),
    mapY: Number(r.map_y ?? 0),
    highlights: r.highlights ?? [],
    overview: r.overview ?? "",
    bestTime: r.best_time ?? "",
    itinerary: Array.isArray(r.itinerary) ? (r.itinerary as Destination["itinerary"]) : [],
    inclusions: r.inclusions ?? [],
    exclusions: r.exclusions ?? [],
  };
}

export async function fetchPublishedPackages(): Promise<Destination[]> {
  const { data, error } = await supabase
    .from("packages")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });
  if (error) throw error;
  return (data ?? []).map((r) => mapRow(r as unknown as PackageRow));
}

export function useDestinations() {
  return useQuery({
    queryKey: ["packages", "published"],
    queryFn: fetchPublishedPackages,
    placeholderData: seed,
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });
}

export function useDestination(slug: string) {
  const { data } = useDestinations();
  return data?.find((d) => d.slug === slug);
}
