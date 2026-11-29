"use client";

import { useMemo, useState } from "react";
import {
  ShoppingBag,
  Phone,
  MessageCircle,
  MapPin,
  Search,
  Sparkles,
  ShieldCheck,
  Truck,
} from "lucide-react";
import {
  CATEGORIES,
  CategoryId,
  PRODUCTS,
  ProductItem,
  PurchaseOption,
  STORE_CONFIG,
} from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";
import { BagDrawer, CartItem } from "@/components/BagDrawer";

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [bagOpen, setBagOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchesCat =
        activeCategory === "All" || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToBag = (product: ProductItem, option: PurchaseOption) => {
    const key = `${product.id}__${option.label}`;
    setCart((prev) => {
      const existing = prev.find((c) => c.key === key);
      if (existing) {
        return prev.map((c) =>
          c.key === key ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { key, product, option, quantity: 1 }];
    });
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.key === key ? { ...c, quantity: c.quantity + delta } : c
        )
        .filter((c) => c.quantity > 0)
    );
  };

  const handleRemove = (key: string) => {
    setCart((prev) => prev.filter((c) => c.key !== key));
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Contact Strip */}
      <div className="bg-[#141413] px-4 py-2 text-xs text-[#E5DFD5]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#C5A059]" />
            {STORE_CONFIG.marketLocation}
          </span>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${STORE_CONFIG.callNumber}`}
              className="inline-flex items-center gap-1 hover:text-[#C5A059]"
            >
              <Phone className="h-3 w-3" /> Call: {STORE_CONFIG.callDisplay}
            </a>
            <a
              href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#8CE0B4] hover:underline"
            >
              <MessageCircle className="h-3 w-3" /> WhatsApp:{" "}
              {STORE_CONFIG.whatsappDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#E6E0D6] bg-[#FAF8F5]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <p className="text-[10px] font-bold tracking-[0.22em] text-[#8C6D3F] uppercase">
              {STORE_CONFIG.tagline}
            </p>
            <h1 className="font-serif text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
              {STORE_CONFIG.brandName}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className="relative inline-flex items-center gap-2 rounded-full bg-[#141413] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#2B2B28]"
          >
            <ShoppingBag className="h-4 w-4 text-[#C5A059]" />
            <span>Order Bag</span>
            {totalItems > 0 && (
              <span className="ml-1 rounded-full bg-[#C5A059] px-2 py-0.5 text-[11px] font-bold text-[#141413]">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Editorial Hero */}
      <section className="border-b border-[#E6E0D6] bg-gradient-to-b from-[#F3EFE8] to-[#FAF8F5] px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CBB5] bg-white px-3.5 py-1 text-xs font-semibold text-[#6E532C]">
              <Sparkles className="h-3.5 w-3.5 text-[#C5A059]" />
              Wholesale &amp; Retail · Kantin Kwari Market, Kano
            </span>
            <h2 className="mt-4 font-serif text-4xl font-bold leading-[1.1] text-[#141413] sm:text-6xl">
              Distinguished Northern Fabrics, Getzner &amp; Menswear.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4F4A42] sm:text-lg">
              Direct from Kantin Kwari Market—shop original Austrian Getzner
              Doré brocade, CAORLE 150cm checkered cashmere rolls, PETERSBURG
              Ace Damask men&apos;s lace, KSAAC leather palms, and Zanna Bukar
              caps.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#catalog"
                className="rounded-xl bg-[#1B4332] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#143326]"
              >
                Explore Fabrics &amp; Stock
              </a>
              <a
                href={`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                  `Assalamu Alaikum ${STORE_CONFIG.brandName}, I saw your online catalog and want to make an inquiry.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#CFC6B8] bg-white px-6 py-3 text-sm font-semibold text-[#141413] transition hover:bg-[#F5F2EC]"
              >
                <MessageCircle className="h-4 w-4 text-[#1B4332]" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Trust Bar */}
          <div className="mt-10 grid gap-4 border-t border-[#E4DDD0] pt-6 sm:grid-cols-3">
            <div className="flex items-center gap-3 text-sm text-[#3F3B34]">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#1B4332]" />
              <span>100% Authentic Labels (Getzner, CAORLE, Petersburg)</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-[#3F3B34]">
              <Truck className="h-5 w-5 shrink-0 text-[#1B4332]" />
              <span>Same-Day Kano Pickup &amp; Nationwide Waybill</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-[#3F3B34]">
              <Phone className="h-5 w-5 shrink-0 text-[#1B4332]" />
              <span>Wholesale Taka &amp; Tailor Bulk Orders Welcome</span>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Controls & Grid */}
      <main
        id="catalog"
        className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeCategory === cat
                    ? "bg-[#141413] text-white"
                    : "border border-[#E2DBD0] bg-white text-[#4A4640] hover:bg-[#F2EDE4]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8C857B]" />
            <input
              type="text"
              placeholder="Search Getzner, CAORLE, lace..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-[#DDD6C9] bg-white py-2 pr-4 pl-10 text-sm outline-none focus:border-[#1B4332]"
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToBag={handleAddToBag}
            />
          ))}
        </div>
      </main>

      {/* Store Location & Footer */}
      <footer className="border-t border-[#E6E0D6] bg-[#141413] px-4 py-12 text-[#E5DFD5] sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#C5A059] uppercase">
              Visit Our Shop
            </p>
            <h3 className="mt-2 font-serif text-3xl font-bold text-white">
              {STORE_CONFIG.brandName}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#B8B1A6]">
              {STORE_CONFIG.marketLocation}
              <br />
              {STORE_CONFIG.hours}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1B4332] px-4 py-2.5 text-xs font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp: {STORE_CONFIG.whatsappDisplay}
              </a>
              <a
                href={`tel:${STORE_CONFIG.callNumber}`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-xs font-semibold text-white"
              >
                <Phone className="h-4 w-4" />
                Call: {STORE_CONFIG.callDisplay}
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10">
            <iframe
              title="Kantin Kwari Market Kano Map"
              src="https://www.google.com/maps?q=Kantin+Kwari+Market+Kano&output=embed"
              className="h-56 w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </footer>

      {/* WhatsApp Bag Drawer */}
      <BagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
      />
    </div>
  );
}