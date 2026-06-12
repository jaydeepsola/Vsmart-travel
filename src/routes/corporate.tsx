import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, Users, BedDouble, Car, Sparkles, ClipboardList } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";

export const Route = createFileRoute("/corporate")({
  head: () => ({
    meta: [
      { title: "Corporate Travel & Team Outings | V-Smart Travel" },
      { name: "description", content: "Premium corporate travel packages — team outings, retreats, group travel, organization trips. Group hotel blocks, transport, customized itineraries." },
      { property: "og:title", content: "Corporate Travel | V-Smart Travel" },
      { property: "og:description", content: "Team retreats and group travel done beautifully." },
    ],
  }),
  component: CorporatePage,
});

const benefits = [
  { icon: Briefcase, title: "Special Corporate Discounts", text: "Negotiated group rates on hotels, flights and on-ground services." },
  { icon: BedDouble, title: "Group Hotel Booking", text: "Hotel blocks for 10 to 500 travelers — single point of contact." },
  { icon: Car, title: "Transportation Arranged", text: "Charter buses, tempo travellers and luxury SUV fleets." },
  { icon: Users, title: "Team Activities", text: "From beach Olympics to leopard safaris and chef-led dinners." },
  { icon: ClipboardList, title: "Customized Itineraries", text: "Tailored to your agenda — half work, half play, full memorable." },
  { icon: Sparkles, title: "End-to-End Coordination", text: "RSVPs, badges, gifting, photography — every detail handled." },
];

function CorporatePage() {
  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-xs uppercase tracking-[0.3em] text-sunset font-semibold">Corporate Travel</p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl max-w-3xl">Retreats your team will remember for years.</h1>
        <p className="mt-4 text-muted-foreground max-w-2xl">From 10-person leadership offsites to 500-person annual retreats — we plan, you arrive.</p>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <div key={b.title} className="rounded-3xl border border-border bg-card p-7 hover-lift">
              <div className="h-12 w-12 grid place-items-center rounded-2xl bg-gradient-ocean text-white">
                <b.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl">{b.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{b.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 grid lg:grid-cols-[1fr,1.4fr] gap-10 items-start">
          <div className="rounded-3xl bg-gradient-ocean text-white p-8 sm:p-12">
            <h2 className="font-display text-3xl sm:text-4xl">Request a corporate quote</h2>
            <p className="mt-3 text-white/80">Share a few details and our corporate desk will revert with a tailored proposal.</p>
          </div>
          <div className="rounded-3xl border border-border bg-card p-8 shadow-deep">
            <h3 className="font-display text-2xl mb-6">Send us an enquiry</h3>
            <EnquiryForm />
          </div>
        </div>
      </div>
    </div>
  );
}
