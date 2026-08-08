import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Leaf, Sparkles, Flame, ShieldAlert, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const storySteps = [
  {
    no: '01',
    id: 'ingredients',
    label: 'INGREDIENTS',
    heading: 'PURE BOTANICAL SYNERGY',
    body: 'Formulated with organic cold-extracted rosehip, soothing chamomile distillate, rare sea buckthorn, and wild rosemary leaf essence. Rich in essential omega fatty acids and plant antioxidants.',
    highlight: '100% Wild Harvested',
    image: '/assets/product-1.png',
    icon: <Leaf size={18} className="text-[#B89A5A]" />,
  },
  {
    no: '02',
    id: 'formulation',
    label: 'FORMULATION',
    heading: 'COLD-PRESSED INTEGRITY',
    body: 'Never exposed to high thermal stress. Our proprietary extraction method ensures all cellular nutrients and active volatile enzymes remain unbroken for maximum dermal bio-availability.',
    highlight: 'Micro-Filtered Artisanal Process',
    image: '/assets/product-2.png',
    icon: <Sparkles size={18} className="text-[#B89A5A]" />,
  },
  {
    no: '03',
    id: 'ritual',
    label: 'RITUAL',
    heading: 'MINDFUL APPLICATION',
    body: 'Transform daily skin maintenance into a grounding sensory meditation. Inhale the earthy botanical aromas while massaging into warm, freshly cleansed skin.',
    highlight: 'Sensory Elevation',
    image: '/assets/product-1.png',
    icon: <Flame size={18} className="text-[#B89A5A]" />,
  },
  {
    no: '04',
    id: 'experience',
    label: 'EXPERIENCE',
    heading: 'VELVETY ABSORPTION',
    body: 'Glides effortfully onto the complexion with a weightless, non-greasy finish. Leaves skin deeply hydrated, calm, and naturally luminous with a subtle satin sheen.',
    highlight: 'Fast Absorbing Finish',
    image: '/assets/product-2.png',
    icon: <Award size={18} className="text-[#B89A5A]" />,
  },
  {
    no: '05',
    id: 'how-to-use',
    label: 'APPLICATION',
    heading: 'HOW TO APPLY',
    body: 'Dispense 3 to 5 golden drops onto palms. Warm between hands, press gently onto face, neck, and décolletage in upward circular motions.',
    highlight: 'Daily Essential Application',
    image: '/assets/product-1.png',
    icon: <ShieldAlert size={18} className="text-[#B89A5A]" />,
  },
];

