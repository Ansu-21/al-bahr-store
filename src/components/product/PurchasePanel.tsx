"use client";

import { useState } from "react";
import type { Product } from "@/data/products";
import { PendingTag } from "./PendingTag";

const inr = (paise: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(paise / 100);

/** Size + quantity + add to bag. Disabled, and says why, until Al-Bahr supplies prices and stock. */
export function PurchasePanel({ product }: { product: Product }) {
  const [sizeIndex, setSizeIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const size = product.sizes[sizeIndex];
  const maxQty = size ? Math.max(0, Math.min(size.stock, 20)) : 0;
  const purchasable = !!size && size.stock > 0;

  return (
    <div className="mt-10 max-w-[30rem]">
      <fieldset>
        <legend className="eyebrow text-[0.625rem] text-ivory/50">Size</legend>
        {product.sizes.length ? (
          <div className="mt-3 flex flex-wrap gap-3">
            {product.sizes.map((s, i) => (
              <label
                key={s.label}
                className={`cursor-pointer border px-4 py-3 transition-colors ${
                  i === sizeIndex ? "border-champagne bg-champagne/5" : "border-ivory/15 hover:border-ivory/40"
                } ${s.stock === 0 ? "opacity-40" : ""}`}
              >
                <input type="radio" name="size" className="sr-only" checked={i === sizeIndex} onChange={() => { setSizeIndex(i); setQty(1); }} />
                <span className="block text-xs text-ivory/60">{s.label}</span>
                <span className="block text-lg tabular-nums text-ivory">{inr(s.priceInPaise)}</span>
              </label>
            ))}
          </div>
        ) : (
          <div className="mt-3"><PendingTag>Sizes, net weight &amp; price pending</PendingTag></div>
        )}
      </fieldset>

      <div className="mt-8 flex items-stretch gap-3">
        <div className="flex items-center border border-ivory/20" aria-label="Quantity">
          <button type="button" className="px-4 py-3 text-ivory/70 hover:text-champagne disabled:opacity-30" disabled={!purchasable || qty <= 1} onClick={() => setQty((q) => q - 1)} aria-label="Decrease quantity">−</button>
          <output className="w-8 text-center tabular-nums text-ivory" aria-live="polite">{qty}</output>
          <button type="button" className="px-4 py-3 text-ivory/70 hover:text-champagne disabled:opacity-30" disabled={!purchasable || qty >= maxQty} onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">+</button>
        </div>
        <button
          type="button"
          disabled={!purchasable}
          className="flex-1 bg-gold px-6 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.22em] text-ink transition-colors duration-500 hover:bg-champagne disabled:cursor-not-allowed disabled:bg-gold/30 disabled:text-ink/60"
        >
          {purchasable ? `Add to bag · ${inr(size.priceInPaise * qty)}` : "Add to bag"}
        </button>
      </div>
      <p className="mt-4 text-sm text-ivory/50">
        {purchasable ? `${size.stock} in stock` : "Ordering opens once price and stock are set."}
      </p>
    </div>
  );
}
