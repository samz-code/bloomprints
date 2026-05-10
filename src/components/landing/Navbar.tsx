import { useState } from "react";
import { Search, Menu, Phone, Mail } from "lucide-react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import logo from "@/assets/bloomlogo_logo-bloom.png";

const NAV: { label: string; to: string }[] = [
  { label: "HOME", to: "/" },
  { label: "PRODUCTS", to: "/products" },
  { label: "BUSINESS PACKAGES", to: "/products" },
];

export function Navbar() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/products", search: { q: q.trim() } });
  };
  return (
    <header className="sticky top-0 z-40 bg-background border-b border-border shadow-soft">
      <div className="container mx-auto flex items-center gap-6 px-6 py-4">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img
            src={logo}
            alt="BloomsPrints Logo"
            className="h-9 w-auto object-contain"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-6 shrink-0">
          {NAV.map((n) => (
            <Link
              key={n.label}
              to={n.to}
              className="text-sm font-bold tracking-wider text-foreground/80 hover:text-accent transition-smooth uppercase"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <form onSubmit={submit} className="hidden md:flex flex-1 max-w-xl relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search for products, services..."
            className="pl-9 rounded-full bg-background/60"
          />
        </form>

        <div className="flex items-center gap-2 ml-auto lg:ml-0">
          <a href="tel:+254727492545" className="hidden xl:inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-accent transition-smooth">
            <Phone className="h-4 w-4" /> +254 727 492 545
          </a>
          <a href="mailto:emonisamuel54@gmail.com" aria-label="Email us" className="hidden lg:inline-grid h-9 w-9 place-items-center rounded-full border border-border hover:bg-secondary transition-smooth">
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="https://wa.me/254727492545"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 h-9 px-4 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 text-sm font-semibold transition-smooth"
          >
            Order on WhatsApp
          </a>
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Menu">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}