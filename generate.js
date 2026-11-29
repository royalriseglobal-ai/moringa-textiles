/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");

// 1. Read every photo you pasted into public/products
const files = fs
  .readdirSync("public/products")
  .filter((f) => /\.(jpg|jpeg|png|webp)$/i.test(f))
  .sort();

// 2. Create a product entry for each photo (#01, #02, #03...)
const items = files.map((file, index) => {
  const num = String(index + 1).padStart(2, "0");
  return {
    id: `item-${num}`,
    name: `Item #${num} — Edit Name`,
    brand: "Kantin Kwari Market",
    category: "CAORLE Cashmere",
    image: `/products/${file}`,
    fallbackColor: "#243B5E",
    accentColor: "#C5A059",
    specs: "150cm Width · Wholesale & Retail",
    description: "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    options: [
      { label: "4 Yards (Kaftan)", price: 18000, unitNote: "₦4,500/yd" },
      { label: "5 Yards (Agbada)", price: 22500, unitNote: "₦4,500/yd" },
    ],
  };
});

// 3. Save everything into data/catalog.ts
const output = `export type CategoryId = "All" | "CAORLE Cashmere" | "Senator Yards" | "PETERSBURG Lace" | "Getzner Brocade" | "Leather Palms" | "Zanna Caps";

export interface PurchaseOption {
  label: string;
  price: number;
  unitNote: string;
}

export interface ProductItem {
  id: string;
  name: string;
  brand: string;
  category: Exclude<CategoryId, "All">;
  image: string;
  fallbackColor: string;
  accentColor: string;
  specs: string;
  badge?: string;
  description: string;
  options: PurchaseOption[];
}

export const STORE_CONFIG = {
  brandName: "AL-AMEEN KWARI TEXTILES",
  tagline: "Kantin Kwari Market · Kano",
  marketLocation: "Shop Block C, Kantin Kwari Market, Kano State, Nigeria",
  whatsappNumber: "2348162611075",
  whatsappDisplay: "0816 261 1075",
  callNumber: "+2348085041215",
  callDisplay: "0808 504 1215",
  hours: "Mon – Sat: 8:30 AM – 6:30 PM",
};

export const CATEGORIES: CategoryId[] = [
  "All",
  "CAORLE Cashmere",
  "Senator Yards",
  "PETERSBURG Lace",
  "Getzner Brocade",
  "Leather Palms",
  "Zanna Caps",
];

export const PRODUCTS: ProductItem[] = ${JSON.stringify(items, null, 2)};
`;

fs.writeFileSync("data/catalog.ts", output);
console.log("Done! Loaded " + items.length + " photos into data/catalog.ts");