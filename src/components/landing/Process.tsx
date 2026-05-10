import { motion } from "framer-motion";
import { FileText, Upload, CheckCircle2, Printer, ShieldCheck, Truck } from "lucide-react";

const STEPS = [
  { icon: FileText, title: "Request Quote", desc: "Tell us what you need." },
  { icon: Upload, title: "Upload Artwork", desc: "Send files or use our designer." },
  { icon: CheckCircle2, title: "Approve Design", desc: "Review proof & sign off." },
  { icon: Printer, title: "Production", desc: "We print on premium media." },
  { icon: ShieldCheck, title: "Quality Check", desc: "Inspected before shipping." },
  { icon: Truck, title: "Delivery", desc: "Door-to-door countrywide." },
];

export function Process() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-6">
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-wider text-accent font-semibold">How it works</span>
          <h2 className="text-3xl lg:text-4xl font-bold mt-2 text-balance">From idea to delivery in 6 steps</h2>
        </div>
        <div className="relative">
          <div className="hidden lg:block absolute top-8 left-0 right-0 h-px bg-border" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 relative">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="text-center"
              >
                <div className="relative mx-auto h-16 w-16 rounded-2xl bg-card border border-border shadow-soft grid place-items-center">
                  <s.icon className="h-7 w-7 text-accent" />
                  <span className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-accent text-accent-foreground text-xs font-bold grid place-items-center">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-bold text-sm">{s.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}