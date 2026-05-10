import { Star } from "lucide-react";
import { motion } from "framer-motion";

const REVIEWS = [
  { name: "Amina K.", role: "Founder, Saffron Catering", text: "Brandloom delivered our full startup branding kit in 5 days. The vehicle wrap turns heads everywhere we go." },
  { name: "James O.", role: "Marketing Lead, Fintrek", text: "Backdrop banners and roll-ups arrived on time for our launch. Quality blew our previous vendor out of the water." },
  { name: "Lydia M.", role: "Ops Manager, Pulse Logistics", text: "We branded an 8-vehicle fleet with zero downtime. Production team is professional and detail-obsessed." },
];

export function Testimonials() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-6">
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-wider text-accent font-semibold">Loved by 1,200+ brands</span>
          <h2 className="text-3xl lg:text-4xl font-bold mt-2 text-balance">Trusted by ambitious teams</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {REVIEWS.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-3xl p-7 shadow-soft hover:shadow-elegant transition-smooth"
            >
              <div className="flex gap-0.5 text-accent mb-4">
                {[...Array(5)].map((_, j) => <Star key={j} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="text-base text-foreground/90 leading-relaxed">"{r.text}"</p>
              <div className="mt-6 pt-5 border-t border-border">
                <div className="font-bold text-sm">{r.name}</div>
                <div className="text-xs text-muted-foreground">{r.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}