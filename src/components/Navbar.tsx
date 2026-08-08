import React, { useState, useEffect } from 'react';
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenCart?: () => void;
  onOpenSearch?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCart, onOpenSearch }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          scrolled
            ? 'bg-[#F7F1E7]/85 backdrop-blur-md border-b border-[#D8C9B5]/40 py-4 shadow-sm'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
          {/* Mobile Menu Button / Left Desktop Brand Logo */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-[#283027] hover:text-[#667353] transition-colors focus:outline-none"
              aria-label="Open Mobile Navigation Menu"
            >
              <Menu size={22} strokeWidth={1.5} />
            </button>

            <a href="#" className="hidden lg:block focus:outline-none group">
              <img
                src="/assets/izhira-logo-transparent.png"
                alt="IZHIRA Brand Logo"
                className="h-9 w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
              />
            </a>
          </div>

          {/* Mobile Brand Logo (Center) */}
          <a href="#" className="lg:hidden block focus:outline-none">
            <img
              src="/assets/izhira-logo-transparent.png"
              alt="IZHIRA Brand Logo"
              className="h-8 w-auto object-contain mix-blend-multiply"
            />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-10">
            {['SHOP', 'OUR STORY', 'BOTANICALS', 'JOURNAL'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(' ', '-')}`}
                className="hover-underline-link text-xs font-medium tracking-[0.18em] text-[#283027] hover:text-[#667353] transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center space-x-5 sm:space-x-7 text-[#283027]">
            <button
              onClick={onOpenSearch}
              className="hover:text-[#667353] transition-colors p-1 focus:outline-none"
              aria-label="Search Collection"
            >
              <Search size={19} strokeWidth={1.5} />
            </button>

            <a
              href="#account"
              className="hidden sm:block hover:text-[#667353] transition-colors p-1 focus:outline-none"
              aria-label="User Account"
            >
              <User size={19} strokeWidth={1.5} />
            </a>

            <button
              onClick={onOpenCart}
              className="hover:text-[#667353] transition-colors p-1 relative focus:outline-none"
              aria-label="Shopping Bag"
            >
              <ShoppingBag size={19} strokeWidth={1.5} />
              <span className="absolute -top-1 -right-1.5 w-4 h-4 rounded-full bg-[#243824] text-[#F7F1E7] text-[10px] font-semibold flex items-center justify-center">
                1
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#F7F1E7] flex flex-col justify-between p-8 animate-in fade-in duration-300">
          <div className="flex items-center justify-between border-b border-[#D8C9B5] pb-6">
            <img
              src="/assets/izhira-logo-transparent.png"
              alt="IZHIRA Brand"
              className="h-8 w-auto object-contain mix-blend-multiply"
            />
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-[#283027] hover:text-[#667353] focus:outline-none"
              aria-label="Close Mobile Navigation Menu"
            >
              <X size={24} strokeWidth={1.5} />
            </button>
          </div>

          <div className="flex flex-col space-y-6 my-auto text-center py-10">
            {['SHOP', 'OUR STORY', 'BOTANICALS', 'JOURNAL', 'COLLECTION'].map((item, idx) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif-izhira text-3xl tracking-wide text-[#283027] hover:text-[#667353] transition-colors"
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                {item}
              </a>
            ))}
          </div>

          <div className="border-t border-[#D8C9B5] pt-6 flex justify-between items-center text-xs tracking-widest uppercase text-[#667353]">
            <span>NATURE &amp; LUXURY</span>
            <span>© 2026 IZHIRA</span>
          </div>
        </div>
      )}
    </>
  );
};
