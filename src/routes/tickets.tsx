import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plane, Train, Bus, Send, ArrowLeftRight } from "lucide-react";
import { waLink, EMAIL } from "@/lib/destinations";

export const Route = createFileRoute("/tickets")({
  head: () => ({
    meta: [
      { title: "Book Train, Bus & Flight Tickets — V-Smart Travel" },
      { name: "description", content: "Send a quick enquiry to book flight, train or bus tickets across India. Best fares, instant WhatsApp support by V-Smart Travel." },
      { property: "og:title", content: "Book Train, Bus & Flight Tickets — V-Smart Travel" },
      { property: "og:description", content: "Flight, train & bus ticket booking enquiries on WhatsApp." },
    ],
  }),
  component: TicketsPage,
});

type Mode = "flight" | "train" | "bus";
type Trip = "oneway" | "round";

const modes: { id: Mode; label: string; icon: typeof Plane }[] = [
  { id: "flight", label: "Flight", icon: Plane },
  { id: "train", label: "Train", icon: Train },
  { id: "bus", label: "Bus", icon: Bus },
];

function TicketsPage() {
  const [mode, setMode] = useState<Mode>("flight");
  const [trip, setTrip] = useState<Trip>("oneway");
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const lines = [
      `*New ${mode.toUpperCase()} Ticket Enquiry — V-Smart Travel*`,
      `Mode: ${mode}`,
      `Trip: ${trip === "round" ? "Round Trip" : "One Way"}`,
      `From: ${fd.get("from")}`,
      `To: ${fd.get("to")}`,
      `Departure Date: ${fd.get("departDate")}`,
    ];
    if (trip === "round") lines.push(`Return Date: ${fd.get("returnDate")}`);
    lines.push(
      `Adults: ${fd.get("adults")}`,
      `Children: ${fd.get("children") || 0}`,
      `Infants: ${fd.get("infants") || 0}`,
      `Class/Preference: ${fd.get("travelClass")}`,
      `Name: ${fd.get("name")}`,
      `Phone: ${fd.get("phone")}`,
      `Email: ${fd.get("email")}`,
      `Notes: ${fd.get("notes") || "-"}`,
    );
    const msg = lines.join("\n");
    window.open(waLink(msg), "_blank");
    const subject = `New ${mode} Ticket Enquiry — ${fd.get("from")} to ${fd.get("to")}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
    setSent(true);
    e.currentTarget.reset();
  }

  const field = "w-full rounded-xl border border-input bg-card px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sunset transition text-foreground";
  const classOptions: Record<Mode, string[]> = {
    flight: ["Economy", "Premium Economy", "Business", "First"],
    train: ["Sleeper", "3A", "2A", "1A", "Chair Car", "Executive"],
    bus: ["Seater", "Sleeper", "AC Seater", "AC Sleeper", "Volvo"],
  };

  return (
    <div className="pt-28 pb-20">
      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-ocean" />
        <div className="relative mx-auto max-w-7xl px-6 py-14 text-white">
          <p className="text-xs uppercase tracking-[0.3em] text-sunset-soft font-semibold">Ticket Booking</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">Flight, Train & Bus Tickets</h1>
          <p className="mt-3 max-w-2xl text-white/80">
            Tell us your route and dates — our team will hunt the best fares and confirm directly on WhatsApp.
          </p>
        </div>
      </section>

      {/* Landscape booking form */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 mt-8">
        <div className="rounded-3xl bg-card border border-border shadow-deep p-5 sm:p-8">
          {/* Mode tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex flex-wrap gap-2">
              {modes.map((m) => {
                const active = mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                      active
                        ? "bg-gradient-sunset text-white shadow-glow"
                        : "bg-muted text-foreground hover:bg-muted/70"
                    }`}
                  >
                    <m.icon className="h-4 w-4" /> {m.label}
                  </button>
                );
              })}
            </div>
            <div className="sm:ml-auto inline-flex self-start sm:self-auto rounded-full bg-muted p-1 text-xs font-semibold">
              {(["oneway", "round"] as Trip[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTrip(t)}
                  className={`px-4 py-2 rounded-full transition ${trip === t ? "bg-card text-foreground shadow" : "text-muted-foreground"}`}
                >
                  {t === "oneway" ? "One Way" : "Round Trip"}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={onSubmit} className="mt-6 grid gap-4">
            {/* Row 1: route + dates — landscape */}
            <div className="grid gap-4 lg:grid-cols-12">
              <label className="lg:col-span-3 flex flex-col gap-1 text-xs font-medium text-muted-foreground">
                From
                <input required name="from" placeholder={mode === "flight" ? "DEL — Delhi" : "Ahmedabad"} className={field} />
              </label>
              <div className="hidden lg:flex items-end justify-center lg:col-span-1">
                <span className="mb-2 h-9 w-9 rounded-full bg-muted grid place-items-center text-sunset">
                  <ArrowLeftRight className="h-4 w-4" />
                </span>
              </div>
              <label className="lg:col-span-3 flex flex-col gap-1 text-xs font-medium text-muted-foreground">
                To
                <input required name="to" placeholder={mode === "flight" ? "BOM — Mumbai" : "Mumbai"} className={field} />
              </label>
              <label className="lg:col-span-2 flex flex-col gap-1 text-xs font-medium text-muted-foreground">
                Departure
                <input required name="departDate" type="date" className={field} />
              </label>
              <label className={`lg:col-span-3 flex flex-col gap-1 text-xs font-medium text-muted-foreground ${trip === "round" ? "" : "opacity-50"}`}>
                Return
                <input
                  name="returnDate"
                  type="date"
                  disabled={trip === "oneway"}
                  required={trip === "round"}
                  className={field}
                />
              </label>
            </div>

            {/* Row 2: pax + class */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
              <label className="lg:col-span-2 flex flex-col gap-1 text-xs font-medium text-muted-foreground">
                Adults (12+)
                <input required name="adults" type="number" min={1} defaultValue={1} className={field} />
              </label>
              <label className="lg:col-span-2 flex flex-col gap-1 text-xs font-medium text-muted-foreground">
                Children (2-11)
                <input name="children" type="number" min={0} defaultValue={0} className={field} />
              </label>
              <label className="lg:col-span-2 flex flex-col gap-1 text-xs font-medium text-muted-foreground">
                Infants (&lt;2)
                <input name="infants" type="number" min={0} defaultValue={0} className={field} />
              </label>
              <label className="lg:col-span-3 flex flex-col gap-1 text-xs font-medium text-muted-foreground">
                Class / Preference
                <select name="travelClass" className={field} defaultValue={classOptions[mode][0]}>
                  {classOptions[mode].map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </label>
              <label className="lg:col-span-3 flex flex-col gap-1 text-xs font-medium text-muted-foreground">
                Phone
                <input required name="phone" type="tel" placeholder="+91…" className={field} />
              </label>
            </div>

            {/* Row 3: contact */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
              <label className="lg:col-span-4 flex flex-col gap-1 text-xs font-medium text-muted-foreground">
                Full Name
                <input required name="name" className={field} />
              </label>
              <label className="lg:col-span-4 flex flex-col gap-1 text-xs font-medium text-muted-foreground">
                Email
                <input required name="email" type="email" className={field} />
              </label>
              <label className="lg:col-span-4 flex flex-col gap-1 text-xs font-medium text-muted-foreground">
                Notes (optional)
                <input name="notes" placeholder="Seat preference, meal, flexible dates…" className={field} />
              </label>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-sunset px-7 py-3 text-sm font-semibold text-white shadow-glow hover:scale-[1.02] transition-transform"
              >
                <Send className="h-4 w-4" /> Send Enquiry via WhatsApp
              </button>
              {sent && <p className="text-sm text-primary">Thanks! Our team will reach out shortly.</p>}
              <p className="text-xs text-muted-foreground sm:ml-auto">
                We reply within minutes during working hours.
              </p>
            </div>
          </form>
        </div>

        {/* Trust strip */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { icon: Plane, t: "Domestic & International Flights", d: "All major airlines, best fares." },
            { icon: Train, t: "IRCTC & Tatkal Assistance", d: "Sleeper to 1A, confirmed berths." },
            { icon: Bus, t: "AC / Sleeper / Volvo Buses", d: "Inter-state routes across India." },
          ].map((f) => (
            <div key={f.t} className="rounded-2xl border border-border bg-card p-5 hover-lift">
              <div className="h-10 w-10 grid place-items-center rounded-xl bg-gradient-sunset text-white">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-3 font-display text-lg">{f.t}</h3>
              <p className="text-sm text-muted-foreground">{f.d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
