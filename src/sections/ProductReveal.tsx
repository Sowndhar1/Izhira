import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles, Leaf } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const ProductReveal: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const parallaxImgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (sectionRef.current && parallaxImgRef.current) {
        // Product subtle parallax
        gsap.to(parallaxImgRef.current, {
          y: -50,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });

        // Content reveal
        if (contentRef.current) {
          gsap.fromTo(
            contentRef.current,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.2,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 65%',
              },
            }
          );
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="product-reveal"
      className="bg-[#F7F1E7] py-24 lg:py-36 px-6 sm:px-10 border-b border-[#D8C9B5]/40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column - Product Image (45-55% viewport width) */}
        <div className="lg:col-span-6 flex justify-center order-2 lg:order-1">
          <div
            ref={parallaxImgRef}
            className="relative w-full max-w-md lg:max-w-xl flex justify-center py-6"
          >
            <div className="absolute inset-0 bg-[#EFE1CE]/60 rounded-full blur-3xl -z-10" />

            <img
              src="/assets/product-1.png"
              alt="IZHIRA Flagship Botanical Elixir Product Reveal"
              className="w-full h-auto object-contain max-h-[550px] drop-shadow-xl"
              loading="lazy"
            />
          </div>
        </div>

        {/* Right Column - Product Presentation */}
        <div ref={contentRef} className="lg:col-span-6 space-y-8 order-1 lg:order-2">
          <div className="inline-flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[#667353]" />
            <span className="eyebrow-text">THE SIGNATURE RITUAL</span>
          </div>

          <h2 className="section-heading text-[#283027] uppercase">
            MEET THE
            <br />
            <span className="italic font-light text-[#667353]">IZHIRA RITUAL.</span>
          </h2>

          <div className="space-y-4">
            <h3 className="font-serif-izhira text-2xl text-[#243824] uppercase tracking-wide">
              HERBAL FORMULATION
            </h3>
            <p className="text-lg font-sans-izhira font-light text-[#283027]/85 leading-relaxed max-w-lg">
              Nature-inspired care, crafted with intention. Every batch is infused with cold-pressed herbal essences that nourish the body and calm the senses.
            </p>
          </div>

          <div className="space-y-4 pt-2 border-t border-[#D8C9B5]">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-full bg-[#EFE1CE] text-[#243824] mt-1">
                <Leaf size={18} strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="font-serif-izhira text-lg text-[#283027]">100% Bio-Active Complex</h4>
                <p className="text-sm font-light text-[#283027]/75">Zero synthetic fillers, phthalates, or parabens.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2 rounded-full bg-[#EFE1CE] text-[#243824] mt-1">
                <Sparkles size={18} strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="font-serif-izhira text-lg text-[#283027]">Artisanal Micro-Batching</h4>
                <p className="text-sm font-light text-[#283027]/75">Freshly extracted botanicals produced in limited runs.</p>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <a
              href="#details"
              className="group inline-flex items-center gap-4 bg-[#243824] text-[#F7F1E7] px-8 py-4 text-xs font-semibold tracking-[0.2em] uppercase rounded-full hover:bg-[#283027] transition-all duration-300 shadow-md"
            >
              <span>DISCOVER THE PRODUCT</span>
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
