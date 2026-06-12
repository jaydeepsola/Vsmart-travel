import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Instagram, Facebook, MessageCircle } from "lucide-react";
import { EMAIL, FACEBOOK, INSTAGRAM, PHONE_DISPLAY, ADDRESS, MAP_LINK, MAP_EMBED_QUERY, waLink } from "@/lib/destinations";
import { EnquiryForm } from "@/components/EnquiryForm";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact V-Smart Travel — Plan Your Next Journey" },
      { name: "description", content: "Get in touch with V-Smart Travel for custom travel packages — phone, WhatsApp, email, Instagram. Our travel experts respond within hours." },
      { property: "og:title", content: "Contact | V-Smart Travel" },
      { property: "og:description", content: "Reach our travel experts via WhatsApp, phone or email." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const phoneHref = `tel:+916352297612`;
  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-xs uppercase tracking-[0.3em] text-sunset font-semibold">Get in Touch</p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl">Let's plan something unforgettable.</h1>
        <p className="mt-4 text-muted-foreground max-w-2xl">Reach out any way you like — our travel experts typically respond within a few hours.</p>

        <div className="mt-14 grid lg:grid-cols-[1fr,1.4fr] gap-10 items-start">
          <div className="grid gap-4">
            <a href={phoneHref} className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 hover-lift">
              <span className="h-11 w-11 grid place-items-center rounded-xl bg-gradient-sunset text-white"><Phone className="h-5 w-5" /></span>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Call us</p>
                <p className="font-display text-lg">{PHONE_DISPLAY}</p>
              </div>
            </a>
            <a href={waLink()} target="_blank" rel="noreferrer" className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 hover-lift">
              <span className="h-11 w-11 grid place-items-center rounded-xl text-white" style={{ background: "var(--whatsapp)" }}><MessageCircle className="h-5 w-5" /></span>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">WhatsApp</p>
                <p className="font-display text-lg">Chat instantly</p>
              </div>
            </a>
            <a href={`mailto:${EMAIL}`} className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 hover-lift">
              <span className="h-11 w-11 grid place-items-center rounded-xl bg-gradient-ocean text-white"><Mail className="h-5 w-5" /></span>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Email</p>
                <p className="font-display text-lg break-all">{EMAIL}</p>
              </div>
            </a>
            <a href={MAP_LINK} target="_blank" rel="noreferrer" className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 hover-lift">
              <span className="h-11 w-11 grid place-items-center rounded-xl bg-foreground text-background"><MapPin className="h-5 w-5" /></span>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Office</p>
                <p className="font-display text-lg leading-snug">{ADDRESS}</p>
              </div>
            </a>
            <div className="flex gap-3 pt-2">
              <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="h-11 w-11 grid place-items-center rounded-full bg-card border border-border hover:bg-sunset hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href={FACEBOOK} target="_blank" rel="noreferrer" className="h-11 w-11 grid place-items-center rounded-full bg-card border border-border hover:bg-sunset hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-8 shadow-deep">
            <h2 className="font-display text-2xl mb-6">Send us an enquiry</h2>
            <EnquiryForm />
          </div>
        </div>

        <div className="mt-14 rounded-3xl overflow-hidden border border-border shadow-deep">
          <iframe
            title="V-Smart Travel office location"
            src={`https://www.google.com/maps?q=${encodeURIComponent(MAP_EMBED_QUERY)}&output=embed`}
            className="w-full h-[400px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
