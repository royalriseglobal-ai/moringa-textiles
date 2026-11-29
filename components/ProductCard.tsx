/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { ProductItem, PurchaseOption } from "@/data/catalog";

interface ProductCardProps {
  product: ProductItem;
  onAddToBag: (product: ProductItem, option: PurchaseOption) => void;
}

export function ProductCard({ product, onAddToBag }: ProductCardProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const activeOption = product.options[selectedIdx];

  const handleAdd = () => {
    onAddToBag(product, activeOption);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6E0D6] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Image / Fallback Swatch Container */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFECE6]">
        {!imgFailed ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="flex h-full w-full flex-col justify-between p-6"
            style={{
              backgroundColor: product.fallbackColor,
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
              backgroundSize: "12px 12px",
            }}
          >
            <span className="inline-block w-fit rounded-full bg-black/40 px-3 py-1 text-[11px] font-medium tracking-wider text-white uppercase backdrop-blur-sm">
              {product.brand}
            </span>
            <div className="rounded-xl bg-black/45 p-4 text-white backdrop-blur-md">
              <p className="font-serif text-lg font-semibold leading-snug">
                {product.name}
              </p>
              <p className="mt-1 text-xs text-white/80">{product.specs}</p>
            </div>
          </div>
        )}

        {product.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-[#141413]/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#E5C687] uppercase backdrop-blur-sm">
            {product.badge}
          </span>
        )}
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-[11px] font-semibold tracking-wider text-[#8C6D3F] uppercase">
            {product.brand}
          </p>
          <h3 className="mt-1 font-serif text-xl font-semibold leading-tight text-[#141413]">
            {product.name}
          </h3>
          <p className="mt-1.5 text-xs text-[#6B665E]">{product.specs}</p>
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#4A4640]">
            {product.description}
          </p>
        </div>

        {/* Option Pills & Add to Bag */}
        <div className="mt-5 border-t border-[#F0ECE4] pt-4">
          <div className="flex flex-wrap gap-1.5">
            {product.options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                  idx === selectedIdx
                    ? "bg-[#141413] text-white"
                    : "bg-[#F5F2EC] text-[#4A4640] hover:bg-[#EAE4D9]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#6B665E]">
              Price on inquiry
            </span>

            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1B4332] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#143326] active:scale-95"
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4" /> Added
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" /> Add to Bag
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}