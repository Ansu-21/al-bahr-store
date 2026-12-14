"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Copy from the brochure. Tamil cleaned of PDF glyph-order errors; needs a native proofread.
const pillars = [
  {
    n: "I",
    title: "Authentic taste",
    body: "Recipes rooted in tradition, true to home cooking.",
    ta: "பாரம்பரியத்தில் வேரூன்றிய சமையல் குறிப்புகள், வீட்டுச் சமையலின் உண்மையான சுவை.",
  },
  {
    n: "II",
    title: "Carefully selected",
    body: "Ingredients chosen with care, for depth and balance.",
    ta: "ஆழமும் சமநிலையும் நிறைந்த சுவைக்காக, கவனமாகத் தேர்ந்தெடுக்கப்பட்ட பொருட்கள்.",
  },
  {
    n: "III",
    title: "Ready in a moment",
    body: "Sprinkle over rice, bread or dosa and enjoy.",
    ta: "சாதம், ரொட்டி அல்லது தோசையின் மேல் தூவி சுவைத்து மகிழுங்கள்.",
  },
];

export function BrandIntro() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-intro-word]", {
          yPercent: 110,
          duration: 1.3,
          ease: "expo.out",
          stagger: 0.06,
          scrollTrigger: { trigger: "[data-intro-title]", start: "top 80%" },
        });
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 40,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
          });
        });
        // Layered imagery moves at different depths.
        gsap.to("[data-parallax='slow']", {
          yPercent: -10, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
        gsap.to("[data-parallax='fast']", {
          yPercent: -32, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
        gsap.from("[data-frame]", {
          clipPath: "inset(0 0 100% 0)", duration: 1.8, ease: "expo.inOut",
          scrollTrigger: { trigger: "[data-frame]", start: "top 80%" },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const title = "Tradition, preserved in every jar.".split(" ");

  return (
    <section
      ref={root}
      id="philosophy"
      aria-labelledby="philosophy-title"
      className="relative overflow-hidden bg-ivory text-ink"
    >
      <div className="mx-auto max-w-[1440px] px-5 pb-28 pt-28 sm:px-8 lg:px-12 lg:pb-40 lg:pt-40">
        {/* Header row */}
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-8 flex items-center gap-4 text-gold-deep">
              <span className="tabular-nums">01</span>
              <span className="h-px w-10 bg-gold-deep/50" />
              Our philosophy
              <span className="font-tamil text-[0.8rem] normal-case tracking-normal text-gold-deep/80">· எங்களைப் பற்றி</span>
            </p>
            <h2
              id="philosophy-title"
              data-intro-title
              className="font-display text-[clamp(2.5rem,5.6vw,5.25rem)] leading-[1.02] tracking-[-0.02em]"
            >
              {title.map((w, i) => (
                <span key={i} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
                  <span data-intro-word className={`inline-block ${i >= 2 ? "italic text-navy-700" : ""}`}>
                    {w}&nbsp;
                  </span>
                </span>
              ))}
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-24" data-reveal>
            <p className="text-[1.05rem] leading-[1.75] text-ink/75">
              Al Bahr brings bold, honest South Indian flavour to your table in a single sprinkle. Crafted for busy
              kitchens and generous gatherings alike.
            </p>
            <p lang="ta" className="mt-6 font-tamil text-[0.95rem] leading-[1.9] text-ink/60">
              அல்பஹ்ர், குறைந்த நேரத்தில் உண்மையான, தனித்துவமான சுவைகளை விரும்புபவர்களுக்காக உருவாக்கப்பட்டது.
            </p>
          </div>
        </div>

        {/* Layered imagery */}
        <div className="relative mt-20 grid grid-cols-12 lg:mt-28">
          <div data-frame className="relative col-span-12 aspect-[746/527] overflow-hidden md:col-span-8 lg:col-span-7">
            <div data-parallax="slow" className="absolute -inset-y-[8%] inset-x-0">
              <Image
                src="/images/scenes/collection.webp"
                alt="The Al-Bahr range of chutney powders and pickles arranged with spices, dates and brass vessels"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="pointer-events-none absolute -bottom-10 right-[4%] hidden w-[34%] md:block lg:right-[8%] lg:w-[30%]">
            <div className="absolute -inset-4 translate-x-6 translate-y-6 border border-gold/50" />
            <div data-parallax="fast" className="relative aspect-[4/5] overflow-hidden bg-ink shadow-[0_30px_80px_-20px_rgba(2,6,30,0.5)]">
              <Image
                src="/images/scenes/dried-fried-chicken-chutney-powder.webp"
                alt="Al-Bahr Dried Fried Chicken Chutney Powder jar styled with dried chillies and curry leaves"
                fill
                sizes="30vw"
                className="object-cover object-[50%_55%]"
              />
            </div>
          </div>
          <p className="eyebrow col-span-12 mt-5 text-ink/45 md:col-span-6">
            The collection — six signature products
          </p>
        </div>

        {/* Pillars */}
        <ol className="mt-28 grid border-t border-ink/15 md:grid-cols-3 lg:mt-36">
          {pillars.map((p) => (
            <li
              key={p.n}
              data-reveal
              className="border-b border-ink/15 py-10 md:border-b-0 md:border-r md:px-8 md:last:border-r-0 md:first:pl-0"
            >
              <span className="font-display text-sm italic text-gold-deep">{p.n}</span>
              <h3 className="mt-4 font-display text-[1.75rem] leading-tight">{p.title}</h3>
              <p className="mt-4 max-w-[22rem] leading-relaxed text-ink/70">{p.body}</p>
              <p lang="ta" className="mt-4 max-w-[22rem] font-tamil text-[0.9rem] leading-[1.85] text-gold-deep">
                {p.ta}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
