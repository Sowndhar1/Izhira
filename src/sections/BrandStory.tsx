import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const BrandStory: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (sectionRef.current && titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.3,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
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
      className="bg-[#EFE1CE] py-28 lg:py-40 px-6 sm:px-10 border-b border-[#D8C9B5] text-center"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="inline-flex items-center gap-3">
          <span className="w-8 h-[1px] bg-[#667353]" />
          <span className="eyebrow-text">THE IZHIRA MANIFESTO</span>
          <span className="w-8 h-[1px] bg-[#667353]" />
        </div>

        <h2
          ref={titleRef}
          className="font-serif-izhira text-4xl sm:text-6xl lg:text-7xl font-normal text-[#283027] uppercase leading-[1.05]"
        >
          WE BELIEVE
          <br />
          NATURE IS THE
          <br />
          <span className="italic font-light text-[#667353]">ORIGINAL LUXURY.</span>
        </h2>

        {/* Subtle Brand Name Asset Integration */}
        <div className="pt-8 flex justify-center opacity-85 hover:opacity-100 transition-opacity">
          <img
            src="/assets/izhira-logo-transparent.png"
            alt="IZHIRA Brand Logo Monogram"
            className="h-10 sm:h-14 w-auto object-contain"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};
