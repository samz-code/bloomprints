import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, ArrowRight, Sparkles, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { TopBar } from "@/components/landing/TopBar";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { CATEGORIES, PRODUCTS } from "@/data/products";

// Update this number (international format, no +) to your business WhatsApp.
const WHATSAPP_NUMBER = "254727492545";
const waOrderUrl = (productName: string, price: number) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi PrintShopKE, I'd like to order: ${productName} (from KES ${price.toLocaleString()}). Please share details.`
  )}`;

const productsSearchSchema = z.object({
  q: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/products")({
  validateSearch: zodValidator(productsSearchSchema),
  component: ProductsPage,
  head: () => ({
    meta: [
      { title: "Shop Products — PrintShopKE Print & Branding" },
      { name: "description", content: "Browse premium printing products: business cards, banners, vehicle wraps, branded notebooks, apparel, signage, packaging and promotional items." },
    ],
  }),
});

function ProductsPage() {
  const { q: urlQ } = Route.useSearch();
  const [activeCat, setActiveCat] = useState<string>(CATEGORIES[0].id);
  const [query, setQuery] = useState(urlQ ?? "");

  useEffect(() => {
    setQuery(urlQ ?? "");
  }, [urlQ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesCat = q ? true : p.category === activeCat;
      const matchesQuery = q
        ? p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          CATEGORIES.find((c) => c.id === p.category)?.label.toLowerCase().includes(q)
        : true;
      return matchesCat && matchesQuery;
    });
  }, [activeCat, query]);

  const activeCategory = CATEGORIES.find((c) => c.id === activeCat)!;
  const ActiveIcon = activeCategory.icon;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Navbar />
      <main>
        {/* Page hero */}
        <section className="relative overflow-hidden border-b border-border bg-secondary">
          <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none" />
          <div className="container mx-auto px-6 py-12 lg:py-16 relative">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-accent font-semibold bg-accent/10 px-3 py-1 rounded-full">
                  <Sparkles className="h-3 w-3" /> PrintShopKE Catalogue
                </span>
                <h1 className="text-4xl lg:text-5xl font-bold mt-4 text-balance max-w-2xl">
                  Shop premium printing &amp; branding
                </h1>
                <p className="text-muted-foreground mt-3 max-w-xl">
                  Pick a category on the left or search the entire catalogue. Same-day delivery in Nairobi, country-wide in 48 hours.
                </p>
              </div>
              <div className="relative w-full lg:w-[420px]">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search products, e.g. business cards…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-12 pr-4 h-14 rounded-full bg-card border-border shadow-elegant focus-visible:ring-accent text-base"
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-6 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8 lg:gap-12">
            {/* Left: Categories */}
            <aside className="lg:sticky lg:top-24 self-start">
              <div className="bg-card border border-border rounded-3xl shadow-soft p-3">
                <h2 className="text-xs uppercase tracking-wider text-muted-foreground font-bold px-3 pt-2 pb-3 flex items-center justify-between">
                  <span>Categories</span>
                  <span className="text-[10px] text-muted-foreground/70 normal-case font-semibold">{CATEGORIES.length} total</span>
                </h2>
                <div className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible">
                  {CATEGORIES.map((c) => {
                    const Icon = c.icon;
                    const active = activeCat === c.id && !query;
                    const count = PRODUCTS.filter((p) => p.category === c.id).length;
                    return (
                      <button
                        key={c.id}
                        onClick={() => { setActiveCat(c.id); setQuery(""); }}
                        className={`group relative flex items-center gap-3 rounded-2xl px-3 py-3 text-left transition-smooth shrink-0 lg:w-full ${
                          active ? "bg-foreground text-background shadow-elegant" : "hover:bg-secondary"
                        }`}
                      >
                        <span className={`h-10 w-10 grid place-items-center rounded-full shrink-0 ${active ? "bg-accent text-accent-foreground" : "bg-secondary text-accent"}`}>
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="hidden lg:flex flex-col flex-1 min-w-0">
                          <span className="text-sm font-bold leading-tight truncate">{c.label}</span>
                          <span className={`text-[11px] mt-0.5 truncate ${active ? "text-background/70" : "text-muted-foreground"}`}>
                            {count} products
                          </span>
                        </span>
                        <span className="lg:hidden text-sm font-semibold whitespace-nowrap">{c.label}</span>
                        <ChevronRight className={`hidden lg:block h-4 w-4 transition-smooth ${active ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0 group-hover:opacity-60 group-hover:translate-x-0"}`} />
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="hidden lg:block mt-5 p-5 rounded-3xl bg-primary text-primary-foreground shadow-elegant">
                <p className="text-xs uppercase tracking-wider opacity-80 font-bold">Need something custom?</p>
                <p className="font-bold mt-1.5 leading-snug">Talk to a print specialist — free quote in under 2 hours.</p>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi PrintShopKE, I'd like a quote.")}`}
                  target="_blank" rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 w-full h-9 rounded-full bg-accent hover:bg-accent/90 text-accent-foreground text-sm font-semibold"
                >
                  Request a quote <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </aside>

            {/* Right: content */}
            <section className="min-w-0">
              {!query && (
                <motion.div
                  key={activeCategory.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="relative overflow-hidden rounded-3xl p-7 lg:p-10 mb-8 shadow-elegant text-primary-foreground bg-primary"
                >
                  <div className="absolute right-8 top-6 h-24 w-24 rounded-full bg-accent grid place-items-center">
                    <ActiveIcon className="h-12 w-12 text-white" />
                  </div>
                  <span className="text-xs uppercase tracking-wider opacity-80 font-bold">Now browsing</span>
                  <h2 className="text-3xl lg:text-4xl font-bold mt-2">{activeCategory.label}</h2>
                  <p className="opacity-90 mt-2 max-w-lg">{activeCategory.tagline}</p>
                  <div className="flex items-center gap-3 mt-5 text-sm">
                    <span className="bg-accent rounded-full px-3 py-1 font-semibold">
                      {filtered.length} products
                    </span>
                    <span className="bg-white/15 rounded-full px-3 py-1 font-semibold">
                      Free design support
                    </span>
                  </div>
                </motion.div>
              )}

              {query && (
                <div className="mb-6 flex items-end justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">Results for "{query}"</h2>
                    <p className="text-sm text-muted-foreground mt-1">{filtered.length} matching product{filtered.length === 1 ? "" : "s"}</p>
                  </div>
                </div>
              )}

              <AnimatePresence mode="popLayout">
                {filtered.length === 0 ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="bg-card border border-border rounded-3xl p-12 text-center shadow-soft"
                  >
                    <p className="font-semibold text-lg">No products match your search.</p>
                    <p className="text-sm text-muted-foreground mt-1">Try a different keyword or pick a category from the left.</p>
                  </motion.div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
                    {filtered.map((p, i) => {
                      const cat = CATEGORIES.find((c) => c.id === p.category)!;
                      const img = p.image ?? cat.image;
                      return (
                        <motion.article
                          key={p.id}
                          layout
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ delay: Math.min(i * 0.03, 0.3), duration: 0.35 }}
                          whileHover={{ y: -6 }}
                          className="group relative bg-card rounded-3xl border border-border shadow-soft hover:shadow-elegant transition-smooth overflow-hidden flex flex-col"
                        >
                          {/* Visual */}
                          <div className="relative h-48 overflow-hidden bg-secondary">
                            <img
                              src={img}
                              alt={p.name}
                              loading="lazy"
                              className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-smooth"
                            />
                            <span className="absolute top-3 left-3 bg-background/95 backdrop-blur-sm border border-border rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                              {cat.label}
                            </span>
                          </div>
                          {/* Body */}
                          <div className="p-5 flex flex-col flex-1">
                            <h3 className="font-bold text-base leading-tight">{p.name}</h3>
                            <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2">{p.description}</p>
                            <div className="mt-4 flex items-end justify-between">
                              <div>
                                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">From</p>
                                <p className="text-lg font-bold text-foreground leading-none mt-0.5">
                                  KES {p.priceFrom.toLocaleString()}
                                </p>
                              </div>
                              <a
                                href={waOrderUrl(p.name, p.priceFrom)}
                                target="_blank" rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 text-sm font-semibold transition-smooth"
                              >
                                <ShoppingBag className="h-4 w-4" /> Order
                              </a>
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}
                  </div>
                )}
              </AnimatePresence>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}