import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const productImageRef = useRef<HTMLDivElement>(null);
  const floatingBadgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Initial Entry Animation
      const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1.2 } });

      tl.fromTo(
        headlineRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, delay: 0.2 }
      )
        .fromTo(
          subtextRef.current,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1 },
          '-=0.8'
        )
        .fromTo(
          ctaRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1 },
          '-=0.8'
        )
        .fromTo(
          productImageRef.current,
          { scale: 0.88, opacity: 0, y: 30 },
          { scale: 1, opacity: 1, y: 0, duration: 1.4, ease: 'expo.out' },
          '-=1.2'
        )
        .fromTo(
          floatingBadgeRef.current,
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 1 },
          '-=0.6'
        );

      // Subtle floating idle motion for product
      gsap.to(productImageRef.current, {
        y: -12,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // 2. Scroll Transformation (GSAP ScrollTrigger)
      if (heroRef.current && leftContentRef.current && productImageRef.current) {
        const isDesktop = window.innerWidth >= 1024;
        gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        })
          .to(leftContentRef.current, {
            x: isDesktop ? -80 : 0,
            opacity: 0.3,
            ease: 'none',
          })
          .to(
            productImageRef.current,
            {
              scale: isDesktop ? 1.08 : 1.02,
              y: 40,
              ease: 'none',
            },
            '<'
          );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[100svh] w-full pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center justify-center overflow-hidden bg-[#EFE1CE] border-b border-[#D8C9B5]/40"
    >
      {/* Subtle background ambient highlight */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#F7F1E7]/50 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column - Content */}
        <div ref={leftContentRef} className="lg:col-span-7 flex flex-col justify-center space-y-6 sm:space-y-8">
          <div className="inline-flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[#667353]" />
            <span className="eyebrow-text">NATURE, REFINED.</span>
          </div>

          <h1
            ref={headlineRef}
            className="hero-heading text-[#283027] tracking-tight uppercase"
          >
            BOTANICAL
            <br />
            LUXURY,
            <br />
            <span className="italic font-light text-[#667353]">REIMAGINED.</span>
          </h1>

          <p
            ref={subtextRef}
            className="text-lg sm:text-xl font-sans-izhira font-light text-[#283027]/80 max-w-lg leading-relaxed"
          >
            Thoughtfully crafted rituals, rooted in the purity of nature and refined for modern self-care.
          </p>

          <div ref={ctaRef} className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pt-2">
            <a
              href="#collection"
              className="group inline-flex items-center gap-4 bg-[#243824] text-[#F7F1E7] px-8 py-4 text-xs font-semibold tracking-[0.2em] uppercase rounded-full hover:bg-[#283027] transition-all duration-300 shadow-md hover:shadow-lg"
            >
              <span>EXPLORE THE COLLECTION</span>
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </a>

            <a
              href="#philosophy"
              className="hover-underline-link text-xs font-semibold tracking-[0.2em] text-[#283027] uppercase py-2 px-1 hover:text-[#667353] transition-colors"
            >
              DISCOVER IZHIRA
            </a>
          </div>
        </div>

        {/* Right Column - Floating Flagship Product Visual */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end items-center relative">
          <div ref={productImageRef} className="relative w-full max-w-sm sm:max-w-md lg:max-w-none flex justify-center">
            {/* Soft backdrop glow matching warm luxury theme */}
            <div className="absolute inset-0 bg-radial from-[#F7F1E7] to-transparent opacity-60 rounded-full blur-2xl transform scale-90 -z-10" />

            <img
              src="/assets/product-1.png"
              alt="IZHIRA Flagship Botanical Elixir Product 1"
              className="w-full h-auto object-contain max-h-[580px] drop-shadow-2xl select-none"
              loading="eager"
            />

            {/* Subtle floating detail badge */}
            <div
              ref={floatingBadgeRef}
              className="absolute -bottom-4 right-2 sm:right-6 bg-[#F7F1E7]/90 backdrop-blur-md border border-[#D8C9B5] px-5 py-3 rounded-full text-center shadow-lg"
            >
              <span className="block text-[10px] font-semibold tracking-[0.2em] text-[#667353] uppercase">
                FORMULA NO. 01
              </span>
              <span className="block font-serif-izhira text-sm italic text-[#283027]">
                Pure Organic Botanicals
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
