import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/data/products";
import { TiltJar } from "@/components/product/TiltJar";
import { PendingTag } from "@/components/product/PendingTag";
import { PurchasePanel } from "@/components/product/PurchasePanel";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.name} by Al-Bahr. ${product.category} from Trichy, Tamil Nadu.`,
    openGraph: { images: [product.sceneImage] },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const [w, h] = product.jarSize;
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <article style={{ ["--accent" as string]: product.accent }}>
      {/* Cinematic stage */}
      <section className="grain relative isolate overflow-hidden bg-ink pt-18">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div
            className="absolute left-[8%] top-[10%] h-[85vmin] w-[85vmin] rounded-full opacity-40 blur-3xl"
            style={{ background: "radial-gradient(closest-side, var(--accent), transparent)" }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_30%_45%,rgba(228,207,150,0.14),transparent_70%)]" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
        </div>

        <div className="mx-auto grid min-h-[calc(100svh-4.5rem)] max-w-[1440px] items-center gap-12 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="relative flex justify-center lg:col-span-6">
            <TiltJar
              src={product.jarImage}
              alt={`${product.name} jar`}
              width={w}
              height={h}
              preload
              maxTilt={10}
              sizes="(min-width: 1024px) 30vw, 70vw"
              className="group w-[min(46vw,230px)] sm:w-[280px] lg:w-[min(28vw,400px)]"
            />
            <div aria-hidden className="absolute -bottom-4 left-1/2 h-8 w-[40%] -translate-x-1/2 rounded-[50%] bg-black/70 blur-lg" />
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <nav aria-label="Breadcrumb" className="eyebrow text-[0.625rem] text-ivory/45">
              <Link href="/#collection" className="hover:text-champagne">Collection</Link>
              <span className="mx-3 text-gold/50">/</span>
              <span>{product.category}</span>
            </nav>
            <h1 className="mt-6 font-display text-[clamp(2.4rem,4.6vw,4.25rem)] leading-[1.04] tracking-[-0.015em] text-ivory">
              {product.name}
            </h1>
            {product.labelName && product.labelName !== product.name && (
              <p className="mt-3 text-sm text-ivory/50">Jar label reads “{product.labelName}”.</p>
            )}
            <div className="mt-6 max-w-[30rem] leading-relaxed text-ivory/70">
              {product.description ?? <PendingTag>Product description pending</PendingTag>}
            </div>
            <PurchasePanel product={product} />
          </div>
        </div>
      </section>

      {/* Scroll story: ingredients → serving → preparation */}
      <section className="bg-ivory text-ink">
        <div className="mx-auto grid max-w-[1440px] gap-16 px-5 py-28 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-36">
          <div className="lg:col-span-5">
            <p className="eyebrow text-gold-deep">What’s inside</p>
            <h2 className="mt-6 font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-tight">Ingredients &amp; allergens</h2>
          </div>
          <dl className="grid gap-10 lg:col-span-6 lg:col-start-7">
            <div className="border-t border-ink/15 pt-6">
              <dt className="eyebrow text-ink/50">Ingredients</dt>
              <dd className="mt-3 leading-relaxed text-ink/80">
                {product.ingredients ?? <PendingTag tone="light">Ingredients pending, to be copied from the jar label</PendingTag>}
              </dd>
            </div>
            <div className="border-t border-ink/15 pt-6">
              <dt className="eyebrow text-ink/50">Allergens</dt>
              <dd className="mt-3 leading-relaxed text-ink/80">
                {product.allergens ?? <PendingTag tone="light">Allergen information pending</PendingTag>}
              </dd>
            </div>
            <div className="border-t border-ink/15 pt-6">
              <dt className="eyebrow text-ink/50">Net weight</dt>
              <dd className="mt-3 leading-relaxed text-ink/80">
                {product.sizes.length ? product.sizes.map((s) => s.label).join(" · ") : <PendingTag tone="light">Net weight pending</PendingTag>}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-900">
        <div className="mx-auto grid max-w-[1440px] items-center gap-16 px-5 py-28 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-36">
          <div className="relative aspect-[2/1] overflow-hidden lg:col-span-7">
            <Image
              src="/images/scenes/serving-trio.webp"
              alt="Chutney powder served over steamed rice, with parotta and with dosa"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="eyebrow text-gold">Serving suggestions</p>
            <h2 className="mt-6 font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-tight text-ivory">
              Just sprinkle. <span className="italic text-champagne">Mix. Enjoy.</span>
            </h2>
            <ul className="mt-10 divide-y divide-ivory/10 border-y border-ivory/10">
              {product.servingIdeas.map((idea, i) => (
                <li key={idea} className="flex items-baseline gap-5 py-4 text-ivory/80">
                  <span className="font-display text-sm italic text-gold">{String(i + 1).padStart(2, "0")}</span>
                  {idea}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12">
          <h2 className="font-display text-3xl text-ivory">You may also enjoy</h2>
          <ul className="mt-12 grid gap-10 sm:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/products/${r.slug}`} className="group flex items-end gap-6">
                  <Image
                    src={r.jarImage}
                    alt=""
                    width={r.jarSize[0]}
                    height={r.jarSize[1]}
                    sizes="96px"
                    className="h-32 w-auto transition-transform duration-700 ease-luxe group-hover:-translate-y-2 group-hover:-rotate-3"
                  />
                  <span>
                    <span className="eyebrow block text-[0.6rem] text-gold/80">{r.category}</span>
                    <span className="mt-2 block font-display text-xl text-ivory group-hover:text-champagne">{r.name}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
