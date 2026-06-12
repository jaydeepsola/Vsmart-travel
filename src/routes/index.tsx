import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Award, HeartHandshake, MapPinned, ShieldCheck, Sparkles, Clock3, Quote, ArrowRight, Briefcase } from "lucide-react";
import { HeroSlider } from "@/components/HeroSlider";
import { DestinationCard } from "@/components/DestinationCard";
import { IndiaMap } from "@/components/IndiaMap";
import { EnquiryForm } from "@/components/EnquiryForm";
import { useDestinations } from "@/lib/packages-db";

import goaHero from "@/assets/hero-goa.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "V-Smart Travel — Curated Luxury Travel Packages Across India" },
      { name: "description", content: "Premium travel packages to Goa, Manali, Udaipur, Jaisalmer, Jawai and more. Customized itineraries, luxury stays, instant WhatsApp inquiries." },
      { property: "og:title", content: "V-Smart Travel — Curated Luxury Travel Packages Across India" },
      { property: "og:description", content: "Premium curated travel experiences across India by V-Smart Travel." },
    ],
    links: [
      { rel: "preload", as: "image", href: goaHero, fetchpriority: "high" },
    ],
  }),
  component: Home,
});

const features = [
  { icon: Award, title: "Best Price Guarantee", text: "Transparent pricing on every package — no hidden costs, ever." },
  { icon: Sparkles, title: "Customized Packages", text: "Crafted around your dates, budget, pace and travel style." },
  { icon: ShieldCheck, title: "Trusted Travel Experts", text: "1,500+ happy travelers, 95% repeat & referral rate." },
  { icon: MapPinned, title: "Luxury Destinations", text: "Handpicked boutique stays and signature experiences." },
  { icon: Clock3, title: "24/7 On-Trip Support", text: "Real humans on WhatsApp, anytime, anywhere on your journey." },
  { icon: HeartHandshake, title: "Memories, Guaranteed", text: "From honeymoons to corporate retreats — every detail matters." },
];

const testimonials = [
  { name: "Priya & Rahul", trip: "Goa honeymoon", text: "Our Goa trip was perfectly organized — the beachfront villa was a dream and the sunset cruise unforgettable." },
  { name: "Anand M.", trip: "Manali family vacation", text: "Best experience for our Manali vacation. Snow activities, hot meals, smooth transfers — flawless." },
  { name: "Kavita S.", trip: "Udaipur weekend", text: "Excellent hotels and smooth booking. They thought of things we hadn't — even the camera angle for our anniversary photos." },
  { name: "Mehta Group", trip: "Corporate retreat to Jawai", text: "20 people, zero complaints. Jawai safaris were spectacular and the tented camp blew our team away." },
];

const blogs = [
  { title: "Best Time to Visit Goa", excerpt: "When the sunsets are softest, the beaches calmest and the seafood freshest.", read: "5 min read" },
  { title: "Top Places in Udaipur", excerpt: "Beyond the City Palace — secret rooftops, hidden havelis and golden-hour lakes.", read: "7 min read" },
  { title: "Manali Travel Guide", excerpt: "Solang, Rohtang, old town cafés — your complete Himalayan playbook.", read: "8 min read" },
  { title: "Best Hill Stations in India", excerpt: "From Shimla to Saputara — where to escape the heat without the crowds.", read: "6 min read" },
];

