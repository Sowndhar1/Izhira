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
    image: '/assets/product-1.png',
    title: 'BOTANICAL ELIXIR NO. 01',
  },
  {
    id: 'formulation',
    label: 'THE FORMULATION',
    heading: 'COLD-PRESSED INTEGRITY',
    body: 'Never exposed to high thermal stress. Our proprietary extraction method ensures all cellular nutrients and active volatile enzymes remain unbroken for maximum dermal bio-availability.',
    highlight: 'Micro-Filtered Artisanal Process',
    image: '/assets/product-2.png',
    title: 'BOTANICAL INFUSION NO. 02',
  },
  {
    id: 'hair-care',
    label: 'HAIR & SCALP CARE',
    heading: 'NATURAL ROOT NOURISHMENT',
    body: 'Infused with organic botanical extracts to purify the hair follicles, restore scalp moisture balance, and promote thick, lustrous hair growth.',
    highlight: 'Therapeutic Scalp Complex',
    image: '/assets/shampoo.png',
    title: 'BOTANICAL SHAMPOO NO. 03',
  },
  {
    id: 'medicinal-therapy',
    label: 'MEDICINAL THERAPY',
    heading: 'INTENSIVE TARGETED CARE',
    body: 'Concentrated medicinal formulation designed to soothe scalp irritation, combat dryness, and protect against environmental stress.',
    highlight: 'Medicinal Botanical Blend',
    image: '/assets/medic-shampoo.png',
    title: 'MEDIC SHAMPOO NO. 04',
  },
  {
    id: 'ritual',
    label: 'THE DAILY RITUAL',
    heading: 'MINDFUL MORNING & EVENING',
    body: 'Transform daily skin and scalp maintenance into a grounding sensory meditation. Inhale the earthy botanical aromas while applying with intention.',
    highlight: 'Sensory Elevation',
    image: '/assets/product-1.png',
    title: 'COMPLETE IZHIRA RITUAL',
  },
];

export const ProductDetailsSticky: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      storyTabs.forEach((_, idx) => {
        const el = document.getElementById(`discovery-step-${idx}`);
        if (el) {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 60%',
            end: 'bottom 40%',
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
      className="bg-[#F7F1E7] py-24 lg:py-36 px-6 sm:px-10 border-b border-[#D8C9B5] relative"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D8C9B5] pb-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#667353]" />
              <span className="eyebrow-text">DEEP PRODUCT DISCOVERY</span>
            </div>
            <h2 className="section-heading text-[#283027] uppercase">
              STORY OF THE <span className="italic font-light text-[#667353]">FORMULATIONS.</span>
            </h2>
          </div>

          {/* Tab Selection Controls for Instant Navigation */}
          <div className="flex flex-wrap gap-2">
            {storyTabs.map((tab, idx) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(idx);
                  const el = document.getElementById(`discovery-step-${idx}`);
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                  activeTab === idx
                    ? 'bg-[#243824] text-[#F7F1E7]'
                    : 'bg-[#EFE1CE] text-[#283027]/70 hover:text-[#283027] border border-[#D8C9B5]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Discovery Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column - Pinned Visual Container */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start bg-[#EFE1CE] p-8 sm:p-12 rounded-3xl border border-[#D8C9B5] shadow-lg flex flex-col items-center justify-center transition-all duration-500">
            <span className="text-[10px] font-semibold tracking-[0.25em] text-[#667353] uppercase block mb-4">
              {storyTabs[activeTab].highlight}
            </span>

            <div className="relative w-full h-[320px] sm:h-[380px] flex items-center justify-center">
              <img
                ref={imageRef}
                key={storyTabs[activeTab].image}
                src={storyTabs[activeTab].image}
                alt={storyTabs[activeTab].title}
                className="max-h-full max-w-full object-contain drop-shadow-xl transition-all duration-500 transform scale-100 animate-in fade-in zoom-in-95"
              />
            </div>

            <div className="mt-6 text-center border-t border-[#D8C9B5] pt-4 w-full">
              <span className="font-serif-izhira text-xl text-[#283027] uppercase block">
                {storyTabs[activeTab].title}
              </span>
              <span className="text-xs font-sans-izhira font-light text-[#667353] block mt-1">
                {storyTabs[activeTab].label}
              </span>
            </div>
          </div>

          {/* Right Column - Scrolling Story Blocks */}
          <div className="lg:col-span-7 space-y-16 lg:space-y-24">
            {storyTabs.map((tab, index) => (
              <div
                key={tab.id}
                id={`discovery-step-${index}`}
                onClick={() => setActiveTab(index)}
                className={`p-8 rounded-3xl border transition-all duration-500 cursor-pointer ${
                  activeTab === index
                    ? 'bg-[#EFE1CE]/80 border-[#667353] shadow-md opacity-100 scale-100'
                    : 'bg-transparent border-[#D8C9B5]/40 opacity-50 hover:opacity-80'
                }`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="font-serif-izhira text-3xl font-light text-[#667353]">
                    0{index + 1}
                  </span>
                  <span className="text-xs font-semibold tracking-[0.25em] text-[#667353] uppercase">
                    {tab.label}
                  </span>
                </div>

                <h3 className="sub-heading text-[#283027] uppercase tracking-wide mb-3">
                  {tab.heading}
                </h3>

                <p className="text-lg font-sans-izhira font-light text-[#283027]/90 leading-relaxed mb-6">
                  {tab.body}
                </p>

                <div className="flex items-center justify-between border-t border-[#D8C9B5]/40 pt-4 text-xs font-semibold tracking-wider text-[#667353] uppercase">
                  <span>{tab.title}</span>
                  <span className="text-[#243824]">DISCOVER FORMULA →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
