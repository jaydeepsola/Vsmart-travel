import { useState } from "react";
import { Send } from "lucide-react";
import { destinations, waLink, EMAIL } from "@/lib/destinations";

export function EnquiryForm({ defaultDestination }: { defaultDestination?: string }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const msg = [
      "*New Travel Enquiry — V-Smart Travel*",
      `Name: ${fd.get("name")}`,
      `Phone: ${fd.get("phone")}`,
      `Email: ${fd.get("email")}`,
      `City: ${fd.get("city")}`,
      `Destination: ${fd.get("destination")}`,
      `Travel Start Date: ${fd.get("startDate")}`,
      `Travel End Date: ${fd.get("endDate")}`,
      `Travelers: ${fd.get("travelers")}`,
      `Notes: ${fd.get("notes")}`,


    ].join("\n");
    window.open(waLink(msg), "_blank");
    const subject = `New Travel Enquiry — ${fd.get("destination") || "Custom Trip"}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
    setSent(true);
    e.currentTarget.reset();
  }

  const field = "w-full rounded-xl border border-input bg-card px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sunset transition";

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <input required name="name" placeholder="Full Name" className={field} />
      <input required name="phone" type="tel" placeholder="Phone Number" className={field} />
      <input required name="email" type="email" placeholder="Email Address" className={field} />
      <input required name="city" placeholder="Your City" className={field} />
      <select required name="destination" defaultValue={defaultDestination ?? ""} className={field}>
        <option value="" disabled>Select Destination</option>
        {destinations.map((d) => <option key={d.slug} value={d.name}>{d.name}</option>)}
        <option value="Custom Trip">Custom / Other</option>
      </select>
      <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">
        Travel Start Date
        <input required name="startDate" type="date" className={`${field} text-foreground`} />
      </label>
      <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">
        Travel End Date
        <input required name="endDate" type="date" className={`${field} text-foreground`} />
      </label>
      <input required name="travelers" type="number" min={1} placeholder="Number of Travelers" className={`${field} sm:col-span-2`} />


      <textarea name="notes" placeholder="Special requests (honeymoon, accessibility, dietary…)" rows={4} className={`${field} sm:col-span-2`} />
      <div className="sm:col-span-2 flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-gradient-sunset px-6 py-3 text-sm font-semibold text-white shadow-glow hover:scale-[1.02] transition-transform">
          <Send className="h-4 w-4" /> Send Enquiry via WhatsApp
        </button>
        {sent && <p className="text-sm text-primary">Our travel expert will contact you shortly.</p>}
      </div>
    </form>
  );
}
