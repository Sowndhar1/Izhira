import { useState } from 'react';
import { useLenis } from './hooks/useLenis';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { Philosophy } from './sections/Philosophy';
import { HerbReveal } from './sections/HerbReveal';
import { BotanicalStory } from './sections/BotanicalStory';
import { HairScalpRitual } from './sections/HairScalpRitual';
import { Marquee } from './sections/Marquee';
import { ProductReveal } from './sections/ProductReveal';
import { Product2Split } from './sections/Product2Split';
import { ProductDetailsSticky } from './sections/ProductDetailsSticky';
import { MinimalBreather } from './sections/MinimalBreather';
import { BrandStory } from './sections/BrandStory';
import { FullBleedHerb } from './sections/FullBleedHerb';
import { Collection } from './sections/Collection';
import { Footer } from './sections/Footer';

export function App() {
  // Initialize Lenis smooth scroll synchronized with GSAP ScrollTrigger
  useLenis();

  const [searchOpen, setSearchOpen] = useState(false);

  const handleScrollToCollection = () => {
    const el = document.getElementById('shop');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#EFE1CE] text-[#283027] selection:bg-[#243824] selection:text-[#F7F1E7] overflow-x-hidden">
      {/* Navigation Header */}
      <Navbar
        onOpenCart={handleScrollToCollection}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {/* Main Website Experience Sections */}
      <main>
        <Hero />
        <Philosophy />
        <HerbReveal />
        <BotanicalStory />
        <HairScalpRitual />
        <Marquee />
        <ProductReveal />
        <Product2Split />
        <ProductDetailsSticky />
        <MinimalBreather />
        <BrandStory />
        <FullBleedHerb />
        <Collection />
      </main>

      {/* Footer Section */}
      <Footer />

      {/* Quick Search Overlay Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-200">
          <div className="bg-[#F7F1E7] border border-[#D8C9B5] rounded-3xl max-w-xl w-full p-8 relative space-y-6">
            <div className="flex items-center justify-between border-b border-[#D8C9B5] pb-4">
              <span className="eyebrow-text">SEARCH IZHIRA BOTANICALS</span>
              <button
                onClick={() => setSearchOpen(false)}
                className="text-xs font-semibold text-[#283027] hover:text-[#667353] focus:outline-none"
              >
                CLOSE [ESC]
              </button>
            </div>

            <input
              type="text"
              autoFocus
              placeholder="Search formulations, ingredients, rituals..."
              className="w-full bg-[#EFE1CE] border border-[#D8C9B5] text-[#283027] placeholder-[#283027]/50 px-5 py-4 rounded-full font-serif-izhira text-xl focus:outline-none focus:border-[#243824]"
            />

            <div className="pt-2 text-xs text-[#667353] space-x-4">
              <span className="font-semibold uppercase tracking-wider">POPULAR:</span>
              <a href="#shop" onClick={() => setSearchOpen(false)} className="underline hover:text-[#283027]">Botanical Elixir No. 01</a>
              <a href="#shop" onClick={() => setSearchOpen(false)} className="underline hover:text-[#283027]">Medic Shampoo No. 04</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
