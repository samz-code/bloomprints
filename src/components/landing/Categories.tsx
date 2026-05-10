import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/data/products";

export function Categories() {
  const cats = CATEGORIES.slice(0, 18);
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div className="max-w-xl">
            <span className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">Shop by category</span>
            <h2 className="text-3xl lg:text-5xl font-bold mt-3 text-balance leading-[1.05]">
              Premium printing for every brand
            </h2>
            <p className="text-muted-foreground mt-3">
              From a single business card to a full fleet wrap — production-grade print, designed and delivered.
            </p>
          </div>
          <Link to="/products" className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline">
            View all products <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 lg:gap-8">
          {cats.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
            >
              <Link
                to="/products"
                search={{ q: c.id }}
                className="group flex flex-col items-center text-center gap-3"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-full border border-border bg-card shadow-soft group-hover:shadow-elegant transition-smooth ring-0 group-hover:ring-4 group-hover:ring-accent/20">
                  <img
                    src={c.image}
                    alt={c.label}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-smooth duration-700"
                  />
                </div>
                <h3 className="font-semibold text-sm leading-tight text-foreground group-hover:text-accent transition-smooth line-clamp-2">
                  {c.label}
                </h3>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}