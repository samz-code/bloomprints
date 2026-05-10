import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-20 lg:py-24">
      <div className="container mx-auto px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-primary p-10 lg:p-16 text-primary-foreground shadow-elegant">
          <div className="relative grid lg:grid-cols-[1.5fr_1fr] gap-8 items-center">
            <div>
              <h2 className="text-3xl lg:text-5xl font-extrabold leading-tight text-balance">Ready to bring your brand to life?</h2>
              <p className="mt-4 text-primary-foreground/80 max-w-xl">Get a same-day quote on any print or branding project. Free design review with every order.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a
                href={`https://wa.me/254727492545?text=${encodeURIComponent("Hi BloomPrints, I'd like a quote.")}`}
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold transition-smooth"
              >
                Request a Quote <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+254727492545"
                className="inline-flex items-center gap-2 h-12 px-7 rounded-full border border-primary-foreground/30 hover:bg-primary-foreground hover:text-primary font-semibold transition-smooth"
              >
                Call +254 727 492 545
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}