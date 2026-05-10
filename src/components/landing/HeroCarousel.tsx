import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Truck, ShieldCheck, Clock } from "lucide-react";
import vehicle from "@/assets/slide-vehicle.jpg";
import backdrop from "@/assets/slide-backdrop.jpg";
import branding from "@/assets/slide-branding.jpg";
import rollup from "@/assets/slide-rollup.jpg";
import merch from "@/assets/slide-merch.jpg";

type Slide = {
  category: string;
  title: string;
  description: string;
  price: string;
  image: string;
};

const SLIDES: Slide[] = [
  { category: "Vehicle Branding", title: "Vehicle wraps that turn heads", description: "Full wraps, reflective graphics & fleet livery — installed by certified pros, built to last 5+ years.", price: "KSh 35,000", image: vehicle },
  { category: "Event Banners",    title: "Backdrops for unforgettable events", description: "Premium fabric backdrops, step-and-repeat media walls and event signage with HD print quality.", price: "KSh 8,500", image: backdrop },
  { category: "Brand Identity",   title: "Complete branding, one kit",         description: "Business cards, stationery, mugs, apparel & packaging — everything your brand needs in one cohesive package.", price: "KSh 24,900", image: branding },
  { category: "Roll-Up Banners",  title: "Portable banners, premium finish",   description: "Retractable HD-printed roll-ups with sturdy aluminium bases. Same-day production available in Nairobi.", price: "KSh 4,500", image: rollup },
  { category: "Promo Merchandise", title: "Branded merch your clients keep",   description: "T-shirts, caps, tote bags, bottles and corporate gifts printed and embroidered with your brand.", price: "KSh 650", image: merch },
];

export function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 30 }, [
    Autoplay({ delay: 5500, stopOnInteraction: false, stopOnMouseEnter: true }),
  ]);
  const [selected, setSelected] = useState(0);

  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);
  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi]);

  return (
    <section className="relative bg-secondary border-b border-border overflow-hidden">

      {/* Nav buttons — outside container so they sit at section edges, not inside padded content */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="hidden md:grid absolute left-4 top-1/2 -translate-y-1/2 z-10 h-11 w-11 place-items-center rounded-full bg-card border border-border hover:bg-accent hover:text-accent-foreground transition-smooth shadow-soft"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="hidden md:grid absolute right-4 top-1/2 -translate-y-1/2 z-10 h-11 w-11 place-items-center rounded-full bg-card border border-border hover:bg-accent hover:text-accent-foreground transition-smooth shadow-soft"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="container mx-auto px-16 relative">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {SLIDES.map((s, i) => (
              <div key={i} className="flex-[0_0_100%] min-w-0">
                  <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center min-h-140 py-12 lg:py-20">
                  <AnimatePresence mode="wait">
                    {selected === i && (
                      <motion.div
                        key={`text-${i}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="space-y-6"
                      >
                        <span className="inline-flex items-center text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                          {s.category}
                        </span>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] text-balance text-foreground">
                          {s.title}
                        </h1>
                        <p className="text-lg text-muted-foreground max-w-xl">{s.description}</p>
                        <div className="flex items-baseline gap-3">
                          <span className="text-sm uppercase tracking-wider text-muted-foreground">From</span>
                          <span className="text-3xl font-bold text-primary">{s.price}</span>
                        </div>
                        <div className="flex flex-wrap gap-3 pt-2">
                          <a
                            href={`https://wa.me/254727492545?text=${encodeURIComponent(`Hi PrintShopKE, I'd like to order: ${s.title} (from ${s.price}).`)}`}
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold transition-smooth"
                          >
                            Order on WhatsApp <ArrowRight className="h-4 w-4" />
                          </a>
                          <a
                            href="/products"
                            className="inline-flex items-center gap-2 h-12 px-7 rounded-full border border-foreground/15 hover:bg-foreground hover:text-background font-semibold transition-smooth"
                          >
                            Browse Catalogue
                          </a>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 text-xs text-muted-foreground">
                          <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-accent" /> 24–48hr turnaround</span>
                          <span className="inline-flex items-center gap-1.5"><Truck className="h-3.5 w-3.5 text-accent" /> Nationwide delivery</span>
                          <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-accent" /> 4.9/5 from 1,200+ brands</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <AnimatePresence mode="wait">
                    {selected === i && (
                      <motion.div
                        key={`img-${i}`}
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="relative"
                      >
                        <div className="relative rounded-2xl overflow-hidden shadow-elegant bg-card aspect-5/4">
                          <img
                            src={s.image}
                            alt={s.title}
                            className="absolute inset-0 h-full w-full object-cover"
                            loading={i === 0 ? "eager" : "lazy"}
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-2 pb-8">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-smooth ${
                selected === i ? "w-10 bg-accent" : "w-4 bg-foreground/20 hover:bg-foreground/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}