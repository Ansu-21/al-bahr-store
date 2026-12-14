"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { products, type Product } from "@/data/products";
import { TiltJar } from "@/components/product/TiltJar";
import { PendingTag } from "@/components/product/PendingTag";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const formatPrice = (paise: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(paise / 100);

function ProductStage({ product, index }: { product: Product; index: number }) {
  const [w, h] = product.jarSize;
  const from = product.sizes.length ? Math.min(...product.sizes.map((s) => s.priceInPaise)) : null;
  const inStock = product.sizes.some((s) => s.stock > 0);
  const purchasable = from !== null && inStock;
  // Staggered heights give the shelf an editorial rhythm instead of a grid of cards.
  const offset = ["xl:mt-0", "xl:mt-40", "xl:mt-16", "xl:mt-0", "xl:mt-40", "xl:mt-16"][index];

  return (
    <article data-stage className={`group relative ${offset}`} style={{ ["--accent" as string]: product.accent }}>
      <Link href={`/products/${product.slug}`} className="block" aria-label={`View ${product.name}`}>
        <div className="relative flex aspect-[4/5] items-end justify-center overflow-hidden">
          {/* Accent light blooms on hover */}
          <div
            aria-hidden
            className="absolute inset-x-[8%] bottom-[6%] top-[14%] rounded-full opacity-25 blur-3xl transition-opacity duration-700 ease-luxe group-hover:opacity-60"
            style={{ background: `radial-gradient(closest-side, var(--accent), transparent)` }}
          />
          {/* Floor line */}
          <div aria-hidden className="absolute inset-x-[10%] bottom-[9%] h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
          <div
            aria-hidden
            className="absolute bottom-[7%] left-1/2 h-6 w-[46%] -translate-x-1/2 rounded-[50%] bg-black/70 blur-md transition-all duration-700 ease-luxe group-hover:w-[40%] group-hover:opacity-60"
          />
          <TiltJar
            src={product.jarImage}
            alt={`${product.name} jar`}
            width={w}
            height={h}
            sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 60vw"
            className="relative mb-[9%] w-[52%] transition-transform duration-700 ease-luxe group-hover:-translate-y-3"
          />
          <span className="absolute left-0 top-0 font-display text-sm italic text-gold/70">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </Link>

      <div className="mt-6 flex items-start justify-between gap-6 border-t border-ivory/10 pt-5">
        <div>
          <p className="eyebrow text-[0.625rem] text-gold/80">{product.category}</p>
          <h3 className="mt-2 font-display text-[1.55rem] leading-tight text-ivory">
            <Link href={`/products/${product.slug}`} className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-700 ease-luxe hover:bg-[length:100%_1px]">
              {product.name}
            </Link>
          </h3>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-ivory/60">
            {from !== null ? (
              <span className="tabular-nums text-champagne">From {formatPrice(from)}</span>
            ) : (
              <PendingTag>Price &amp; sizes pending</PendingTag>
            )}
            {product.photoNeedsReplacing && <PendingTag>Photo to replace</PendingTag>}
          </div>
        </div>
        <button
          type="button"
          disabled={!purchasable}
          title={purchasable ? "Add to bag" : "Available once price and stock are set"}
          className="shrink-0 border border-gold/40 px-3.5 py-2.5 text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-champagne transition-colors duration-500 hover:border-gold hover:bg-gold hover:text-ink disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-champagne"
        >
          + Add
        </button>
      </div>
    </article>
  );
}

export function Collection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-col-title] span", {
          yPercent: 110, duration: 1.3, ease: "expo.out", stagger: 0.08,
          scrollTrigger: { trigger: "[data-col-title]", start: "top 80%" },
        });
        gsap.utils.toArray<HTMLElement>("[data-stage]").forEach((el, i) => {
          gsap.from(el, {
            y: 90, opacity: 0, duration: 1.4, ease: "power3.out", delay: (i % 3) * 0.12,
            scrollTrigger: { trigger: el, start: "top 88%" },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="collection"
      aria-labelledby="collection-title"
      className="grain relative overflow-hidden bg-[radial-gradient(90%_60%_at_50%_0%,#0b1433_0%,#02061e_70%)]"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-8 flex items-center gap-4 text-gold">
              <span className="tabular-nums">02</span>
              <span className="h-px w-10 bg-gold/50" />
              The collection
              <span className="font-tamil text-[0.8rem] normal-case tracking-normal text-gold/70">· எங்கள் தயாரிப்புகள்</span>
            </p>
            <h2
              id="collection-title"
              data-col-title
              className="font-display text-[clamp(2.5rem,5.6vw,5.25rem)] leading-[1.02] tracking-[-0.02em] text-ivory"
            >
              <span className="block overflow-hidden pb-[0.08em]"><span className="block">Six signature</span></span>
              <span className="block overflow-hidden pb-[0.08em]"><span className="block italic text-champagne">flavours.</span></span>
            </h2>
          </div>
          <p className="max-w-[24rem] leading-relaxed text-ivory/60 lg:col-span-4 lg:col-start-9">
            Chutney powders, seafood and pickles. Just sprinkle, mix and enjoy with rice, dosa, chapati or bread.
          </p>
        </div>

        <div className="mt-20 grid gap-x-10 gap-y-20 sm:grid-cols-2 lg:mt-28 lg:gap-x-14 xl:grid-cols-3">
          {products.map((p, i) => (
            <ProductStage key={p.slug} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
