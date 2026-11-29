"use client";

import { useState } from "react";
import { X, Trash2, Plus, Minus, MessageCircle, Phone } from "lucide-react";
import { ProductItem, PurchaseOption, STORE_CONFIG } from "@/data/catalog";

export interface CartItem {
  key: string;
  product: ProductItem;
  option: PurchaseOption;
  quantity: number;
}

interface BagDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
}

export function BagDrawer({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemove,
}: BagDrawerProps) {
  const [customerName, setCustomerName] = useState("");
  const [deliveryCity, setDeliveryCity] = useState("Kano (Kantin Kwari Pickup)");

  if (!open) return null;

  const handleWhatsAppCheckout = () => {
    const lines = items.map(
      (item, idx) =>
        `${idx + 1}. *${item.product.name}*\n   • Option: ${item.option.label} × ${item.quantity}`
    );

    const message = [
      `Assalamu Alaikum *${STORE_CONFIG.brandName}*, I would like to inquire/order:`,
      "",
      ...lines,
      "",
      `*Customer:* ${customerName.trim() || "Walk-in / Online Buyer"}`,
      `*Delivery / Pickup:* ${deliveryCity}`,
      "",
      "Please share current price and availability.",
    ].join("\n");

    const url = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col bg-[#FAF8F5] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E6E0D6] px-6 py-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#141413]">
              Your Order Bag
            </h2>
            <p className="text-xs text-[#6B665E]">
              Direct WhatsApp inquiry &amp; order · {STORE_CONFIG.whatsappDisplay}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-[#4A4640] hover:bg-[#EAE4D9]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D5CEC2] p-8 text-center">
              <p className="font-serif text-xl font-semibold text-[#141413]">
                Your bag is empty
              </p>
              <p className="mt-1 text-sm text-[#6B665E]">
                Select CAORLE cashmere, Getzner brocade, PETERSBURG lace, or
                leather palms to build your list.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="flex items-start justify-between gap-3 rounded-xl border border-[#E6E0D6] bg-white p-4"
              >
                <div className="flex-1">
                  <p className="text-[11px] font-semibold text-[#8C6D3F] uppercase">
                    {item.product.brand}
                  </p>
                  <h4 className="font-serif text-base font-semibold text-[#141413]">
                    {item.product.name}
                  </h4>
                  <p className="text-xs text-[#6B665E]">{item.option.label}</p>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <button
                    type="button"
                    onClick={() => onRemove(item.key)}
                    className="text-[#8C857B] hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <div className="flex items-center gap-2 rounded-lg border border-[#E6E0D6] px-2 py-1">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, -1)}
                      className="text-[#4A4640]"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="min-w-4 text-center text-xs font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, 1)}
                      className="text-[#4A4640]"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout */}
        {items.length > 0 && (
          <div className="space-y-3 border-t border-[#E6E0D6] bg-white p-6">
            <input
              type="text"
              placeholder="Your Name (optional)"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full rounded-xl border border-[#DDD6C9] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B4332]"
            />

            <select
              value={deliveryCity}
              onChange={(e) => setDeliveryCity(e.target.value)}
              className="w-full rounded-xl border border-[#DDD6C9] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#1B4332]"
            >
              <option>Kano (Kantin Kwari Pickup)</option>
              <option>Kano City Dispatch</option>
              <option>Abuja (FCT) Waybill</option>
              <option>Lagos Waybill</option>
              <option>Kaduna / Zaria Waybill</option>
              <option>Abeokuta / Ibadan Waybill</option>
              <option>Other Nationwide Waybill</option>
            </select>

            <button
              type="button"
              onClick={handleWhatsAppCheckout}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B4332] py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#143326]"
            >
              <MessageCircle className="h-4 w-4" />
              Request Price &amp; Order via WhatsApp
            </button>

            <a
              href={`tel:${STORE_CONFIG.callNumber}`}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#DDD6C9] py-2.5 text-xs font-semibold text-[#141413] hover:bg-[#FAF8F5]"
            >
              <Phone className="h-3.5 w-3.5" />
              Call Store Directly ({STORE_CONFIG.callDisplay})
            </a>
          </div>
        )}
      </div>
    </div>
  );
}