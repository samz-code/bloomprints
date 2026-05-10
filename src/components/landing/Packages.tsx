import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const PACKAGES = [
  {
    name: "Startup",
    price: "24,900",
    description: "Everything a new business needs to launch.",
    features: ["Logo design (3 concepts)", "100 business cards", "Letterhead & envelope", "Email signature", "1 roll-up banner"],
  },
  {
    name: "SME",
    price: "59,000",
    description: "Scale your brand with full identity assets.",
    features: ["Full brand identity kit", "500 business cards", "Branded stationery set", "10 t-shirts + 5 mugs", "2 roll-up banners", "Vehicle decal set"],
    featured: true,
  },
  {
    name: "Corporate",
    price: "120,000",
    description: "Comprehensive branding for established teams.",
    features: ["Brand guidelines book", "1,000 business cards", "Full signage set", "50 branded apparel items", "Office stationery", "1 fleet vehicle wrap"],
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Tailored programs for large organizations.",
    features: ["Dedicated account manager", "Multi-location rollout", "Fleet branding (5+ vehicles)", "Event branding suite", "Quarterly print plan", "Priority production"],
  },
];

export function Packages() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/40">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <span className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">Branding packages</span>
            <h2 className="text-3xl lg:text-5xl font-bold mt-3 text-balance leading-[1.05]">
              One bundle. Everything your brand needs.
            </h2>
            <p className="text-muted-foreground mt-3">
              Transparent pricing on the print assets businesses actually order — designed, produced and delivered as a single project.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            All packages include free brand consultation
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 rounded-3xl overflow-hidden border border-border bg-card shadow-elegant">
          {PACKAGES.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className={`relative flex flex-col p-8 border-border ${
                i < PACKAGES.length - 1 ? "lg:border-r" : ""
              } ${i < 2 ? "border-b md:border-b lg:border-b-0" : ""} ${
                p.featured ? "bg-foreground text-background" : "bg-card"
              }`}
            >
              {p.featured && (
                <span className="absolute top-5 right-5 bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                  Popular
                </span>
              )}
              <div>
                <h3 className="font-bold text-sm uppercase tracking-wider">
                  {p.name}
                </h3>
                <p className={`text-sm mt-2 leading-relaxed ${p.featured ? "text-background/70" : "text-muted-foreground"}`}>
                  {p.description}
                </p>
              </div>

              <div className="mt-8 flex items-baseline gap-1.5">
                {p.price !== "Custom" && (
                  <span className={`text-sm font-medium ${p.featured ? "text-background/60" : "text-muted-foreground"}`}>KSh</span>
                )}
                <span className="text-4xl font-bold tracking-tight">{p.price}</span>
                {p.price !== "Custom" && (
                  <span className={`text-xs ml-1 ${p.featured ? "text-background/60" : "text-muted-foreground"}`}>one-off</span>
                )}
              </div>

              <ul className="mt-6 space-y-2.5 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className={`h-4 w-4 mt-0.5 shrink-0 ${p.featured ? "text-accent" : "text-accent"}`} />
                    <span className={p.featured ? "text-background/90" : "text-foreground/85"}>{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={p.featured ? "default" : "outline"}
                className={`w-full mt-8 rounded-full justify-between ${
                  p.featured
                    ? "bg-accent text-accent-foreground hover:bg-accent/90 border-0"
                    : "border-foreground/15 hover:bg-foreground hover:text-background hover:border-foreground"
                }`}
              >
                {p.price === "Custom" ? "Talk to sales" : "Get started"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}