import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Shield, Droplets } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const HairScalpRitual: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cardsRef.current && sectionRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            stagger: 0.25,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hair-care"
      className="bg-[#243824] text-[#F7F1E7] py-24 lg:py-36 px-6 sm:px-10 border-b border-[#283027] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[#B89A5A]" />
            <span className="eyebrow-text !text-[#B89A5A]">HERBAL HAIR & SCALP RITUALS</span>
          </div>

          <h2 className="section-heading text-[#F7F1E7] uppercase">
            PURE BOTANICAL
            <br />
            <span className="italic font-light text-[#EFE1CE]">SCALP NOURISHMENT.</span>
          </h2>

          <p className="text-lg font-sans-izhira font-light text-[#F7F1E7]/80 max-w-xl leading-relaxed">
            Formulated with wild-harvested botanical extracts to strengthen root vitality, soothe sensitive scalps, and restore natural hair shine.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
          {/* Card 1: Shampoo */}
          <div className="bg-[#283027]/80 border border-[#D8C9B5]/20 rounded-3xl p-8 sm:p-10 flex flex-col justify-between hover:border-[#B89A5A]/60 transition-all duration-500 group">
            <div className="bg-[#EFE1CE] rounded-2xl p-8 mb-8 flex justify-center items-center min-h-[320px] relative overflow-hidden">
              <span className="absolute top-4 left-4 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#243824] bg-[#F7F1E7] px-3 py-1 rounded-full border border-[#D8C9B5]">
                DAILY BOTANICAL CARE
              </span>

              <img
                src="/assets/shampoo.png"
                alt="IZHIRA Botanical Shampoo"
                className="w-full h-auto object-contain max-h-[260px] drop-shadow-xl group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-semibold tracking-[0.2em] text-[#B89A5A] uppercase block mb-1">
                    NOURISHING SHAMPOO NO. 03
                  </span>
                  <h3 className="font-serif-izhira text-2xl text-[#F7F1E7] uppercase">
                    IZHIRA BOTANICAL SHAMPOO
                  </h3>
                </div>
                <span className="font-serif-izhira text-xl text-[#B89A5A]">₹ —</span>
              </div>

              <p className="text-sm font-sans-izhira font-light text-[#F7F1E7]/80 leading-relaxed">
                Gentle plant-derived cleansing formula infused with rosemary leaf distillate and organic oat proteins.
              </p>

              <div className="pt-4 flex items-center gap-6 text-xs text-[#EFE1CE]/80 border-t border-[#D8C9B5]/15">
                <div className="flex items-center gap-2">
                  <Droplets size={14} className="text-[#B89A5A]" />
                  <span>Sulfate-Free</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield size={14} className="text-[#B89A5A]" />
                  <span>Scalp Safe</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Medic Shampoo */}
          <div className="bg-[#283027]/80 border border-[#D8C9B5]/20 rounded-3xl p-8 sm:p-10 flex flex-col justify-between hover:border-[#B89A5A]/60 transition-all duration-500 group">
            <div className="bg-[#EFE1CE] rounded-2xl p-8 mb-8 flex justify-center items-center min-h-[320px] relative overflow-hidden">
              <span className="absolute top-4 left-4 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#243824] bg-[#F7F1E7] px-3 py-1 rounded-full border border-[#D8C9B5]">
                MEDICINAL INTENSIVE FORMULA
              </span>

              <img
                src="/assets/medic-shampoo.png"
                alt="IZHIRA Medic Botanical Shampoo"
                className="w-full h-auto object-contain max-h-[260px] drop-shadow-xl group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-semibold tracking-[0.2em] text-[#B89A5A] uppercase block mb-1">
                    THERAPEUTIC FORMULA NO. 04
                  </span>
                  <h3 className="font-serif-izhira text-2xl text-[#F7F1E7] uppercase">
                    IZHIRA MEDIC SHAMPOO
                  </h3>
                </div>
                <span className="font-serif-izhira text-xl text-[#B89A5A]">₹ —</span>
              </div>

              <p className="text-sm font-sans-izhira font-light text-[#F7F1E7]/80 leading-relaxed">
                Intensive medicinal scalp therapy enriched with concentrated tea tree, neem root, and wild botanical bio-complex.
              </p>

              <div className="pt-4 flex items-center gap-6 text-xs text-[#EFE1CE]/80 border-t border-[#D8C9B5]/15">
                <div className="flex items-center gap-2">
                  <Sparkles size={14} className="text-[#B89A5A]" />
                  <span>Therapeutic Grade</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield size={14} className="text-[#B89A5A]" />
                  <span>Root Strengthening</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
