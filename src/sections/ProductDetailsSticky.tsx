import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StoryState {
  number: string;
  label: string;
  heading: string;
  description: string;
  highlight: string;
  image: string;
}

const storyStates: StoryState[] = [
  {
    number: '01',
    label: 'ORIGIN',
    heading: 'WILD HARVESTED BOTANICALS',
    description:
      'Sourced from remote pristine microclimates where rare botanicals thrive in harmony with indigenous soil minerals and mountain rainfall.',
    highlight: '100% Raw Ingredient Purity',
    image: '/assets/herb-izhira.png',
  },
  {
    number: '02',
    label: 'BOTANICALS',
    heading: 'PURE BIO-ACTIVE ELIXIR',
    description:
      'Cold-extracted organic rosehip and sea buckthorn oil infused with volatile plant antioxidants for deep cellular dermal restoration.',
    highlight: 'Bio-Active Elixir No. 01',
    image: '/assets/product-1.png',
  },
  {
    number: '03',
    label: 'FORMULATION',
    heading: 'MEDICINAL SCALP & HAIR RITUAL',
    description:
      'A therapeutic herbal shampoo formulation enriched with rosemary essence and potent botanicals to invigorate from root to tip.',
    highlight: 'Medic Shampoo Edition',
    image: '/assets/medic-shampoo.png',
  },
  {
    number: '04',
    label: 'RITUAL',
    heading: 'NOURISHING HERBAL BALM',
    description:
      'Intensive multi-purpose botanical balm designed to nourish stress-depleted complexions and restore natural skin barrier integrity.',
    highlight: 'Herbal Infusion No. 02',
    image: '/assets/product-2.png',
  },
  {
    number: '05',
    label: 'APPLICATION',
    heading: 'DAILY MINDFUL CEREMONY',
    description:
      'Gently warm 3 to 5 drops between palms. Inhale the earthy botanical notes and press into warm skin for an elevated daily self-care meditation.',
    highlight: 'Mindful Daily Elevation',
    image: '/assets/herb-izhira.png',
  },
];

export const ProductDetailsSticky: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const outerSectionRef = useRef<HTMLDivElement>(null);
  const stickyContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (outerSectionRef.current && stickyContainerRef.current) {
        ScrollTrigger.create({
          trigger: outerSectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          pin: stickyContainerRef.current,
          pinSpacing: true,
          scrub: 0.5,
          onUpdate: (self) => {
            // Map scroll progress (0.0 to 1.0) into 5 equal state buckets
            const progress = self.progress;
            const newIndex = Math.min(
              storyStates.length - 1,
              Math.floor(progress * storyStates.length)
            );
            setActiveIndex((prevIndex) => (prevIndex !== newIndex ? newIndex : prevIndex));
          },
        });
      }
    }, outerSectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={outerSectionRef}
      id="details"
      className="relative w-full h-[450vh] bg-[#F7F1E7] border-b border-[#D8C9B5]"
    >
      {/* Pinned Sticky Viewport (100vh) */}
      <div
        ref={stickyContainerRef}
        className="w-full h-[100vh] flex items-center justify-center px-6 sm:px-10 lg:px-16 overflow-hidden"
      >
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Left Column - Large Image Frame (52% width on desktop) */}
          <div className="lg:col-span-6 flex justify-center items-center">
            <div className="relative w-full h-[45vh] sm:h-[55vh] lg:h-[65vh] max-h-[600px] rounded-3xl overflow-hidden border border-[#D8C9B5] shadow-2xl bg-[#EFE1CE] p-6 sm:p-10 flex justify-center items-center">
              {storyStates.map((state, idx) => (
                <div
                  key={state.number}
                  className={`absolute inset-0 p-6 sm:p-10 flex items-center justify-center transition-all duration-700 ease-out ${
                    activeIndex === idx
                      ? 'opacity-100 scale-100 translate-y-0 z-10'
                      : 'opacity-0 scale-105 -translate-y-6 pointer-events-none z-0'
                  }`}
                >
                  <img
                    src={state.image}
                    alt={state.heading}
                    className="w-full h-full object-contain max-h-[500px] drop-shadow-xl select-none"
                    loading="eager"
                  />
                </div>
              ))}

              {/* Floating Bottom State Badge */}
              <div className="absolute bottom-4 left-6 right-6 z-20 flex justify-between items-center bg-[#F7F1E7]/90 backdrop-blur-md px-5 py-3 rounded-full border border-[#D8C9B5]">
                <span className="text-[10px] font-semibold tracking-[0.25em] text-[#667353] uppercase">
                  STATE {storyStates[activeIndex].number} / 05
                </span>
                <span className="font-serif-izhira text-xs text-[#283027] italic">
                  {storyStates[activeIndex].highlight}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column - Synchronized Narrative Content (48% width on desktop) */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-8">
            {/* Minimal Progress Indicator */}
            <div className="flex items-center space-x-3 select-none">
              {storyStates.map((state, idx) => (
                <div key={state.number} className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <span
                      className={`text-xs font-semibold tracking-widest ${
                        activeIndex === idx ? 'text-[#243824]' : 'text-[#667353]/40'
                      }`}
                    >
                      {state.number}
                    </span>
                    <span
                      className={`h-[2px] transition-all duration-500 rounded-full ${
                        activeIndex === idx ? 'w-10 bg-[#243824]' : 'w-4 bg-[#D8C9B5]'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Dynamic Content Transitions */}
            <div className="relative min-h-[260px] sm:min-h-[280px]">
              {storyStates.map((state, idx) => (
                <div
                  key={state.number}
                  className={`transition-all duration-700 ease-out space-y-5 ${
                    activeIndex === idx
                      ? 'opacity-100 translate-y-0 relative z-10'
                      : 'opacity-0 translate-y-8 absolute inset-0 pointer-events-none z-0'
                  }`}
                >
                  <div className="inline-flex items-center gap-3">
                    <span className="w-8 h-[1px] bg-[#667353]" />
                    <span className="eyebrow-text">{state.label}</span>
                  </div>

                  <h3 className="sub-heading text-[#283027] uppercase tracking-wide leading-tight">
                    {state.heading}
                  </h3>

                  <p className="text-base sm:text-lg font-sans-izhira font-light text-[#283027]/90 leading-relaxed max-w-lg">
                    {state.description}
                  </p>

                  <div className="pt-2">
                    <span className="inline-block w-16 h-[1px] bg-[#B89A5A]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
