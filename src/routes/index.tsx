import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/landing/TopBar";
import { Navbar } from "@/components/landing/Navbar";
import { HeroCarousel } from "@/components/landing/HeroCarousel";
import { Categories } from "@/components/landing/Categories";
import { Packages } from "@/components/landing/Packages";
import { Process } from "@/components/landing/Process";
import { Portfolio } from "@/components/landing/Portfolio";
import { Welcome } from "@/components/landing/Welcome";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Navbar />
      <main>
        <HeroCarousel />
        <Welcome />
        <Categories />
        <Packages />
        <Process />
        <Portfolio />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
