import React from 'react';

export const MinimalBreather: React.FC = () => {
  return (
    <section className="bg-[#F7F1E7] py-32 lg:py-44 px-6 flex flex-col items-center justify-center text-center border-b border-[#D8C9B5]">
      <div className="max-w-2xl space-y-6">
        {/* Subtle Minimalist Botanical Line Art SVG */}
        <div className="flex justify-center text-[#667353] opacity-80 mb-2">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M12 2v20M12 6c-3 0-5 2-5 5s5 5 5 5M12 10c3 0 5 2 5 5s-5 5-5 5" />
          </svg>
        </div>

        <h2 className="font-serif-izhira text-4xl sm:text-6xl md:text-7xl font-light tracking-tight text-[#283027] uppercase">
          LESS. <span className="italic">BUT BETTER.</span>
        </h2>

        <p className="eyebrow-text !text-[#667353] tracking-[0.25em] text-sm">
          NATURE DOES NOT NEED EXCESS.
        </p>
      </div>
    </section>
  );
};
