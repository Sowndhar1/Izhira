import React from 'react';

export const Marquee: React.FC = () => {
  const items = ['NATURE', 'BOTANICALS', 'CRAFT', 'PURITY', 'RITUAL', 'IZHIRA'];

  return (
    <section className="bg-[#EFE1CE] py-10 border-y border-[#D8C9B5] overflow-hidden select-none">
      <div className="flex w-full overflow-hidden">
        <div className="animate-marquee flex items-center space-x-12 sm:space-x-16 whitespace-nowrap">
          {items.concat(items).concat(items).map((word, index) => (
            <div key={index} className="flex items-center space-x-12 sm:space-x-16">
              <span className="font-serif-izhira text-3xl sm:text-5xl lg:text-6xl uppercase tracking-widest text-[#283027]/75 hover:text-[#243824] transition-colors duration-300">
                {word}
              </span>
              <span className="w-2 h-2 rounded-full bg-[#667353]/40" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
