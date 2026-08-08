import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const BotanicalStory: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cardsRef.current) {
        const cards = cardsRef.current.children;
        gsap.fromTo(
          cards,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.2,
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

  const stages = [
    {
      number: '01',
      title: 'SOURCE',
      subtitle: 'ETHICALLY HARVESTED',
      description:
        'Sourced from remote pristine microclimates where rare botanicals thrive in harmony with indigenous soil minerals.',
    },
    {
      number: '02',
      title: 'CRAFT',
      subtitle: 'SLOW COLD EXTRACTION',
      description:
        'Extracted through patient, low-heat artisanal processes that preserve every volatile terpene and active phyto-nutrient.',
    },
    {
      number: '03',
      title: 'RITUAL',
      subtitle: 'MINDFUL ELEVATION',
      description:
        'Formulated as an immersive daily sensory experience that grounds the mind and restores natural radiant balance.',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="botanicals"
      className="bg-[#243824] text-[#F7F1E7] py-14 lg:py-18 px-6 sm:px-10 border-b border-[#283027] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-8 lg:space-y-10">
        {/* Balanced 2-Column Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-[#D8C9B5]/15 pb-6">
          <div className="lg:col-span-7 space-y-2">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#B89A5A]" />
              <span className="eyebrow-text !text-[#B89A5A]">THE BOTANICAL PROCESS</span>
            </div>

            <h2 className="section-heading text-[#F7F1E7] uppercase">
              FROM EARTH <span className="italic font-light text-[#EFE1CE]">TO RITUAL.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base font-sans-izhira font-light text-[#EFE1CE]/80 leading-relaxed">
              Every IZHIRA formulation undergoes a patient, three-stage cold extraction process designed to preserve the living intelligence of rare botanicals.
            </p>
          </div>
        </div>

        {/* 3 Stages Cards Sequence */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {stages.map((stage) => (
            <div
              key={stage.number}
              className="relative bg-[#283027]/70 border border-[#D8C9B5]/20 p-6 sm:p-7 rounded-2xl flex flex-col justify-between hover:border-[#B89A5A]/50 transition-colors duration-500 group"
            >
              {/* Top stage badge */}
              <div className="flex items-center justify-between border-b border-[#D8C9B5]/15 pb-4 mb-4">
                <span className="font-serif-izhira text-3xl font-light text-[#B89A5A] group-hover:scale-110 transition-transform duration-300">
                  {stage.number}
                </span>
                <span className="text-[10px] tracking-[0.25em] uppercase text-[#EFE1CE]/70">
                  STAGE {stage.number}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <h3 className="font-serif-izhira text-xl sm:text-2xl tracking-wide uppercase text-[#F7F1E7]">
                  {stage.title}
                </h3>
                <span className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#B89A5A]">
                  {stage.subtitle}
                </span>
                <p className="text-xs sm:text-sm font-sans-izhira font-light text-[#F7F1E7]/80 leading-relaxed pt-1">
                  {stage.description}
                </p>
              </div>

              <div className="w-full h-[1px] bg-[#D8C9B5]/15 group-hover:bg-[#B89A5A]/50 transition-colors duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