export const ProductDetailsSticky: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const pinSectionRef = useRef<HTMLDivElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const isDesktop = window.innerWidth >= 1024;
      if (!isDesktop || !pinSectionRef.current || !pinContainerRef.current) return;

      const totalSteps = storySteps.length;

      // GSAP Pinning ScrollTrigger Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinSectionRef.current,
          start: 'top top',
          end: `+=${totalSteps * 90}%`,
          pin: true,
          scrub: 0.6,
          onUpdate: (self) => {
            const index = Math.min(
              totalSteps - 1,
              Math.floor(self.progress * totalSteps)
            );
            setActiveStep(index);

            // Progress bar update
            if (progressLineRef.current) {
              gsap.to(progressLineRef.current, {
                width: `${self.progress * 100}%`,
                duration: 0.1,
                ease: 'none',
              });
            }
          },
        },
      });

      // Subtle simultaneous left & right scaling on scroll progress
      tl.to(leftCardRef.current, {
        scale: 1.02,
        y: -10,
        ease: 'power1.inOut',
      }).to(
        rightCardRef.current,
        {
          scale: 0.99,
          ease: 'power1.inOut',
        },
        '<'
      );
    }, pinSectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={pinSectionRef}
      id="details"
      className="bg-[#F7F1E7] py-16 lg:py-0 lg:min-h-screen flex items-center border-b border-[#D8C9B5] relative overflow-hidden"
    >
      <div
        ref={pinContainerRef}
        className="max-w-7xl mx-auto px-6 sm:px-10 w-full py-12 flex flex-col justify-between space-y-8"
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#667353]" />
              <span className="eyebrow-text">SYNCHRONIZED SCROLL DISCOVERY</span>
            </div>
            <h2 className="section-heading text-[#283027] uppercase mt-1">
              STORY OF THE <span className="italic font-light text-[#667353]">ELIXIR.</span>
            </h2>
          </div>

          {/* Interactive Step Indicator Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
            {storySteps.map((step, idx) => (
              <button
                key={step.id}
                onClick={() => setActiveStep(idx)}
                className={`px-3.5 py-1.5 text-[11px] font-semibold tracking-widest uppercase rounded-full transition-all duration-300 ${
                  activeStep === idx
                    ? 'bg-[#243824] text-[#F7F1E7] shadow-md'
                    : 'bg-[#EFE1CE] text-[#283027]/70 border border-[#D8C9B5]'
                }`}
              >
                {step.no} {step.label}
              </button>
            ))}
          </div>
        </div>

        {/* Pinned Dual-Column Synchronized Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch min-h-[460px]">
          
          {/* Left Column - Product Image & Dynamic Visual Showcase */}
          <div
            ref={leftCardRef}
            className="lg:col-span-5 bg-[#EFE1CE] p-8 sm:p-10 rounded-3xl border border-[#D8C9B5] flex flex-col justify-between relative shadow-lg transition-all duration-500"
          >
            <div className="flex items-center justify-between border-b border-[#D8C9B5]/60 pb-4">
              <div className="flex items-center gap-2">
                {storySteps[activeStep].icon}
                <span className="text-[10px] font-semibold tracking-[0.25em] text-[#667353] uppercase">
                  {storySteps[activeStep].highlight}
                </span>
              </div>
              <span className="font-serif-izhira text-xl text-[#243824] font-medium">
                0{activeStep + 1} / 05
              </span>
            </div>

            {/* Product Image Frame */}
            <div className="flex-1 flex items-center justify-center py-6 relative overflow-hidden">
              <img
                key={storySteps[activeStep].image}
                src={storySteps[activeStep].image}
                alt="IZHIRA Synchronized Botanical Product Visual"
                className="w-full h-auto object-contain max-h-[340px] drop-shadow-2xl transition-all duration-500 animate-in fade-in zoom-in-95"
              />
            </div>

            <div className="border-t border-[#D8C9B5]/60 pt-4 flex justify-between items-center text-[10px] tracking-[0.2em] uppercase text-[#667353]">
              <span>SYNCHRONIZED STEP {storySteps[activeStep].no}</span>
              <span>IZHIRA FORMULATION</span>
            </div>
          </div>

          {/* Right Column - Synchronized Morphing Content */}
          <div
            ref={rightCardRef}
            className="lg:col-span-7 bg-[#243824] text-[#F7F1E7] p-8 sm:p-12 rounded-3xl border border-[#283027] flex flex-col justify-between relative shadow-2xl transition-all duration-500"
          >
            <div className="flex justify-between items-center border-b border-[#D8C9B5]/20 pb-4">
              <span className="text-[10px] font-semibold tracking-[0.25em] text-[#B89A5A] uppercase">
                {storySteps[activeStep].label} FOCUS
              </span>
              <span className="font-serif-izhira text-2xl text-[#B89A5A]">
                {storySteps[activeStep].no}
              </span>
            </div>

            <div className="space-y-6 py-8">
              <h3 className="sub-heading text-[#F7F1E7] uppercase tracking-wide">
                {storySteps[activeStep].heading}
              </h3>

              <p className="text-base sm:text-lg font-sans-izhira font-light text-[#F7F1E7]/85 leading-relaxed">
                {storySteps[activeStep].body}
              </p>
            </div>

            {/* Step Scroll Progress Bar */}
            <div className="space-y-3 pt-4 border-t border-[#D8C9B5]/20">
              <div className="flex justify-between text-[10px] font-semibold tracking-[0.2em] uppercase text-[#EFE1CE]/70">
                <span>SCROLL PROGRESS</span>
                <span>STEP {activeStep + 1} OF 5</span>
              </div>
              <div className="w-full h-1 bg-[#283027] rounded-full overflow-hidden">
                <div
                  ref={progressLineRef}
                  className="h-full bg-[#B89A5A] transition-all duration-300 rounded-full"
                  style={{ width: `${((activeStep + 1) / storySteps.length) * 100}%` }}
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
