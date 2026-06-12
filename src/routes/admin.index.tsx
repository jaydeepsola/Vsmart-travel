import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Upload, Loader2, Eye, EyeOff, GripVertical } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

type Pkg = {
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
  itinerary: { day: string; title: string; detail: string }[];
  inclusions: string[];
  exclusions: string[];
  published: boolean;
  sort_order: number;
};

const REGIONS = ["Beach", "Mountain", "Heritage", "Wildlife", "Hill Station"];

const empty = (): Pkg => ({
  id: "", slug: "", name: "", tagline: "", region: "Beach", duration: "",
  image: "", map_x: 22, map_y: 50, highlights: [], overview: "", best_time: "",
  itinerary: [{ day: "Day 1", title: "", detail: "" }],
  inclusions: [], exclusions: [], published: true, sort_order: 0,
});

function AdminDashboard() {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<Pkg | null>(null);

  const { data: packages, isLoading } = useQuery({
    queryKey: ["admin", "packages"],
    queryFn: async () => {
      const { data, error } = await supabase.from("packages").select("*").order("sort_order").order("name");
      if (error) throw error;
      return data as unknown as Pkg[];
    },
  });

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("packages").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Package deleted");
      qc.invalidateQueries({ queryKey: ["admin", "packages"] });
      qc.invalidateQueries({ queryKey: ["packages"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const togglePublish = useMutation({
    mutationFn: async (p: Pkg) => {
      const { error } = await supabase.from("packages").update({ published: !p.published }).eq("id", p.id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "packages"] });
      qc.invalidateQueries({ queryKey: ["packages"] });
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl">Packages</h2>
          <p className="text-sm text-muted-foreground">{packages?.length ?? 0} total · Manage destinations shown on the public site.</p>
        </div>
        <Button onClick={() => setEditing(empty())}>
          <Plus className="h-4 w-4" /> New package
        </Button>
      </div>

      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        {isLoading ? (
          <div className="p-10 text-center text-muted-foreground"><Loader2 className="h-5 w-5 animate-spin inline" /></div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="text-left px-4 py-3"></th>
                <th className="text-left px-4 py-3">Name</th>
                <th className="text-left px-4 py-3">Region</th>
                <th className="text-left px-4 py-3">Duration</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-right px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {packages?.map((p) => (
                <tr key={p.id} className="border-t border-border hover:bg-muted/20">
                  <td className="px-4 py-3">
                    {p.image ? <img src={p.image} alt="" className="h-10 w-14 object-cover rounded" /> : <div className="h-10 w-14 rounded bg-muted" />}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium">{p.name}</div>
                    <div className="text-xs text-muted-foreground">/{p.slug}</div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{p.region}</td>
                  <td className="px-4 py-3 text-muted-foreground">{p.duration}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => togglePublish.mutate(p)} className="inline-flex items-center gap-1.5 text-xs">
                      {p.published ? <><Eye className="h-3.5 w-3.5 text-green-600" /> Published</> : <><EyeOff className="h-3.5 w-3.5 text-muted-foreground" /> Hidden</>}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button variant="ghost" size="sm" onClick={() => setEditing({ ...p, itinerary: p.itinerary ?? [], highlights: p.highlights ?? [], inclusions: p.inclusions ?? [], exclusions: p.exclusions ?? [] })}>
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => { if (confirm(`Delete "${p.name}"?`)) del.mutate(p.id); }}>
                      <Trash2 className="h-3.5 w-3.5 text-destructive" />
                    </Button>
                  </td>
                </tr>
              ))}
              {packages?.length === 0 && (
                <tr><td colSpan={6} className="p-10 text-center text-muted-foreground">No packages yet. Click "New package" to add one.</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      <Sheet open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <SheetContent className="sm:max-w-2xl overflow-y-auto">
          {editing && <PackageEditor pkg={editing} onClose={() => setEditing(null)} />}
        </SheetContent>
      </Sheet>
    </div>
  );
}

function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function PackageEditor({ pkg, onClose }: { pkg: Pkg; onClose: () => void }) {
  const qc = useQueryClient();
  const [p, setP] = useState<Pkg>(pkg);
  const [uploading, setUploading] = useState(false);
  const isNew = !pkg.id;

  const save = useMutation({
    mutationFn: async () => {
      const slug = p.slug || slugify(p.name);
      const payload = {
        slug, name: p.name, tagline: p.tagline, region: p.region, duration: p.duration,
        image: p.image, map_x: p.map_x, map_y: p.map_y, highlights: p.highlights,
        overview: p.overview, best_time: p.best_time, itinerary: p.itinerary,
        inclusions: p.inclusions, exclusions: p.exclusions, published: p.published, sort_order: p.sort_order,
      };
      if (isNew) {
        const { error } = await supabase.from("packages").insert(payload);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("packages").update(payload).eq("id", p.id);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      toast.success(isNew ? "Package created" : "Package updated");
      qc.invalidateQueries({ queryKey: ["admin", "packages"] });
      qc.invalidateQueries({ queryKey: ["packages"] });
      onClose();
    },
    onError: (e: Error) => toast.error(e.message),
  });

  async function uploadImage(file: File) {
    setUploading(true);
    try {
      const ext = file.name.split(".").pop() || "jpg";
      const path = `${slugify(p.name || "package")}-${Date.now()}.${ext}`;
      const { error } = await supabase.storage.from("package-images").upload(path, file, { cacheControl: "3600", upsert: false });
      if (error) throw error;
      const { data } = supabase.storage.from("package-images").getPublicUrl(path);
      setP({ ...p, image: data.publicUrl });
      toast.success("Image uploaded");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  const arrEditor = (label: string, items: string[], onChange: (v: string[]) => void, placeholder: string) => (
    <div>
      <Label>{label}</Label>
      <div className="space-y-2 mt-1.5">
        {items.map((it, idx) => (
          <div key={idx} className="flex gap-2">
            <Input value={it} onChange={(e) => { const next = [...items]; next[idx] = e.target.value; onChange(next); }} placeholder={placeholder} />
            <Button type="button" variant="ghost" size="icon" onClick={() => onChange(items.filter((_, i) => i !== idx))}><Trash2 className="h-4 w-4" /></Button>
          </div>
        ))}
        <Button type="button" variant="outline" size="sm" onClick={() => onChange([...items, ""])}><Plus className="h-3.5 w-3.5" /> Add</Button>
      </div>
    </div>
  );

  return (
    <>
      <SheetHeader>
        <SheetTitle>{isNew ? "New package" : `Edit: ${pkg.name}`}</SheetTitle>
        <SheetDescription>Fields marked * are required. Changes go live immediately when Published is on.</SheetDescription>
      </SheetHeader>

      <form onSubmit={(e) => { e.preventDefault(); save.mutate(); }} className="mt-6 space-y-5">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label>Name *</Label>
            <Input required value={p.name} onChange={(e) => setP({ ...p, name: e.target.value, slug: p.slug || slugify(e.target.value) })} />
          </div>
          <div>
            <Label>Slug *</Label>
            <Input required value={p.slug} onChange={(e) => setP({ ...p, slug: slugify(e.target.value) })} />
          </div>
        </div>

        <div>
          <Label>Tagline</Label>
          <Input value={p.tagline} onChange={(e) => setP({ ...p, tagline: e.target.value })} placeholder="Short one-liner" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label>Region</Label>
            <Select value={p.region} onValueChange={(v) => setP({ ...p, region: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {REGIONS.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Duration</Label>
            <Input value={p.duration} onChange={(e) => setP({ ...p, duration: e.target.value })} placeholder="4 Days / 3 Nights" />
          </div>
        </div>

        <div>
          <Label>Cover Image</Label>
          <div className="mt-1.5 flex items-center gap-3">
            {p.image && <img src={p.image} alt="" className="h-16 w-24 object-cover rounded border border-border" />}
            <label className="inline-flex items-center gap-2 rounded-md border border-input bg-background px-3 h-9 cursor-pointer hover:bg-accent text-sm">
              {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
              Upload image
              <input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadImage(f); }} />
            </label>
          </div>
          <Input className="mt-2" value={p.image} onChange={(e) => setP({ ...p, image: e.target.value })} placeholder="or paste an image URL" />
        </div>

        <div>
          <Label>Overview</Label>
          <Textarea rows={4} value={p.overview} onChange={(e) => setP({ ...p, overview: e.target.value })} />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <Label>Best time</Label>
            <Input value={p.best_time} onChange={(e) => setP({ ...p, best_time: e.target.value })} placeholder="October to March" />
          </div>
          <div>
            <Label>Map X (0-40)</Label>
            <Input type="number" step="0.01" value={p.map_x ?? ""} onChange={(e) => setP({ ...p, map_x: e.target.value ? Number(e.target.value) : null })} />
          </div>
          <div>
            <Label>Map Y (0-100)</Label>
            <Input type="number" step="0.01" value={p.map_y ?? ""} onChange={(e) => setP({ ...p, map_y: e.target.value ? Number(e.target.value) : null })} />
          </div>
        </div>

        {arrEditor("Highlights", p.highlights, (v) => setP({ ...p, highlights: v }), "e.g. Sunset cruise on Mandovi")}
        {arrEditor("Inclusions", p.inclusions, (v) => setP({ ...p, inclusions: v }), "e.g. Daily breakfast")}
        {arrEditor("Exclusions", p.exclusions, (v) => setP({ ...p, exclusions: v }), "e.g. Airfare")}

        <div>
          <Label>Itinerary</Label>
          <div className="space-y-3 mt-1.5">
            {p.itinerary.map((it, idx) => (
              <div key={idx} className="rounded-xl border border-border p-3 space-y-2">
                <div className="flex items-center gap-2">
                  <GripVertical className="h-4 w-4 text-muted-foreground" />
                  <Input value={it.day} onChange={(e) => { const next = [...p.itinerary]; next[idx] = { ...it, day: e.target.value }; setP({ ...p, itinerary: next }); }} placeholder="Day 1" className="max-w-[100px]" />
                  <Input value={it.title} onChange={(e) => { const next = [...p.itinerary]; next[idx] = { ...it, title: e.target.value }; setP({ ...p, itinerary: next }); }} placeholder="Title" />
                  <Button type="button" variant="ghost" size="icon" onClick={() => setP({ ...p, itinerary: p.itinerary.filter((_, i) => i !== idx) })}><Trash2 className="h-4 w-4" /></Button>
                </div>
                <Textarea rows={2} value={it.detail} onChange={(e) => { const next = [...p.itinerary]; next[idx] = { ...it, detail: e.target.value }; setP({ ...p, itinerary: next }); }} placeholder="Day detail…" />
              </div>
            ))}
            <Button type="button" variant="outline" size="sm" onClick={() => setP({ ...p, itinerary: [...p.itinerary, { day: `Day ${p.itinerary.length + 1}`, title: "", detail: "" }] })}>
              <Plus className="h-3.5 w-3.5" /> Add day
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-border p-3">
          <div>
            <Label>Published</Label>
            <p className="text-xs text-muted-foreground">Show this package on the public site</p>
          </div>
          <Switch checked={p.published} onCheckedChange={(v) => setP({ ...p, published: v })} />
        </div>

        <div>
          <Label>Sort order</Label>
          <Input type="number" value={p.sort_order} onChange={(e) => setP({ ...p, sort_order: Number(e.target.value) || 0 })} />
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-border">
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={save.isPending}>
            {save.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
            {isNew ? "Create package" : "Save changes"}
          </Button>
        </div>
      </form>
    </>
  );
}
