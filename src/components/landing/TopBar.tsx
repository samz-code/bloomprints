import { Phone, Mail, MapPin } from "lucide-react";

export function TopBar() {
  return (
    <div className="hidden md:block bg-primary text-primary-foreground text-xs">
      <div className="container mx-auto flex items-center justify-between px-6 py-2">
        <div className="flex items-center gap-6 opacity-90">
          <a href="tel:+254727492545" className="flex items-center gap-2 hover:text-accent transition-smooth">
            <Phone className="h-3.5 w-3.5" /> +254 727 492 545
          </a>
          <a href="mailto:emonisamuel54@gmail.com" className="flex items-center gap-2 hover:text-accent transition-smooth">
            <Mail className="h-3.5 w-3.5" /> emonisamuel54@gmail.com
          </a>
        </div>
        <div className="flex items-center gap-2 text-accent">
          <MapPin className="h-3.5 w-3.5" />
          <span>Nairobi, Kenya · EAT (UTC+3)</span>
        </div>
      </div>
    </div>
  );
}