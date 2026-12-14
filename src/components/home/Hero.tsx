"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ButtonLink } from "@/components/ui/Button";
import { SpiceParticles } from "./SpiceParticles";
import { site } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HERO_JAR = "/images/jars/dried-fried-prawns.webp"; // 409×589 cut-out

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from("[data-hero-bg]", { scale: 1.18, opacity: 0, duration: 2.6, ease: "power2.out" })
          .from("[data-hero-light]", { opacity: 0, duration: 2.2 }, 0.3)
          // Slow entrance for the brand name: letters rise out of a soft blur.
          .from(
            "[data-wordmark] span",
            { yPercent: 40, opacity: 0, filter: "blur(18px)", duration: 2.4, stagger: 0.12 },
            0.4,
          )
          .from("[data-hero-jar]", { y: 80, opacity: 0, duration: 2, ease: "power3.out" }, 0.7)
          .from("[data-hero-reflection]", { opacity: 0, duration: 1.6 }, 1.4)
          .from("[data-hero-line]", { yPercent: 110, duration: 1.4, stagger: 0.14 }, 1.1)
          .from("[data-hero-fade]", { y: 18, opacity: 0, duration: 1.2, stagger: 0.12 }, 1.6);

        // Gentle hover-float on the jar once it has landed.
        gsap.to("[data-hero-jar-inner]", {
          y: -10, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 2.6,
        });

        // Scroll: jar drifts up and scales slightly; copy and wordmark separate in depth.
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-hero-jar]", { yPercent: -18, scale: 1.06, ease: "none", scrollTrigger: st });
        gsap.to("[data-wordmark]", { yPercent: 30, ease: "none", scrollTrigger: st });
        gsap.to("[data-hero-copy]", { yPercent: -25, opacity: 0, ease: "none", scrollTrigger: st });
        gsap.to("[data-hero-bg]", { yPercent: 12, ease: "none", scrollTrigger: st });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="grain relative isolate h-[100svh] min-h-[680px] overflow-hidden bg-ink"
    >
      {/* Backdrop: the brochure's styled collection shot, defocused into warm bokeh */}
      <div data-hero-bg className="absolute inset-0 -z-20">
        <Image
          src="/images/scenes/collection.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          className="scale-110 object-cover opacity-45 blur-[22px] saturate-[0.85]"
        />
      </div>

      {/* Lighting: deep navy falloff, a warm key light behind the jar, and a floor */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_70%_40%,transparent_0%,rgba(2,6,30,0.55)_45%,#02061e_85%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent lg:via-ink/40" />
        <div
          data-hero-light
          className="absolute left-1/2 top-[8%] h-[80vmin] w-[80vmin] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(228,207,150,0.32)_0%,rgba(201,169,97,0.12)_35%,transparent_68%)] lg:left-[68%]"
        />
        <div className="absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-ink via-ink/85 to-transparent" />
      </div>

      {/* Giant wordmark behind the jar */}
      <p
        data-wordmark
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[34%] -z-10 select-none whitespace-nowrap text-center font-display leading-none tracking-[-0.02em] text-[30vw] sm:top-auto sm:bottom-[16%] lg:bottom-[5%] lg:left-[44%] lg:text-left lg:text-[16vw]"
      >
        {"Al-Bahr".split("").map((c, i) => (
          <span key={i} className="text-gold-sheen inline-block opacity-[0.22]">
            {c}
          </span>
        ))}
      </p>

      <SpiceParticles />

      {/* Hero jar */}
      <div
        data-hero-jar
        className="absolute left-1/2 top-[11%] w-[min(44vw,190px)] -translate-x-1/2 sm:top-[13%] sm:w-[260px] lg:left-[68%] lg:top-[15%] lg:w-[min(27vw,400px)]"
      >
        <div data-hero-jar-inner className="relative">
          <Image
            src={HERO_JAR}
            alt="Al-Bahr Dried Fried Prawns jar with a gold lid and navy seal"
            width={409}
            height={589}
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 27vw, 300px"
            className="relative z-10 h-auto w-full drop-shadow-[0_40px_60px_rgba(0,0,0,0.65)]"
          />
          {/* Directional shading: the studio photo is evenly lit, so key it from the upper right */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              WebkitMaskImage: `url(${HERO_JAR})`,
              maskImage: `url(${HERO_JAR})`,
              WebkitMaskSize: "100% 100%",
              maskSize: "100% 100%",
              background:
                "linear-gradient(98deg, rgba(2,6,30,0.62) 0%, rgba(2,6,30,0.18) 34%, rgba(255,236,190,0.06) 62%, rgba(2,6,30,0.4) 100%), linear-gradient(to bottom, rgba(255,236,190,0.05) 0%, transparent 45%, rgba(2,6,30,0.5) 100%)",
            }}
          />
        </div>
        {/* Reflection on a dark lacquered surface */}
        <div data-hero-reflection aria-hidden className="relative -mt-px hidden h-[38%] overflow-hidden opacity-25 sm:block">
          <Image
            src={HERO_JAR}
            alt=""
            width={409}
            height={589}
            sizes="(min-width: 1024px) 27vw, 300px"
            className="h-auto w-full -scale-y-100 [mask-image:linear-gradient(to_bottom,black,transparent_55%)]"
          />
        </div>
      </div>

      {/* Copy */}
      <div
        data-hero-copy
        className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-10 sm:px-8 sm:pb-28 lg:justify-center lg:px-12 lg:pb-0"
      >
        <div className="max-w-[46rem]">
          <p data-hero-fade className="eyebrow mb-5 flex items-center gap-4 text-[0.6rem] text-gold sm:mb-6 sm:text-[0.6875rem]">
            <span className="hidden h-px w-10 bg-gold/60 sm:block" />
            {site.descriptor}
          </p>
          <h1
            id="hero-title"
            className="font-display text-[clamp(2.5rem,5.4vw,5.25rem)] font-normal leading-[1.02] tracking-[-0.015em] text-ivory"
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block">A Little Tradition.</span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block italic text-champagne">
                A Lot of Flavour.
              </span>
            </span>
          </h1>
          <p data-hero-fade className="mt-5 max-w-[26rem] text-[0.95rem] sm:mt-7 sm:text-[0.98rem] leading-relaxed text-ivory/70">
            Discover authentic South Indian flavours, thoughtfully prepared for the moments that matter.
          </p>
          <div data-hero-fade className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <ButtonLink href="/#collection">Explore Collection</ButtonLink>
            <ButtonLink href="/#story" variant="ghost">
              Discover Al-Bahr
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* Footer rail: provenance + scroll cue */}
      <div className="absolute inset-x-0 bottom-0 mx-auto hidden max-w-[1440px] items-end justify-between px-12 pb-8 lg:flex">
        <p data-hero-fade className="font-tamil text-sm text-champagne/60">
          {site.tamilName} <span className="mx-3 text-gold/40">·</span>
          <span className="font-sans text-xs tracking-[0.2em] uppercase text-ivory/45">Trichy, Tamil Nadu</span>
        </p>
        <a data-hero-fade href="#philosophy" className="group flex flex-col items-center gap-3 text-ivory/50 hover:text-champagne">
          <span className="eyebrow text-[0.625rem]">Scroll</span>
          <span className="relative block h-14 w-px overflow-hidden bg-ivory/15">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.4s_cubic-bezier(.22,1,.36,1)_infinite] bg-gold" />
          </span>
        </a>
        <p data-hero-fade className="eyebrow text-[0.625rem] text-ivory/45">Just sprinkle. Mix. Enjoy.</p>
      </div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}
