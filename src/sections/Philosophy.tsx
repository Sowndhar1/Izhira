import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Philosophy: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (textRef.current && imageRef.current && sectionRef.current) {
        gsap.fromTo(
          textRef.current,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
            },
          }
        );

        gsap.fromTo(
          imageRef.current,
          { scale: 0.94, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.4,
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
      id="our-story"
      className="relative bg-[#F7F1E7] py-24 lg:py-36 px-6 sm:px-10 border-b border-[#D8C9B5]/40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column - Large Editorial Typography */}
        <div ref={textRef} className="lg:col-span-6 space-y-8">
          <div className="inline-flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[#667353]" />
            <span className="eyebrow-text">THE IZHIRA PHILOSOPHY</span>
          </div>

          <h2 className="section-heading text-[#283027] uppercase leading-[1.05]">
            ROOTED IN NATURE.
            <br />
            <span className="italic font-light text-[#667353]">REFINED FOR MODERN RITUALS.</span>
          </h2>

          <p className="text-lg sm:text-xl font-sans-izhira font-light text-[#283027]/85 leading-relaxed max-w-xl">
            IZHIRA brings together the simplicity of nature and the refinement of modern self-care, creating thoughtful botanical rituals for everyday life.
          </p>

          <div className="pt-4 grid grid-cols-2 gap-8 border-t border-[#D8C9B5]/60 max-w-lg">
            <div>
              <span className="block font-serif-izhira text-3xl text-[#243824]">100%</span>
              <span className="block text-xs uppercase tracking-widest text-[#667353] mt-1">
                Natural Botanicals
              </span>
            </div>
            <div>
              <span className="block font-serif-izhira text-3xl text-[#243824]">0%</span>
              <span className="block text-xs uppercase tracking-widest text-[#667353] mt-1">
                Synthetic Additives
              </span>
            </div>
          </div>
        </div>

        {/* Right Column - Herb Izhira Image */}
        <div ref={imageRef} className="lg:col-span-6 flex justify-center">
          <div className="relative w-full max-w-md lg:max-w-lg rounded-2xl overflow-hidden shadow-xl border border-[#D8C9B5]">
            <img
              src="/assets/herb-izhira.png"
              alt="IZHIRA Botanical Herb Storytelling"
              className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#243824]/40 via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-6 left-6 right-6 text-[#F7F1E7]">
              <span className="block text-[10px] font-medium tracking-[0.2em] uppercase text-[#EFE1CE]/80">
                RAW INGREDIENT PURITY
              </span>
              <span className="block font-serif-izhira text-lg italic">
                Wild-harvested medicinal herbs
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
