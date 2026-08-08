import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const storyTabs = [
  {
    id: 'ingredients',
    label: 'THE INGREDIENTS',
    heading: 'PURE BOTANICAL SYNERGY',
    body: 'Formulated with organic cold-extracted rosehip, soothing chamomile distillate, rare sea buckthorn, and wild rosemary leaf essence. Rich in essential omega fatty acids and plant antioxidants.',
    highlight: '100% Wild Harvested',
  },
  {
    id: 'formulation',
    label: 'THE FORMULATION',
    heading: 'COLD-PRESSED INTEGRITY',
    body: 'Never exposed to high thermal stress. Our proprietary extraction method ensures all cellular nutrients and active volatile enzymes remain unbroken for maximum dermal bio-availability.',
    highlight: 'Micro-Filtered Artisanal Process',
  },
  {
    id: 'ritual',
    label: 'THE RITUAL',
    heading: 'MINDFUL MORNING & EVENING',
    body: 'Transform daily skin maintenance into a grounding sensory meditation. Inhale the earthy botanical aromas while massaging into warm, freshly cleansed skin.',
    highlight: 'Sensory Elevation',
  },
  {
    id: 'experience',
    label: 'THE EXPERIENCE',
    heading: 'VELVETY ABSORPTION',
    body: 'Glides effortfully onto the complexion with a weightless, non-greasy finish. Leaves skin deeply hydrated, calm, and naturally luminous with a subtle satin sheen.',
    highlight: 'Fast Absorbing Finish',
  },
  {
    id: 'how-to-use',
    label: 'HOW TO USE',
    heading: 'APPLICATION RITUAL',
    body: 'Dispense 3 to 5 golden drops onto palms. Warm between hands, press gently onto face, neck, and décolletage in upward circular motions.',
    highlight: 'Daily Essential Application',
  },
];

export const ProductDetailsSticky: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      storyTabs.forEach((_, idx) => {
        const el = document.getElementById(`story-step-${idx}`);
        if (el) {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 50%',
            end: 'bottom 50%',
            onEnter: () => setActiveTab(idx),
            onEnterBack: () => setActiveTab(idx),
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="details"
      className="bg-[#F7F1E7] py-24 lg:py-36 px-6 sm:px-10 border-b border-[#D8C9B5]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="inline-flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[#667353]" />
            <span className="eyebrow-text">DEEP PRODUCT DISCOVERY</span>
          </div>
          <h2 className="section-heading text-[#283027] uppercase mt-2">
            STORY OF THE <span className="italic font-light text-[#667353]">ELIXIR.</span>
          </h2>
        </div>

        {/* Sticky Desktop Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column - Sticky Product Visual */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 flex flex-col items-center justify-center bg-[#EFE1CE] p-8 sm:p-12 rounded-3xl border border-[#D8C9B5]">
            <img
              ref={imageRef}
              src={activeTab % 2 === 0 ? '/assets/product-1.png' : '/assets/product-2.png'}
              alt="IZHIRA Product Detail View"
              className="w-full h-auto object-contain max-h-[460px] drop-shadow-xl transition-all duration-700 transform scale-100"
            />

            <div className="mt-8 text-center border-t border-[#D8C9B5] pt-4 w-full">
              <span className="text-[10px] font-semibold tracking-[0.25em] text-[#667353] uppercase block">
                {storyTabs[activeTab].highlight}
              </span>
              <span className="font-serif-izhira text-lg text-[#283027] italic">
                {storyTabs[activeTab].label}
              </span>
            </div>
          </div>

          {/* Right Column - Scrolling Content Blocks */}
          <div className="lg:col-span-7 space-y-24 lg:space-y-36">
            {storyTabs.map((tab, index) => (
              <div
                key={tab.id}
                id={`story-step-${index}`}
                className={`transition-opacity duration-500 space-y-6 ${
                  activeTab === index ? 'opacity-100' : 'opacity-40'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="font-serif-izhira text-3xl font-light text-[#667353]">
                    0{index + 1}
                  </span>
                  <span className="text-xs font-semibold tracking-[0.25em] text-[#667353] uppercase">
                    {tab.label}
                  </span>
                </div>

                <h3 className="sub-heading text-[#283027] uppercase tracking-wide">
                  {tab.heading}
                </h3>

                <p className="text-lg font-sans-izhira font-light text-[#283027]/90 leading-relaxed max-w-xl">
                  {tab.body}
                </p>

                <div className="w-12 h-[1px] bg-[#667353]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
