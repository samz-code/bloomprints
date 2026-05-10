import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/bloomlogo-06.png";

const COLS = [
  { title: "Products", links: ["Vehicle Wraps", "Banners", "Signage", "Apparel", "Packaging", "Stickers"] },
  { title: "Our Services", links: ["Same-Day Printing", "Design Services", "Custom Orders", "Business Solutions", "Fleet Wraps"] },
  { title: "Support", links: ["Track Order", "File Specs", "Shipping", "Returns", "FAQ"] },
  { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Accessibility"] },
  { title: "Company", links: ["About Us", "Careers", "Blog", "Contact"] },
  { title: "Follow Us", links: ["Facebook", "Twitter", "Instagram", "LinkedIn"] },
  { title: "Resources", links: ["Design Templates", "Print Guides", "Case Studies", "Customer Stories"] },
  { title: "Business Solutions", links: ["Custom Quotes", "Account Management", "Bulk Orders", "Corporate Gifting"] },
  
];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <img src={logo} alt="BloomPrints" className="h-26 w-auto" />
            </div>
            <p className="text-primary-foreground/70 text-sm max-w-sm">Kenya's premier digital &amp; offset printing hub — designed, printed and delivered in-house from Nairobi.</p>
            <ul className="space-y-2 text-sm text-primary-foreground/80 pt-2">
              <li><a href="mailto:emonisamuel54@gmail.com" className="flex items-center gap-2 hover:text-accent transition-colors duration-200"><Mail className="h-4 w-4" /> emonisamuel54@gmail.com</a></li>
              <li><a href="tel:+254727492545" className="flex items-center gap-2 hover:text-accent transition-colors duration-200"><Phone className="h-4 w-4" /> +254 727 492 545</a></li>
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Nairobi, Kenya · EAT (UTC+3)</li>
            </ul>
          </div>
          {COLS.map((c) => (
            <div key={c.title}>
              <h4 className="font-bold text-sm mb-4">{c.title}</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/70">
                {c.links.map((l) => <li key={l}><a href="#" className="hover:text-accent transition-colors duration-200">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-6 border-t border-primary-foreground/10 flex flex-wrap justify-between gap-4 text-xs text-primary-foreground/60">
          <span>© {new Date().getFullYear()} BloomPrints. All rights reserved.</span>
          <span>
            Developed by{" "}
            <a href="https://www.emonisamuel.co.ke" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors duration-200 underline underline-offset-2">
              Emoni Samuel
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}