function Home() {
  const { data: destinations = [] } = useDestinations();
  return (
    <div>
      <HeroSlider />

      {/* Marquee strip */}
      <div className="border-y border-border bg-gradient-ocean text-white overflow-hidden">
        <div className="flex whitespace-nowrap animate-[marquee_40s_linear_infinite] py-4">
          {[...destinations, ...destinations].map((d, i) => (
            <span key={`${d.slug}-${i}`} className="mx-8 font-display text-xl tracking-wide">
              <em className="text-sunset-soft not-italic">✦</em> {d.name}
            </span>
          ))}
        </div>
      </div>

      {/* Destinations */}
      <section id="packages" className="mx-auto max-w-7xl px-6 py-24">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.3em] text-sunset font-semibold">Signature Destinations</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Handcrafted journeys across India</h2>
          <p className="mt-4 text-muted-foreground max-w-xl">
            Fifteen iconic destinations, each one curated with luxury stays, smooth transfers and the kind of moments you'll talk about for years.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d, i) => (
            <DestinationCard key={d.slug} d={d} index={i} />
          ))}
        </div>
      </section>

      {/* Interactive India map */}
      <section className="bg-muted/40 py-24 border-y border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-sunset font-semibold">Pick on the Map</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Where would you like to go?</h2>
            <p className="mt-4 text-muted-foreground">Tap any glowing pin to preview the package, route and best time to visit.</p>
          </div>
          <IndiaMap />
        </div>
      </section>

      {/* Why choose us */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-3xl mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-sunset font-semibold">Why Travel With Us</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">The V-Smart Travel promise</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="group rounded-3xl border border-border bg-card p-7 hover-lift"
            >
              <div className="h-12 w-12 grid place-items-center rounded-2xl bg-gradient-sunset text-white shadow-glow">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Corporate CTA strip */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-ocean text-white p-10 md:p-14 shadow-deep">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sunset/40 blur-3xl" />
          <div className="relative grid gap-6 md:grid-cols-[1.5fr,1fr] items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-sunset-soft">Corporate Travel</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl">Team outings & retreats, done beautifully.</h2>
              <p className="mt-3 text-white/80 max-w-xl">Group hotel blocks, charter transport, curated team activities and a single point-of-contact. From 10 to 500 people.</p>
            </div>
            <div className="flex md:justify-end">
              <Link to="/corporate" className="inline-flex items-center gap-2 rounded-full bg-white text-foreground px-6 py-3 font-semibold hover:bg-sunset hover:text-white transition-colors">
                <Briefcase className="h-4 w-4" /> Explore Corporate Travel
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-3xl mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-sunset font-semibold">Loved by Travelers</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Stories from our guests</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="rounded-3xl border border-border bg-card p-8 hover-lift"
            >
              <Quote className="h-8 w-8 text-sunset" />
              <blockquote className="mt-4 font-display text-xl leading-snug">"{t.text}"</blockquote>
              <figcaption className="mt-5 text-sm text-muted-foreground">
                <strong className="text-foreground">{t.name}</strong> · {t.trip}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-muted/40 py-24 border-y border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-sunset font-semibold">Postcards</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">From our travelers' lenses</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {destinations.slice(0, 8).map((d, i) => (
              <motion.div
                key={d.slug}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: (i % 4) * 0.05 }}
                className={`relative overflow-hidden rounded-2xl group ${i % 5 === 0 ? "row-span-2 aspect-[3/4]" : "aspect-square"}`}
              >
                <img src={d.image} alt={d.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep/80 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
                <span className="absolute bottom-3 left-3 text-white font-display text-lg">{d.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.3em] text-sunset font-semibold">Travel Stories</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Inspiration for your next trip</h2>
          </div>
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-sunset transition-colors">
            Read all stories <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {blogs.map((b, i) => (
            <motion.article
              key={b.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="group rounded-3xl border border-border bg-card p-6 hover-lift"
            >
              <p className="text-xs text-muted-foreground">{b.read}</p>
              <h3 className="mt-2 font-display text-xl group-hover:text-sunset transition-colors">{b.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{b.excerpt}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">Read more <ArrowRight className="h-4 w-4" /></span>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquire" className="relative py-24">
        <div className="absolute inset-0 bg-gradient-ocean" />
        <div className="relative mx-auto max-w-6xl px-6 grid gap-12 lg:grid-cols-[1fr,1.4fr] items-start">
          <div className="text-white">
            <p className="text-xs uppercase tracking-[0.3em] text-sunset-soft font-semibold">Start Planning</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Tell us where you dream of going.</h2>
            <p className="mt-4 text-white/80">Send your enquiry and our travel expert will get back within a few hours — your details go straight to our WhatsApp.</p>
          </div>
          <div className="rounded-3xl glass-light p-8 shadow-deep">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
