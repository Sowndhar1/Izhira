import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const FullBleedHerb: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imagePanelRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (sectionRef.current && imagePanelRef.current && textRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });

        tl.fromTo(
          imagePanelRef.current,
          { width: '80%', scale: 1.1 },
          { width: '100%', scale: 1.0, ease: 'none' }
        ).fromTo(
          textRef.current,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, ease: 'power2.out' },
          '-=0.5'
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[80vh] flex items-center justify-center bg-[#EFE1CE] overflow-hidden py-10"
    >
      <div
        ref={imagePanelRef}
        className="relative mx-auto h-full w-full overflow-hidden shadow-2xl transition-all"
      >
        <img
          src="/assets/herb-izhira.png"
          alt="Full Bleed Botanical Herb Visual"
          className="w-full h-full object-cover"
          loading="lazy"
        />

        {/* Overlay Dark Tint */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Text Overlay */}
        <div
          ref={textRef}
          className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 text-[#F7F1E7]"
        >
          <span className="eyebrow-text !text-[#EFE1CE] mb-3 tracking-[0.3em]">
            EXCELLENCE IN HERBAL ARTISANSHIP
          </span>
          <h2 className="font-serif-izhira text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight uppercase max-w-4xl">
            CRAFTED WITH <span className="italic font-light">INTENTION.</span>
          </h2>
        </div>
      </div>
    </section>
  );
};
