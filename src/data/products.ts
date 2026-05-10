import {
  Car, Flag, Building2, Package, Shirt, Sticker, Gift, Tag,
  BookOpen, FileText, CreditCard, Printer, Presentation, Vote, Newspaper,
} from "lucide-react";

export type Product = {
  id: string;
  name: string;
  description: string;
  priceFrom: number;
  category: string;
  /** Optional product photo. Falls back to category.image if omitted.
   *  Replace with your own CDN/Cloudinary URL in production. */
  image?: string;
};

export type Category = {
  id: string;
  label: string;
  blurb: string;
  icon: any;
  hue: string; // oklch color tail e.g. "0.62 0.21 255"
  tagline: string;
  /** Cover photo used on category banner & as fallback for product cards.
   *  Swap to real product photography when available. */
  image: string;
};

export const CATEGORIES: Category[] = [
  { id: "promo",     label: "Promotional Items",  blurb: "Branded merch clients keep",      icon: Gift,       hue: "0.62 0.21 27",  tagline: "Mugs, pens, bottles & corporate gifts",      image: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=800&q=80&auto=format&fit=crop" },
  { id: "notebooks", label: "Notebook Printing",  blurb: "A5 corporate stationery",         icon: BookOpen,   hue: "0.55 0.18 260", tagline: "Premium branded notebooks & diaries",        image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=800&q=80&auto=format&fit=crop" },
  { id: "custom",    label: "Custom Prints",      blurb: "Cards, flyers, brochures",        icon: FileText,   hue: "0.62 0.21 255", tagline: "Business cards, flyers & marketing print",   image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&q=80&auto=format&fit=crop" },
  { id: "vehicle",   label: "Vehicle Branding",   blurb: "Wraps, decals & fleet livery",    icon: Car,        hue: "0.55 0.20 30",  tagline: "Turn your fleet into a moving billboard",    image: "https://images.unsplash.com/photo-1485463611174-f302f6a5c1c9?w=800&q=80&auto=format&fit=crop" },
  { id: "banners",   label: "Banners",            blurb: "Indoor & outdoor banners",        icon: Flag,       hue: "0.65 0.18 50",  tagline: "Roll-ups, PVC, mesh & teardrop flags",       image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80&auto=format&fit=crop" },
  { id: "booklets",  label: "Booklet Magazines",  blurb: "Booklets & funeral programs",     icon: Newspaper,  hue: "0.55 0.18 300", tagline: "Booklet magazines & funeral programs",       image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80&auto=format&fit=crop" },
  { id: "bizcards",  label: "Business Cards",     blurb: "Cards, postcards & vouchers",     icon: CreditCard, hue: "0.60 0.20 220", tagline: "Premium business cards & stationery",        image: "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=800&q=80&auto=format&fit=crop" },
  { id: "digital",   label: "Digital Printing",   blurb: "Documents, photos & vouchers",    icon: Printer,    hue: "0.58 0.18 190", tagline: "Fast on-demand digital printing",            image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80&auto=format&fit=crop" },
  { id: "events",    label: "Events Display",     blurb: "Stands, banners & backdrops",     icon: Presentation, hue: "0.65 0.20 70", tagline: "Everything you need for events & expos",   image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80&auto=format&fit=crop" },
  { id: "election",  label: "Election Printing",  blurb: "Campaign print & branding",       icon: Vote,       hue: "0.55 0.22 15",  tagline: "Posters, flyers, banners & cards",           image: "https://images.unsplash.com/photo-1494172961521-33799ddd43a5?w=800&q=80&auto=format&fit=crop" },
  { id: "flyers",    label: "Flyers & Brochures", blurb: "Flyers, brochures & posters",     icon: FileText,   hue: "0.62 0.20 130", tagline: "Marketing print that converts",              image: "https://images.unsplash.com/photo-1542435503-956c469947f6?w=800&q=80&auto=format&fit=crop" },
  { id: "signage",   label: "Signage",            blurb: "Custom signs & lightboxes",       icon: Building2,  hue: "0.45 0.10 245", tagline: "Acrylic, metal & illuminated signs",         image: "https://images.unsplash.com/photo-1567446537708-ac4aa75c9c28?w=800&q=80&auto=format&fit=crop" },
  { id: "packaging", label: "Packaging",          blurb: "Boxes, bags & labels",            icon: Package,    hue: "0.62 0.15 150", tagline: "Branded packaging that tells your story",    image: "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=800&q=80&auto=format&fit=crop" },
  { id: "apparel",   label: "Apparel Printing",   blurb: "T-shirts, hoodies & uniforms",    icon: Shirt,      hue: "0.55 0.20 320", tagline: "Custom team & corporate apparel",            image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&q=80&auto=format&fit=crop" },
  { id: "stickers",  label: "Stickers",           blurb: "Die-cut & vinyl stickers",        icon: Sticker,    hue: "0.70 0.20 80",  tagline: "Eye-catching stickers in any shape",         image: "https://images.unsplash.com/photo-1572375992501-4b0892d50c69?w=800&q=80&auto=format&fit=crop" },
  { id: "labels",    label: "Labels",             blurb: "Stock & custom labels",           icon: Tag,        hue: "0.55 0.15 200", tagline: "Product, barcode & shipping labels",         image: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=800&q=80&auto=format&fit=crop" },
];

export const PRODUCTS: Product[] = [
  // Promotional
  { id: "p-mug", name: "Branded Mugs", description: "Ceramic mugs printed with your logo", priceFrom: 350, category: "promo" },
  { id: "p-pen", name: "Custom Pens", description: "Logo-engraved corporate pens", priceFrom: 50, category: "promo" },
  { id: "p-bottle", name: "Water Bottles", description: "Reusable branded bottles", priceFrom: 600, category: "promo" },
  { id: "p-key", name: "Keyholders", description: "Metal & leather branded keychains", priceFrom: 120, category: "promo" },
  { id: "p-umb", name: "Umbrellas", description: "Branded golf & promo umbrellas", priceFrom: 850, category: "promo" },
  { id: "p-tum", name: "Branded Tumblers", description: "Insulated stainless steel tumblers", priceFrom: 950, category: "promo" },
  { id: "p-pwr", name: "Branded Power Banks", description: "Custom-printed promotional power banks", priceFrom: 1500, category: "promo" },
  { id: "p-usb", name: "Branded USB Drives", description: "Logo-printed USB flash drives", priceFrom: 750, category: "promo" },
  { id: "p-bag", name: "Tote Bags", description: "Eco-friendly canvas branded totes", priceFrom: 280, category: "promo" },
  { id: "p-lan", name: "Lanyards & ID Holders", description: "Printed lanyards with ID card holders", priceFrom: 90, category: "promo" },
  { id: "p-not", name: "Sticky Note Pads", description: "Branded sticky note cubes", priceFrom: 150, category: "promo" },
  { id: "p-cap", name: "Branded Caps", description: "Embroidered promotional caps", priceFrom: 550, category: "promo" },
  { id: "p-wri", name: "Silicone Wristbands", description: "Custom silicone awareness wristbands", priceFrom: 35, category: "promo" },
  { id: "p-mp",  name: "Mouse Pads", description: "Full-colour custom mouse pads", priceFrom: 220, category: "promo" },
  { id: "p-mas", name: "Branded Face Masks", description: "Reusable printed cloth masks", priceFrom: 120, category: "promo" },

  // Notebook
  { id: "n-a5", name: "A5 Notebooks", description: "Premium A5 corporate notebooks", priceFrom: 370, category: "notebooks" },
  { id: "n-a4", name: "A4 Notebooks", description: "Hardcover A4 branded notebooks", priceFrom: 520, category: "notebooks" },
  { id: "n-pock", name: "Pocket Diaries", description: "Slim pocket diaries with logo", priceFrom: 280, category: "notebooks" },
  { id: "n-spiral", name: "Spiral Notebooks", description: "Wire-bound branded notebooks", priceFrom: 320, category: "notebooks" },
  { id: "n-pu",  name: "PU Leather Notebooks", description: "Executive PU leather journals", priceFrom: 850, category: "notebooks" },
  { id: "n-org", name: "2026 Organizers", description: "Year-planner organizer notebooks", priceFrom: 650, category: "notebooks" },
  { id: "n-pad", name: "Branded Notepads", description: "Glue-bound branded notepads", priceFrom: 180, category: "notebooks" },
  { id: "n-jou", name: "Hardcover Journals", description: "Premium hardcover journals with ribbon", priceFrom: 720, category: "notebooks" },
  { id: "n-stk", name: "Sticky Notebooks", description: "Notebook with branded sticky notes", priceFrom: 420, category: "notebooks" },

  // Custom Prints
  { id: "c-bc", name: "Business Cards", description: "Premium 350gsm matte / gloss cards", priceFrom: 1500, category: "custom" },
  { id: "c-fly", name: "Flyers", description: "Full-colour A5 / A4 flyers", priceFrom: 12, category: "custom" },
  { id: "c-bro", name: "Brochures", description: "Tri-fold & bi-fold brochures", priceFrom: 45, category: "custom" },
  { id: "c-let", name: "Letterheads", description: "Branded corporate letterheads", priceFrom: 18, category: "custom" },
  { id: "c-env", name: "Envelopes", description: "DL & A4 printed envelopes", priceFrom: 25, category: "custom" },
  { id: "c-cal", name: "Calendars", description: "Wall & desk calendars", priceFrom: 450, category: "custom" },
  { id: "c-doc", name: "NCR Receipt Books", description: "2-ply / 3-ply carbonless receipt books", priceFrom: 350, category: "custom" },
  { id: "c-inv", name: "Invoice Books", description: "Custom-printed invoice books", priceFrom: 380, category: "custom" },
  { id: "c-del", name: "Delivery Note Books", description: "Branded delivery note pads", priceFrom: 380, category: "custom" },
  { id: "c-id",  name: "ID Cards Printing", description: "PVC staff & membership ID cards", priceFrom: 250, category: "custom" },
  { id: "c-cer", name: "Certificate Printing", description: "Premium certificate printing", priceFrom: 80, category: "custom" },
  { id: "c-men", name: "Restaurant Menus", description: "Laminated & folded menu cards", priceFrom: 150, category: "custom" },

  // Vehicle
  { id: "v-full", name: "Full Vehicle Wrap", description: "Complete colour-change wrap", priceFrom: 95000, category: "vehicle" },
  { id: "v-part", name: "Partial Wraps", description: "Doors, hood & rear branding", priceFrom: 28000, category: "vehicle" },
  { id: "v-dec", name: "Vinyl Decals", description: "Cut-vinyl logos & lettering", priceFrom: 4500, category: "vehicle" },
  { id: "v-mag", name: "Vehicle Magnets", description: "Removable magnetic signs", priceFrom: 3200, category: "vehicle" },
  { id: "v-tint", name: "Window Tints & Frosting", description: "Branded window frosting & tints", priceFrom: 6500, category: "vehicle" },
  { id: "v-bus",  name: "Bus & Matatu Branding", description: "Full PSV branding & livery", priceFrom: 65000, category: "vehicle" },
  { id: "v-truck",name: "Truck Branding", description: "Heavy-duty truck branding", priceFrom: 85000, category: "vehicle" },
  { id: "v-bike", name: "Motorbike Branding", description: "Boda boda / delivery bike branding", priceFrom: 4500, category: "vehicle" },
  { id: "v-num",  name: "Vehicle Number Plates", description: "Custom number plate vinyls", priceFrom: 2500, category: "vehicle" },

  // Banners
  { id: "b-roll", name: "Roll-Up Banners", description: "Retractable 80x200 banners", priceFrom: 4500, category: "banners" },
  { id: "b-pvc", name: "PVC Banners", description: "Heavy-duty outdoor banners", priceFrom: 850, category: "banners" },
  { id: "b-mesh", name: "Mesh Banners", description: "Wind-resistant mesh banners", priceFrom: 1100, category: "banners" },
  { id: "b-tear", name: "Teardrop Flags", description: "Outdoor feather flags", priceFrom: 6500, category: "banners" },
  { id: "b-vinyl", name: "Vinyl Banner Printing", description: "Durable vinyl banners in any size", priceFrom: 950, category: "banners" },
  { id: "b-x", name: "X-Banner Stands", description: "Lightweight portable X-stands", priceFrom: 3200, category: "banners" },
  { id: "b-door", name: "Door Frame Banner", description: "Branded door frame entrance banners", priceFrom: 2800, category: "banners" },
  { id: "b-back", name: "Adjustable Backdrop Banner", description: "Adjustable step & repeat backdrops", priceFrom: 14500, category: "banners" },
  { id: "b-pop",  name: "Pop-Up Banner Walls", description: "Curved pop-up exhibition walls", priceFrom: 28000, category: "banners" },
  { id: "b-fab",  name: "Fabric Banners", description: "Printed polyester fabric banners", priceFrom: 1800, category: "banners" },
  { id: "b-roof", name: "Rooftop Banners", description: "Large rooftop & building banners", priceFrom: 12500, category: "banners" },
  { id: "b-hang", name: "Hanging Banners", description: "Ceiling-suspended display banners", priceFrom: 3500, category: "banners" },

  // Booklets
  { id: "bk-mag",   name: "Booklet Magazines Printing", description: "Saddle-stitched booklets & magazines", priceFrom: 180, category: "booklets" },
  { id: "bk-fun",   name: "Funeral Programs Printing",  description: "Tribute & funeral program booklets", priceFrom: 45,  category: "booklets" },
  { id: "bk-cat",   name: "Product Catalogues", description: "Perfect-bound product catalogues", priceFrom: 320, category: "booklets" },
  { id: "bk-comp",  name: "Company Profile Booklets", description: "Premium company profile printing", priceFrom: 280, category: "booklets" },
  { id: "bk-rep",   name: "Annual Reports", description: "Saddle-stitched annual reports", priceFrom: 350, category: "booklets" },
  { id: "bk-rec",   name: "Recipe Books", description: "Custom-printed recipe booklets", priceFrom: 220, category: "booklets" },

  // Business Cards
  { id: "bc-std",   name: "Business Cards Printing",   description: "Premium 350gsm matte / gloss cards", priceFrom: 1500, category: "bizcards" },
  { id: "bc-post",  name: "Postcards Printing",        description: "Full-colour A6 postcards",          priceFrom: 25,   category: "bizcards" },
  { id: "bc-book",  name: "Bookmarks Printing",        description: "Custom printed bookmarks",          priceFrom: 20,   category: "bizcards" },
  { id: "bc-spot",  name: "Spot UV Business Cards",    description: "Luxury spot-UV finish cards",       priceFrom: 2800, category: "bizcards" },
  { id: "bc-gift",  name: "Gift Voucher Printing",     description: "Branded gift vouchers",             priceFrom: 35,   category: "bizcards" },
  { id: "bc-fol",   name: "Foil Business Cards",       description: "Gold/silver foil-stamped cards",    priceFrom: 3200, category: "bizcards" },
  { id: "bc-lin",   name: "Linen Business Cards",      description: "Textured linen-finish cards",       priceFrom: 1800, category: "bizcards" },
  { id: "bc-rou",   name: "Rounded Corner Cards",      description: "Premium rounded-corner cards",      priceFrom: 1700, category: "bizcards" },
  { id: "bc-thk",   name: "Thick 600gsm Cards",        description: "Ultra-thick premium cards",         priceFrom: 2400, category: "bizcards" },
  { id: "bc-loy",   name: "Loyalty Cards",             description: "Punch & stamp loyalty cards",       priceFrom: 28,   category: "bizcards" },

  // Digital Printing
  { id: "dg-bc",    name: "Business Cards Printing",   description: "Quick-turn digital business cards", priceFrom: 1200, category: "digital" },
  { id: "dg-doc",   name: "Document Printing",         description: "B&W and colour document printing",  priceFrom: 8,    category: "digital" },
  { id: "dg-photo", name: "Photo Printing Services",   description: "High-quality photo prints",         priceFrom: 50,   category: "digital" },
  { id: "dg-gift",  name: "Gift Voucher Printing",     description: "On-demand gift vouchers",           priceFrom: 35,   category: "digital" },
  { id: "dg-can",   name: "Canvas Printing",           description: "Photo & art canvas printing",       priceFrom: 1800, category: "digital" },
  { id: "dg-bind",  name: "Document Binding",          description: "Spiral, comb & thermal binding",    priceFrom: 150,  category: "digital" },
  { id: "dg-lam",   name: "Lamination Services",       description: "A4 & A3 document lamination",       priceFrom: 50,   category: "digital" },
  { id: "dg-scan",  name: "Scanning & Digitization",   description: "High-resolution document scanning", priceFrom: 20,   category: "digital" },

  // Events Display
  { id: "ev-x",     name: "X-Banner Stands Printing",  description: "Portable X-frame banner stands",    priceFrom: 3200, category: "events" },
  { id: "ev-roll",  name: "Roll up Banner Printing",   description: "Retractable roll-up stands",         priceFrom: 4500, category: "events" },
  { id: "ev-door",  name: "Door Frame Banner Printing", description: "Entrance door-frame banners",      priceFrom: 2800, category: "events" },
  { id: "ev-bro",   name: "Brochure Stand",            description: "Floor & counter brochure stands",   priceFrom: 5500, category: "events" },
  { id: "ev-tear",  name: "Tear Drop Banner Printing", description: "Outdoor teardrop feather flags",    priceFrom: 6500, category: "events" },
  { id: "ev-tab",   name: "Branded Table Cloths",      description: "Custom-printed event table covers", priceFrom: 4500, category: "events" },
  { id: "ev-lan",   name: "Event Lanyards & Badges",   description: "Conference lanyards & name badges", priceFrom: 80,   category: "events" },
  { id: "ev-step",  name: "Step & Repeat Backdrop",    description: "Media wall backdrops",              priceFrom: 14500, category: "events" },
  { id: "ev-foam",  name: "Foam Board Cutouts",        description: "Life-size foam board standees",     priceFrom: 3500, category: "events" },

  // Election Printing
  { id: "el-bc",    name: "Business Cards Printing",   description: "Candidate contact cards",            priceFrom: 1500, category: "election" },
  { id: "el-vinyl", name: "Vinyl Banner Printing",     description: "Outdoor campaign vinyl banners",     priceFrom: 950,  category: "election" },
  { id: "el-fly",   name: "Flyers Printing",           description: "Campaign flyers in bulk",            priceFrom: 8,    category: "election" },
  { id: "el-pos",   name: "Posters Printing",          description: "Large format campaign posters",      priceFrom: 120,  category: "election" },
  { id: "el-stk",   name: "Vinyl Sticker Printing",    description: "Campaign vinyl stickers",            priceFrom: 15,   category: "election" },
  { id: "el-tee",   name: "Campaign T-Shirts",         description: "Branded campaign tees in bulk",     priceFrom: 320,  category: "election" },
  { id: "el-cap",   name: "Campaign Caps",             description: "Branded campaign caps",             priceFrom: 280,  category: "election" },
  { id: "el-ban",   name: "Campaign Banners",          description: "Outdoor campaign vinyl banners",    priceFrom: 950,  category: "election" },
  { id: "el-um",    name: "Campaign Umbrellas",        description: "Branded campaign umbrellas",        priceFrom: 850,  category: "election" },

  // Flyers & Brochures
  { id: "fl-fly",   name: "Flyers Printing",           description: "Full-colour flyers in any size",     priceFrom: 8,    category: "flyers" },
  { id: "fl-bro",   name: "Brochures Printing",        description: "Tri-fold & bi-fold brochures",      priceFrom: 45,   category: "flyers" },
  { id: "fl-pos",   name: "Posters Printing",          description: "A3, A2 & A1 posters",                priceFrom: 120,  category: "flyers" },
  { id: "fl-lf",    name: "Leaflets Printing",         description: "Marketing leaflets in any size",     priceFrom: 6,    category: "flyers" },
  { id: "fl-z",     name: "Z-Fold Brochures",          description: "Multi-panel Z-fold brochures",       priceFrom: 55,   category: "flyers" },
  { id: "fl-news",  name: "Newsletters Printing",      description: "Corporate newsletter printing",      priceFrom: 35,   category: "flyers" },

  // Signage
  { id: "s-acr", name: "Acrylic Signs", description: "Premium acrylic 3D signage", priceFrom: 8500, category: "signage" },
  { id: "s-light", name: "Lightbox Signs", description: "Illuminated outdoor signs", priceFrom: 22000, category: "signage" },
  { id: "s-met", name: "Metal Signs", description: "Brushed metal corporate signs", priceFrom: 12500, category: "signage" },
  { id: "s-door", name: "Door & Wall Decals", description: "Office door & wall vinyl", priceFrom: 1800, category: "signage" },
  { id: "s-3d",   name: "3D Letter Signs", description: "Built-up 3D letter signage", priceFrom: 18000, category: "signage" },
  { id: "s-neon", name: "LED Neon Signs",  description: "Custom LED neon signage", priceFrom: 14500, category: "signage" },
  { id: "s-dir",  name: "Wayfinding Signs", description: "Office direction & wayfinding signs", priceFrom: 4500, category: "signage" },
  { id: "s-pyl",  name: "Pylon Signs",     description: "Outdoor pylon & monument signs", priceFrom: 45000, category: "signage" },
  { id: "s-saf",  name: "Safety & Compliance Signs", description: "OSHA & safety signage", priceFrom: 850, category: "signage" },

  // Packaging
  { id: "pk-box", name: "Branded Boxes", description: "Custom printed gift boxes", priceFrom: 220, category: "packaging" },
  { id: "pk-bag", name: "Paper Bags", description: "Kraft & glossy branded bags", priceFrom: 65, category: "packaging" },
  { id: "pk-label", name: "Product Labels", description: "Adhesive product labels", priceFrom: 8, category: "packaging" },
  { id: "pk-pouch", name: "Pouches", description: "Stand-up branded pouches", priceFrom: 95, category: "packaging" },
  { id: "pk-piz",  name: "Pizza & Food Boxes", description: "Custom-printed food packaging", priceFrom: 18, category: "packaging" },
  { id: "pk-rib",  name: "Ribbons & Tissue Paper", description: "Branded ribbons & wrapping tissue", priceFrom: 25, category: "packaging" },
  { id: "pk-mail", name: "Mailer Boxes", description: "E-commerce shipping mailer boxes", priceFrom: 95, category: "packaging" },
  { id: "pk-soap", name: "Soap & Cosmetic Boxes", description: "Custom cosmetic & soap packaging", priceFrom: 35, category: "packaging" },
  { id: "pk-tag",  name: "Hang Tags & Swing Tickets", description: "Branded clothing hang tags", priceFrom: 12, category: "packaging" },

  // Apparel
  { id: "a-tee", name: "T-Shirts", description: "Screen & DTG printed tees", priceFrom: 650, category: "apparel" },
  { id: "a-pol", name: "Polo Shirts", description: "Embroidered corporate polos", priceFrom: 1200, category: "apparel" },
  { id: "a-hood", name: "Hoodies", description: "Custom hoodies & sweatshirts", priceFrom: 2200, category: "apparel" },
  { id: "a-cap", name: "Caps & Hats", description: "Embroidered branded caps", priceFrom: 550, category: "apparel" },
  { id: "a-uni", name: "Work Uniforms", description: "Staff uniforms & overalls", priceFrom: 1800, category: "apparel" },
  { id: "a-ref", name: "Reflector Jackets Printing", description: "High-vis branded reflector jackets", priceFrom: 950, category: "apparel" },
  { id: "a-jer", name: "Branded Jerseys for Clubs", description: "Custom team jerseys & kits", priceFrom: 1500, category: "apparel" },
  { id: "a-bhood", name: "Branded Hoodies", description: "Premium branded hoodies", priceFrom: 2200, category: "apparel" },
  { id: "a-btee", name: "Branded T-shirts", description: "Custom logo T-shirts", priceFrom: 650, category: "apparel" },
  { id: "a-apr", name: "Branded Aprons", description: "Custom kitchen & barista aprons", priceFrom: 850, category: "apparel" },
  { id: "a-swt", name: "Sweatshirts", description: "Branded crew-neck sweatshirts", priceFrom: 1800, category: "apparel" },
  { id: "a-vst", name: "Branded Vests", description: "Promotional & corporate vests", priceFrom: 1200, category: "apparel" },
  { id: "a-sok", name: "Branded Socks", description: "Custom-knit logo socks", priceFrom: 450, category: "apparel" },
  { id: "a-bag", name: "Branded Backpacks", description: "Embroidered corporate backpacks", priceFrom: 2500, category: "apparel" },
  { id: "a-tow", name: "Branded Towels", description: "Embroidered gym & beach towels", priceFrom: 750, category: "apparel" },
  { id: "a-sch", name: "School Uniforms", description: "Custom school uniform printing", priceFrom: 1200, category: "apparel" },

  // Stickers
  { id: "st-die", name: "Die-Cut Stickers", description: "Custom shape vinyl stickers", priceFrom: 25, category: "stickers" },
  { id: "st-roll", name: "Roll Stickers", description: "Bulk roll-printed stickers", priceFrom: 5, category: "stickers" },
  { id: "st-clear", name: "Clear Stickers", description: "Transparent vinyl stickers", priceFrom: 35, category: "stickers" },
  { id: "st-holo", name: "Holographic Stickers", description: "Eye-catching holo finish", priceFrom: 55, category: "stickers" },
  { id: "st-bum", name: "Bumper Stickers", description: "Weatherproof bumper stickers", priceFrom: 45, category: "stickers" },
  { id: "st-lap", name: "Laptop Stickers", description: "Die-cut laptop & gadget stickers", priceFrom: 30, category: "stickers" },
  { id: "st-flo", name: "Floor Stickers", description: "Anti-slip floor graphics", priceFrom: 180, category: "stickers" },
  { id: "st-win", name: "Window Stickers", description: "Static-cling & one-way window vinyl", priceFrom: 95, category: "stickers" },
  { id: "st-met", name: "Metallic Stickers", description: "Gold/silver metallic finish stickers", priceFrom: 65, category: "stickers" },

  // Labels
  { id: "l-prod", name: "Product Labels", description: "Adhesive product labels", priceFrom: 8, category: "labels" },
  { id: "l-bar", name: "Barcode Labels", description: "Thermal & barcode labels", priceFrom: 4, category: "labels" },
  { id: "l-shp", name: "Shipping Labels", description: "Logistics & shipping labels", priceFrom: 6, category: "labels" },
  { id: "l-bot", name: "Bottle Labels", description: "Waterproof bottle & jar labels", priceFrom: 10, category: "labels" },
  { id: "l-asset", name: "Asset Tags", description: "Tamper-proof asset & inventory tags", priceFrom: 15, category: "labels" },
  { id: "l-secu", name: "Security Seal Labels", description: "Void & tamper-evident seals", priceFrom: 18, category: "labels" },
  { id: "l-hol", name: "Holographic Labels", description: "Anti-counterfeit holographic labels", priceFrom: 22, category: "labels" },
  { id: "l-roll", name: "Roll Labels", description: "Bulk roll-printed labels", priceFrom: 5, category: "labels" },
];