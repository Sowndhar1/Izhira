import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface NarrativeState {
  no: string;
  code: string;
  title: string;
  heading: string;
  body: string;
  metadata: string;
  image: string;
}

const narrativeStates: NarrativeState[] = [
  {
    no: '01',
    code: '01 / 05',
    title: 'ORIGIN',
    heading: 'BORN FROM WILD MOUNTAIN FLORA.',
    body: 'Deep within unblemished high-altitude sanctuaries, indigenous botanicals absorb rich mineral deposits and clean alpine snowmelt, synthesizing rare active antioxidants.',
    metadata: 'ORIGIN: 2,400M ALPINE MICROCLIMATE',
    image: '/assets/herb-izhira.png',
  },
  {
    no: '02',
    code: '02 / 05',
    title: 'BOTANICALS',
    heading: 'HARVESTED AT PEAK POTENCY.',
    body: 'Hand-picked during brief dawn hours when volatile terpenes reach maximum density. Only wild-harvested herbs possessing intact cellular vitality are selected.',
    metadata: 'SELECTION: 100% ETHICAL WILD-CRAFTED',
    image: '/assets/herb-izhira.png',
  },
  {
    no: '03',
    code: '03 / 05',
    title: 'FORMULATION',
    heading: 'SLOW COLD EXTRACTION INTEGRITY.',
    body: 'Extracted without thermal degradation through patient slow-press filtration. Every bioactive drop preserves its natural enzymatic balance and dermal bio-availability.',
    metadata: 'PROCESS: ZERO-HEAT ARTISANAL EXTRACTION',
    image: '/assets/product-2.png',
  },
  {
    no: '04',
    code: '04 / 05',
    title: 'RITUAL',
    heading: 'AN ESSENTIAL DAILY MEDITATION.',
    body: 'Designed as an immersive sensory pause. As the botanical essence warms against skin, natural earthy aromas ground the nervous system and calm the complexion.',
    metadata: 'EXPERIENCE: DEEP DERMAL NOURISHMENT',
    image: '/assets/product-1.png',
  },
  {
    no: '05',
    code: '05 / 05',
    title: 'APPLICATION',
    heading: 'REFINED BOTANICAL PERFECTION.',
    body: 'Dispense golden drops into warm palms. Gently press onto face and neck with upward rhythmic motions to restore natural radiance and lasting skin vitality.',
    metadata: 'RESULT: LUMINOUS SATIN FINISH',
    image: '/assets/product-1.png',
  },
];

