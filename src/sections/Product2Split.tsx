import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Product2Split: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageColRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (sectionRef.current && imageColRef.current && itemsRef.current) {
        gsap.fromTo(
          imageColRef.current,
          { x: -50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
            },
          }
        );

        const items = itemsRef.current.children;
        gsap.fromTo(
          items,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const principles = [
    {
      no: '01',
      title: 'PURE',
      text: 'Unadulterated botanical extractions containing active plant phytochemicals in their highest natural concentration.',
    },
    {
      no: '02',
      title: 'THOUGHTFUL',
      text: 'Designed with environmental consciousness, non-toxic glass vessels, and zero unnecessary chemical additives.',
    },
    {
      no: '03',
      title: 'TIMELESS',
      text: 'Crafted according to traditional botanical principles that transcend temporary skincare trends.',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="product-2"
      className="bg-[#EFE1CE] py-24 lg:py-36 px-6 sm:px-10 border-b border-[#D8C9B5]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column - Large Product 2 Image Container */}
        <div ref={imageColRef} className="lg:col-span-6 flex justify-center">
          <div className="relative w-full max-w-md lg:max-w-xl bg-[#F7F1E7] p-8 sm:p-12 rounded-3xl border border-[#D8C9B5] shadow-lg">
            <div className="absolute top-6 left-6">
              <span className="text-[10px] font-semibold tracking-[0.25em] text-[#667353] uppercase">
                IZHIRA ESSENTIAL NO. 02
              </span>
            </div>

            <img
              src="/assets/product-2.png"
              alt="IZHIRA Secondary Product Story Asset Product 2"
              className="w-full h-auto object-contain max-h-[500px] mix-blend-multiply rounded-2xl mx-auto transform hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </div>
        </div>

        {/* Right Column - Sequential Principles */}
        <div className="lg:col-span-6 space-y-10">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#667353]" />
              <span className="eyebrow-text">THE SECONDARY COMPREHENSIVE</span>
            </div>

            <h2 className="section-heading text-[#283027] uppercase">
              THE ART OF
              <br />
              <span className="italic font-light text-[#667353]">BOTANICAL CARE.</span>
            </h2>
          </div>

          <div ref={itemsRef} className="space-y-8 divide-y divide-[#D8C9B5]">
            {principles.map((item) => (
              <div key={item.no} className="pt-6 first:pt-0 flex gap-6 items-start">
                <span className="font-serif-izhira text-3xl font-light text-[#667353]">
                  {item.no}
                </span>
                <div className="space-y-1">
                  <h3 className="font-serif-izhira text-xl tracking-wider uppercase text-[#283027]">
                    {item.title}
                  </h3>
                  <p className="text-sm font-sans-izhira font-light text-[#283027]/80 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
