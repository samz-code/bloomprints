import { Truck, Award, Palette, Layers, Eye, Target, Heart, Columns } from "lucide-react";

const PILLARS = [
  { icon: Award,   title: "Industry-Grade Quality",  desc: "Every job goes through a preflight check and colour proof before it touches paper. If it's not right, we reprint — no arguments." },
  { icon: Layers,  title: "We Stock Everything",     desc: "Art card, PVC, fabric, reflective vinyl, kraft paper — if you've seen it on a print, we probably have it on the shelf." },
  { icon: Palette, title: "Design Help Included",    desc: "Don't have a print-ready file? Our team will sort it. We'd rather spend 20 minutes fixing your artwork than deliver something you're unhappy with." },
  { icon: Truck,   title: "We Actually Deliver",     desc: "Nairobi same-day. Mombasa, Kisumu, Nakuru and everywhere else within 48 hours. We've delivered to all 47 counties and counting." },
];

const VMV = [
  {
    icon: Eye,
    label: "Vision",
    heading: "A print shop Kenyans actually trust",
    body: "Too many businesses have been burned by printers who overpromise and underdeliver. We want to be the shop people recommend without hesitation — because we've earned it, job by job.",
  },
  {
    icon: Target,
    label: "Mission",
    heading: "Make great printing accessible",
    body: "You shouldn't need a big agency budget to get beautiful print work. We built BloomPrints so that a small business owner in Eldoret gets the same quality as a Nairobi corporation.",
  },
  {
    icon: Heart,
    label: "Values",
    heading: "How we actually behave",
    body: "We tell you when something won't look good before we print it. We own our mistakes. We answer the phone. We don't disappear after payment. That's it — that's the whole list.",
  },
];

export function Welcome() {
  return (
    <section className="py-20 lg:py-28 bg-background border-t border-border">
      <div className="container mx-auto px-6 space-y-20">

        {/* About */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">About BloomPrints</span>
            <h2 className="text-3xl lg:text-5xl font-bold leading-[1.1] text-balance">
              We started because bad printing was everywhere.
            </h2>
            <p className="text-muted-foreground text-base lg:text-lg leading-relaxed">
              <strong className="text-foreground">BloomPrints</strong> was born out of frustration. Our founders had spent years watching Kenyan businesses settle for faded banners, smudged business cards and roll-ups that collapsed after one event. They knew better was possible — so they built it.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Today we serve startups, corporates, schools, NGOs and event planners from our Nairobi facility. Some clients order 50 business cards. Others run fleet rebranding jobs across 200 vehicles. We treat both with the same level of care.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We're not the cheapest option in Nairobi — and we're upfront about that. What we offer is print you won't have to redo in three months, a team that communicates clearly, and delivery that actually shows up when we say it will.
            </p>
          </div>

          {/* Pillars */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 gap-4">
            {PILLARS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-card border border-border rounded-2xl p-5 shadow-soft">
                <div className="h-10 w-10 rounded-xl bg-accent/10 grid place-items-center text-accent mb-3">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-sm uppercase tracking-wide">{title}</h3>
                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Vision / Mission / Values */}
        <div className="space-y-6">
          <span className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">Our Foundation</span>
          <div className="grid md:grid-cols-3 gap-6">
            {VMV.map(({ icon: Icon, label, heading, body }) => (
              <div key={label} className="bg-card border border-border rounded-2xl p-6 shadow-soft space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-accent/10 grid place-items-center text-accent shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-accent">{label}</span>
                </div>
                <h3 className="font-bold text-base leading-snug">{heading}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Brand Pillars */}
        <div className="space-y-6">
          <span className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">Our Pillars</span>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Award,   title: "Excellence",    desc: "We check every job before it leaves. Colour accuracy, trim lines, finish — all of it. Our QC team has rejected more prints than we'd like to admit." },
              { icon: Heart,   title: "Honesty",       desc: "If your file is too low-res to print well at the size you want, we'll tell you before we run it — not after you've collected and gone home." },
              { icon: Columns, title: "Consistency",   desc: "Your 500th business card should look identical to your first. We keep your colour profiles and print specs on file so repeat orders are always matched." },
              { icon: Truck,   title: "Reliability",   desc: "We've had clients call us in a panic at 8pm for a 7am event. We don't always say yes — but when we do, we show up." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-accent/5 border border-accent/20 rounded-2xl p-5 space-y-3">
                <div className="h-10 w-10 rounded-xl bg-accent/10 grid place-items-center text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-sm uppercase tracking-wide">{title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}