export const ProductDetailsSticky: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const outerSectionRef = useRef<HTMLDivElement>(null);
  const stickyViewportRef = useRef<HTMLDivElement>(null);
  const visualWrapperRef = useRef<HTMLDivElement>(null);
  const contentWrapperRef = useRef<HTMLDivElement>(null);
  const activeStepRef = useRef(0);

  useEffect(() => {
    activeStepRef.current = activeStep;
  }, [activeStep]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isDesktop = window.innerWidth >= 1024;

      if (!isDesktop || prefersReducedMotion || !outerSectionRef.current || !stickyViewportRef.current) {
        return;
      }

      const totalStates = narrativeStates.length;

      // Master GSAP ScrollTrigger controlling 500vh scroll height
      ScrollTrigger.create({
        trigger: outerSectionRef.current,
        start: 'top top',
        end: '+=400%', // 500vh total scroll space
        pin: stickyViewportRef.current,
        scrub: 0.5,
        onUpdate: (self) => {
          const rawProgress = self.progress;
          // Determine step index from 0 to 4 based on 20% thresholds
          const nextStepIndex = Math.min(
            totalStates - 1,
            Math.floor(rawProgress * totalStates)
          );

          if (nextStepIndex !== activeStepRef.current) {
            activeStepRef.current = nextStepIndex;
            setActiveStep(nextStepIndex);

            // Synchronized Master Transition Timeline
            const tl = gsap.timeline({ defaults: { ease: 'power2.inOut', duration: 0.45 } });

            // 1. LEFT VISUAL TRANSITION
            if (visualWrapperRef.current) {
              tl.to(
                visualWrapperRef.current,
                { opacity: 0, scale: 1.04, y: -30 },
                0
              ).to(
                visualWrapperRef.current,
                { opacity: 1, scale: 1, y: 0, clearProps: 'transform' },
                0.25
              );
            }

            // 2. RIGHT EDITORIAL CONTENT TRANSITION (Simultaneous)
            if (contentWrapperRef.current) {
              tl.to(
                contentWrapperRef.current,
                { opacity: 0, y: -35 },
                0
              ).to(
                contentWrapperRef.current,
                { opacity: 1, y: 0 },
                0.25
              );
            }
          }
        },
      });
    }, outerSectionRef);

    return () => ctx.revert();
  }, []);

  const currentState = narrativeStates[activeStep];

  return (
    <section
      ref={outerSectionRef}
      id="details"
      className="relative bg-[#F7F1E7] border-b border-[#D8C9B5] lg:h-[500vh]"
    >
      {/* 100vh Sticky Viewport for Desktop / Fluid layout for Mobile */}
      <div
        ref={stickyViewportRef}
        className="w-full lg:h-screen flex flex-col justify-between py-12 px-6 sm:px-12 lg:px-20 max-w-7xl mx-auto overflow-hidden"
      >
        {/* Top Editorial Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#D8C9B5]/60 pb-6 gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#667353]" />
              <span className="eyebrow-text">THE IZHIRA NARRATIVE</span>
            </div>
            <h2 className="section-heading text-[#283027] uppercase">
              FROM NATURE <span className="italic font-light text-[#667353]">TO RITUAL.</span>
            </h2>
          </div>

          <div className="text-right">
            <span className="font-serif-izhira text-2xl text-[#243824] tracking-widest">
              {currentState.code}
            </span>
          </div>
        </div>

        {/* Center Editorial Composition: 50/50 Desktop Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center my-auto py-8">
          
          {/* LEFT VISUAL LAYER (Editorial Photography Frame) */}
          <div className="lg:col-span-6 flex justify-center items-center">
            <div
              ref={visualWrapperRef}
              className="relative w-full max-w-md lg:max-w-lg aspect-[4/5] overflow-hidden rounded-2xl border border-[#D8C9B5] bg-[#EFE1CE] flex items-center justify-center p-6 transition-all duration-300"
            >
              <img
                src={currentState.image}
                alt={`IZHIRA Editorial Visual - ${currentState.title}`}
                className="w-full h-full object-contain max-h-[460px] drop-shadow-xl select-none"
              />

              <div className="absolute bottom-4 left-6 right-6 flex justify-between items-center text-[10px] tracking-[0.25em] text-[#667353] uppercase border-t border-[#D8C9B5]/40 pt-3">
                <span>STATE {currentState.no}</span>
                <span>{currentState.title}</span>
              </div>
            </div>
          </div>

          {/* RIGHT EDITORIAL CONTENT LAYER */}
          <div
            ref={contentWrapperRef}
            className="lg:col-span-6 space-y-8 flex flex-col justify-center"
          >
            <div className="space-y-3">
              <span className="text-xs font-semibold tracking-[0.25em] text-[#667353] uppercase block">
                {currentState.title}
              </span>
              <h3 className="font-serif-izhira text-3xl sm:text-5xl font-normal text-[#283027] uppercase leading-[1.08]">
                {currentState.heading}
              </h3>
            </div>

            <p className="text-lg font-sans-izhira font-light text-[#283027]/85 leading-relaxed max-w-lg">
              {currentState.body}
            </p>

            <div className="pt-4 border-t border-[#D8C9B5]/60">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#243824] uppercase block">
                {currentState.metadata}
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Minimal Story Progress Indicator */}
        <div className="border-t border-[#D8C9B5]/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-6 sm:space-x-10 text-xs font-semibold tracking-[0.2em]">
            {narrativeStates.map((state, idx) => {
              const isActive = activeStep === idx;
              return (
                <div
                  key={state.no}
                  className={`flex items-center gap-2 transition-all duration-500 ${
                    isActive ? 'text-[#243824] font-bold scale-105' : 'text-[#667353]/50'
                  }`}
                >
                  <span>{state.no}</span>
                  <span
                    className={`inline-block h-[2px] transition-all duration-500 ${
                      isActive ? 'w-10 bg-[#243824]' : 'w-5 bg-[#D8C9B5]'
                    }`}
                  />
                </div>
              );
            })}
          </div>

          <span className="text-[10px] tracking-[0.25em] text-[#667353] uppercase font-light">
            SCROLL TO EXPLORE NARRATIVE
          </span>
        </div>
      </div>
    </section>
  );
};
