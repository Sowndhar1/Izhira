import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Leaf, Sparkles, Flame, ShieldAlert, Award } from 'lucide-react';

const storyTabs = [
  {
    id: 'ingredients',
    label: 'INGREDIENTS',
    heading: 'PURE BOTANICAL SYNERGY',
    body: 'Formulated with organic cold-extracted rosehip, soothing chamomile distillate, rare sea buckthorn, and wild rosemary leaf essence. Rich in essential omega fatty acids and plant antioxidants.',
    highlight: '100% Wild Harvested',
    icon: <Leaf size={20} className="text-[#667353]" />,
  },
  {
    id: 'formulation',
    label: 'FORMULATION',
    heading: 'COLD-PRESSED INTEGRITY',
    body: 'Never exposed to high thermal stress. Our proprietary extraction method ensures all cellular nutrients and active volatile enzymes remain unbroken for maximum dermal bio-availability.',
    highlight: 'Micro-Filtered Process',
    icon: <Sparkles size={20} className="text-[#667353]" />,
  },
  {
    id: 'ritual',
    label: 'RITUAL',
    heading: 'MINDFUL APPLICATION',
    body: 'Transform daily skin maintenance into a grounding sensory meditation. Inhale the earthy botanical aromas while massaging into warm, freshly cleansed skin.',
    highlight: 'Sensory Elevation',
    icon: <Flame size={20} className="text-[#667353]" />,
  },
  {
    id: 'experience',
    label: 'EXPERIENCE',
    heading: 'VELVETY ABSORPTION',
    body: 'Glides effortfully onto the complexion with a weightless, non-greasy finish. Leaves skin deeply hydrated, calm, and naturally luminous with a subtle satin sheen.',
    highlight: 'Fast Absorbing Finish',
    icon: <Award size={20} className="text-[#667353]" />,
  },
  {
    id: 'how-to-use',
    label: 'APPLICATION',
    heading: 'HOW TO APPLY',
    body: 'Dispense 3 to 5 golden drops onto palms. Warm between hands, press gently onto face, neck, and décolletage in upward circular motions.',
    highlight: 'Daily Essential Use',
    icon: <ShieldAlert size={20} className="text-[#667353]" />,
  },
];

export const ProductDetailsSticky: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageFrameRef = useRef<HTMLDivElement>(null);

  // Trigger smooth GSAP transitions on tab change
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate content card
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
      );

      // Animate product image highlight
      gsap.fromTo(
        imageFrameRef.current,
        { scale: 0.96, rotate: -2 },
        { scale: 1.0, rotate: 0, duration: 0.8, ease: 'back.out(1.2)' }
      );
    });

    return () => ctx.revert();
  }, [activeTab]);

  return (
    <section
      id="details"
      className="bg-[#F7F1E7] py-24 px-6 sm:px-10 border-b border-[#D8C9B5] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div>
          <div className="inline-flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[#667353]" />
            <span className="eyebrow-text">INTERACTIVE DISCOVERY</span>
          </div>
          <h2 className="section-heading text-[#283027] uppercase mt-2">
            STORY OF THE <span className="italic font-light text-[#667353]">ELIXIR.</span>
          </h2>
        </div>

        {/* Interactive Explorer Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch min-h-[580px]">
          
          {/* Left Side - Visual Product Card */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#EFE1CE] p-8 sm:p-12 rounded-3xl border border-[#D8C9B5] relative">
            <div className="absolute top-6 left-6 flex items-center gap-2">
              {storyTabs[activeTab].icon}
              <span className="text-[10px] font-semibold tracking-[0.25em] text-[#667353] uppercase">
                {storyTabs[activeTab].highlight}
              </span>
            </div>

            {/* Product Image Frame */}
            <div ref={imageFrameRef} className="flex-1 flex items-center justify-center py-8">
              <img
                src={activeTab % 2 === 0 ? '/assets/product-1.png' : '/assets/product-2.png'}
                alt="IZHIRA Formulation Product Detail"
                className="w-full h-auto object-contain max-h-[380px] drop-shadow-2xl select-none"
              />
            </div>

            <div className="border-t border-[#D8C9B5] pt-4 text-center">
              <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#667353]">
                IZHIRA FORMULATION SERIES
              </span>
            </div>
          </div>

          {/* Right Side - Interactive Navigation & Content Deck */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#EFE1CE]/40 border border-[#D8C9B5]/60 p-8 sm:p-12 rounded-3xl">
            {/* Custom Tab Bar */}
            <div className="flex flex-wrap gap-2 pb-6 border-b border-[#D8C9B5]/60">
              {storyTabs.map((tab, idx) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(idx)}
                  className={`px-5 py-2.5 text-xs font-semibold tracking-[0.18em] uppercase rounded-full border transition-all duration-300 ${
                    activeTab === idx
                      ? 'bg-[#243824] text-[#F7F1E7] border-[#243824] shadow-sm'
                      : 'bg-transparent text-[#283027] border-[#D8C9B5] hover:border-[#667353] hover:text-[#243824]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Selected Tab Content Container */}
            <div ref={contentRef} className="flex-1 flex flex-col justify-center py-8 space-y-6">
              <div className="flex items-center gap-3">
                <span className="font-serif-izhira text-3xl font-light text-[#667353]">
                  0{activeTab + 1}
                </span>
                <span className="text-xs font-semibold tracking-[0.25em] text-[#667353] uppercase">
                  {storyTabs[activeTab].label}
                </span>
              </div>

              <h3 className="sub-heading text-[#283027] uppercase tracking-wide">
                {storyTabs[activeTab].heading}
              </h3>

              <p className="text-base sm:text-lg font-sans-izhira font-light text-[#283027]/90 leading-relaxed max-w-xl">
                {storyTabs[activeTab].body}
              </p>
            </div>

            {/* Bottom info section */}
            <div className="border-t border-[#D8C9B5]/60 pt-6 flex justify-between items-center text-xs tracking-widest text-[#667353]">
              <span>AUTHENTIC BOTANICAL SCIENCE</span>
              <span>EST. 2026</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
