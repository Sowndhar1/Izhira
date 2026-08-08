import React, { useEffect, useRef, useState } from 'react';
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
    heading: 'ARTISANAL BOTANICAL SHAMPOO',
    description:
      'A therapeutic herbal cleanser formulation enriched with rosemary essence and active botanicals to nourish scalp and revive natural luster.',
    highlight: 'Botanical Shampoo Edition',
    image: '/assets/shampoo.png',
  },
  {
    number: '04',
    label: 'RITUAL',
    heading: 'MEDICINAL SCALP CARE',
    description:
      'Targeted medicinal hair and scalp treatment crafted with cold-pressed extracts for deep root activation and scalp calm.',
    highlight: 'Medic Shampoo Edition',
    image: '/assets/medic-shampoo.png',
  },
  {
    number: '05',
    label: 'APPLICATION',
    heading: 'DAILY MINDFUL CEREMONY',
    description:
      'Gently warm between palms. Inhale the earthy botanical notes and apply mindfully to restore harmony to your daily self-care ritual.',
    highlight: 'Mindful Daily Elevation',
    image: '/assets/product-2.png',
  },
];

export const ProductDetailsSticky: React.FC = () => {
  const outerSectionRef = useRef<HTMLDivElement>(null);
  const stickyContainerRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    const ctx = gsap.context(() => {
      if (outerSectionRef.current && stickyContainerRef.current) {
        // Master GSAP Timeline pinned across section with zero-lag DOM interpolation
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: outerSectionRef.current,
            start: 'top top',
            end: 'bottom bottom',
            pin: stickyContainerRef.current,
            pinSpacing: true,
            scrub: 0.3,
          },
        });

        const total = storyStates.length;
        for (let i = 0; i < total - 1; i++) {
          const currentImg = imageRefs.current[i];
          const nextImg = imageRefs.current[i + 1];
          const currentTxt = textRefs.current[i];
          const nextTxt = textRefs.current[i + 1];
          const currentBar = progressRefs.current[i];
          const nextBar = progressRefs.current[i + 1];

          tl.to([currentImg, currentTxt], {
            opacity: 0,
            y: -25,
            scale: 0.96,
            duration: 0.8,
            ease: 'power2.inOut',
          })
            .to(currentBar, { width: '1rem', backgroundColor: '#D8C9B5', duration: 0.4 }, '<')
            .to(
              [nextImg, nextTxt],
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                ease: 'power2.inOut',
              },
              '-=0.4'
            )
            .to(nextBar, { width: '2.5rem', backgroundColor: '#243824', duration: 0.4 }, '<');
        }
      }
    }, outerSectionRef);

    return () => ctx.revert();
  }, [isDesktop]);

  if (!isDesktop) {
    return (
      <section id="details" className="bg-[#F7F1E7] py-20 px-6 space-y-12 border-b border-[#D8C9B5]">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[#667353]" />
            <span className="eyebrow-text">PRODUCT DISCOVERY</span>
          </div>
          <h2 className="section-heading text-[#283027] uppercase">
            STORY OF THE <span className="italic font-light text-[#667353]">ELIXIR.</span>
          </h2>
        </div>

        <div className="max-w-xl mx-auto space-y-10">
          {storyStates.map((state) => (
            <div key={state.number} className="bg-[#EFE1CE] border border-[#D8C9B5] rounded-3xl p-6 sm:p-8 space-y-6">
              {/* Product Visual */}
              <div className="relative rounded-2xl overflow-hidden h-[260px] sm:h-[320px] w-full border border-[#D8C9B5] shadow-md">
                <img
                  src={state.image}
                  alt={state.heading}
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>

              {/* Metadata */}
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-[#D8C9B5] pb-3">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-[#667353]" />
                    <span className="text-[10px] font-semibold tracking-[0.2em] text-[#243824] uppercase">
                      {state.number} / 05
                    </span>
                  </div>
                  <span className="font-serif-izhira text-xs text-[#667353] italic">
                    {state.highlight}
                  </span>
                </div>

                <h3 className="font-serif-izhira text-2xl text-[#283027] uppercase tracking-wide">
                  {state.heading}
                </h3>

                <p className="text-sm font-sans-izhira font-light text-[#283027]/90 leading-relaxed">
                  {state.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={outerSectionRef}
      id="details"
      className="relative w-full h-[400vh] bg-[#F7F1E7] border-b border-[#D8C9B5]"
    >
      <div
        ref={stickyContainerRef}
        className="w-full h-[100vh] flex items-center justify-center px-6 sm:px-10 lg:px-16 overflow-hidden"
      >
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Left Column - Fixed Edge-to-Edge Frame with Rounded Corners */}
          <div className="lg:col-span-6 flex justify-center items-center">
            <div className="relative w-full h-[380px] sm:h-[440px] lg:h-[500px] rounded-3xl overflow-hidden border border-[#D8C9B5] shadow-2xl bg-[#EFE1CE]">
              {storyStates.map((state, idx) => (
                <div
                  key={state.number}
                  ref={(el) => {
                    imageRefs.current[idx] = el;
                  }}
                  className="absolute inset-0 w-full h-full overflow-hidden rounded-3xl pointer-events-none"
                  style={{
                    opacity: idx === 0 ? 1 : 0,
                    transform: idx === 0 ? 'none' : 'translateY(25px) scale(0.96)',
                  }}
                >
                  <img
                    src={state.image}
                    alt={state.heading}
                    className="w-full h-full object-cover rounded-3xl select-none"
                    loading="eager"
                  />

                  {/* Futuristic Floating Glass Monolith Tag */}
                  <div className="absolute top-5 left-5 z-20 flex items-center space-x-3 bg-[#243824]/80 backdrop-blur-md px-4 py-2 rounded-full border border-[#B89A5A]/40 shadow-2xl">
                    <span className="w-2 h-2 rounded-full bg-[#B89A5A] animate-pulse" />
                    <span className="text-[10px] font-semibold tracking-[0.2em] text-[#F7F1E7] uppercase">
                      {state.highlight}
                    </span>
                    <span className="text-[9px] font-mono text-[#B89A5A] border-l border-[#B89A5A]/30 pl-2 font-medium">
                      0{idx + 1}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - GSAP-Driven Narrative Text */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-8">
            {/* Minimal Progress Indicator Bar */}
            <div className="flex items-center space-x-3 select-none">
              {storyStates.map((state, idx) => (
                <div key={state.number} className="flex items-center space-x-2">
                  <span className="text-xs font-semibold tracking-widest text-[#243824]">
                    {state.number}
                  </span>
                  <div
                    ref={(el) => {
                      progressRefs.current[idx] = el;
                    }}
                    className="h-[2px] rounded-full transition-all duration-300"
                    style={{
                      width: idx === 0 ? '2.5rem' : '1rem',
                      backgroundColor: idx === 0 ? '#243824' : '#D8C9B5',
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Direct GSAP Text Stack */}
            <div className="relative min-h-[260px] sm:min-h-[280px]">
              {storyStates.map((state, idx) => (
                <div
                  key={state.number}
                  ref={(el) => {
                    textRefs.current[idx] = el;
                  }}
                  className="absolute inset-0 space-y-5 pointer-events-none"
                  style={{
                    opacity: idx === 0 ? 1 : 0,
                    transform: idx === 0 ? 'none' : 'translateY(25px)',
                  }}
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
