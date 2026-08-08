import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const HerbReveal: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const textOverlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (containerRef.current && maskRef.current && imgRef.current && textOverlayRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'center center',
            scrub: 0.8,
          },
        });

        tl.fromTo(
          maskRef.current,
          { width: '75%', borderRadius: '2rem' },
          { width: '100%', borderRadius: '0rem', ease: 'none' }
        )
          .fromTo(
            imgRef.current,
            { scale: 1.15 },
            { scale: 1.0, ease: 'none' },
            '<'
          )
          .fromTo(
            textOverlayRef.current,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, ease: 'power2.out' },
            '-=0.4'
          );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[75vh] flex items-center justify-center bg-[#EFE1CE] py-12 overflow-hidden"
    >
      <div
        ref={maskRef}
        className="relative mx-auto h-[65vh] max-h-[700px] overflow-hidden shadow-2xl transition-all duration-300"
      >
        <img
          ref={imgRef}
          src="/assets/herb-izhira.png"
          alt="Cinematic Botanical Herb Reveal"
          className="w-full h-full object-cover select-none"
          loading="lazy"
        />

        {/* Dark overlay mask for text contrast */}
        <div className="absolute inset-0 bg-black/35" />

        {/* Overlay Cinematic Typography */}
        <div
          ref={textOverlayRef}
          className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 text-[#F7F1E7]"
        >
          <span className="eyebrow-text !text-[#EFE1CE] mb-4 tracking-[0.3em]">
            THE ORIGIN STORY
          </span>
          <h2 className="font-serif-izhira text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight uppercase max-w-4xl leading-none">
            IT BEGINS
            <br />
            <span className="italic font-light">WITH NATURE.</span>
          </h2>
        </div>
      </div>
    </section>
  );
};
