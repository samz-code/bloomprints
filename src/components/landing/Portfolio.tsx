import { motion } from "framer-motion";
import vehicle from "@/assets/slide-vehicle.jpg";
import backdrop from "@/assets/slide-backdrop.jpg";
import branding from "@/assets/slide-branding.jpg";
import rollup from "@/assets/slide-rollup.jpg";
import merch from "@/assets/slide-merch.jpg";

const ITEMS = [
  { img: vehicle, label: "Fleet Wrap — Logistics Co.", span: "row-span-2" },
  { img: branding, label: "Startup Identity Kit", span: "" },
  { img: backdrop, label: "Conference Backdrop", span: "" },
  { img: rollup, label: "Retail Roll-up Set", span: "" },
  { img: merch, label: "Corporate Merchandise", span: "row-span-2" },
];

export function Portfolio() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/40">
      <div className="container mx-auto px-6">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-accent font-semibold">Our work</span>
            <h2 className="text-3xl lg:text-4xl font-bold mt-2 text-balance">A look at recent projects</h2>
          </div>
          <a href="#" className="text-sm font-semibold text-accent hover:underline">View full portfolio →</a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[220px] gap-4 lg:gap-5">
          {ITEMS.map((it, i) => (
            <motion.a
              key={i}
              href="#"
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className={`group relative overflow-hidden rounded-2xl shadow-soft hover:shadow-elegant transition-smooth ${it.span}`}
            >
              <img src={it.img} alt={it.label} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-smooth duration-700" />
              <div className="absolute inset-0 bg-primary/70" />
              <div className="absolute bottom-4 left-4 right-4 text-primary-foreground">
                <div className="text-xs uppercase tracking-wider opacity-80">Case study</div>
                <div className="font-bold text-base mt-0.5">{it.label}</div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}