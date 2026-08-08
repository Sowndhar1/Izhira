import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-[#243824] text-[#F7F1E7] pt-24 pb-12 px-6 sm:px-10 border-t border-[#283027] overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Top Newsletter & Links Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 border-b border-[#D8C9B5]/20 pb-16">
          {/* Newsletter Box */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#B89A5A]">
                THE BOTANICAL JOURNAL
              </span>
              <h3 className="font-serif-izhira text-3xl sm:text-4xl text-[#F7F1E7] uppercase">
                NOTES FROM <span className="italic font-light text-[#EFE1CE]">NATURE.</span>
              </h3>
            </div>

            <p className="text-sm font-sans-izhira font-light text-[#F7F1E7]/75 max-w-md leading-relaxed">
              Subscribe to receive thoughtful seasonal botanical insights, formula releases, and private invitation previews.
            </p>

            <form onSubmit={handleSubscribe} className="flex max-w-md gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="YOUR EMAIL ADDRESS"
                className="flex-1 bg-[#283027] border border-[#D8C9B5]/30 text-[#F7F1E7] placeholder-[#F7F1E7]/40 px-5 py-3.5 text-xs tracking-wider uppercase rounded-full focus:outline-none focus:border-[#B89A5A] transition-colors"
              />
              <button
                type="submit"
                className="bg-[#B89A5A] text-[#243824] px-6 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase rounded-full hover:bg-[#EFE1CE] transition-colors flex items-center gap-2 focus:outline-none"
              >
                <span>JOIN</span>
                <ArrowRight size={14} />
              </button>
            </form>

            {subscribed && (
              <div className="flex items-center gap-2 text-xs text-[#B89A5A] animate-in fade-in">
                <Check size={14} />
                <span>Thank you. You are now subscribed to Notes from Nature.</span>
              </div>
            )}
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-4">
              <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#B89A5A] block">
                NAVIGATION
              </span>
              <ul className="space-y-3 text-xs tracking-widest uppercase font-light text-[#F7F1E7]/80">
                {['SHOP', 'OUR STORY', 'BOTANICALS', 'JOURNAL', 'CONTACT'].map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase().replace(' ', '-')}`}
                      className="hover:text-[#B89A5A] transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#B89A5A] block">
                PHILOSOPHY
              </span>
              <ul className="space-y-3 text-xs tracking-widest uppercase font-light text-[#F7F1E7]/80">
                <li>ETHICAL HARVEST</li>
                <li>COLD EXTRACTION</li>
                <li>ZERO SYNTHETICS</li>
                <li>RECYCLABLE GLASS</li>
              </ul>
            </div>

            <div className="space-y-4 col-span-2 sm:col-span-1">
              <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#B89A5A] block">
                LOCATION
              </span>
              <p className="text-xs font-light text-[#F7F1E7]/80 leading-relaxed uppercase">
                HERBAL BOTANICAL LABS
                <br />
                NATURE &amp; LUXURY REFINERY
                <br />
                EST. 2026
              </p>
            </div>
          </div>
        </div>

        {/* Large Footer Brand Logotype */}
        <div className="text-center space-y-2 py-6 border-b border-[#D8C9B5]/15">
          <h2 className="font-serif-izhira text-6xl sm:text-9xl lg:text-[11rem] tracking-tight font-normal text-[#F7F1E7]/90 uppercase leading-none">
            IZHIRA
          </h2>
          <span className="text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase text-[#B89A5A] block">
            NATURE &amp; LUXURY
          </span>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs tracking-widest text-[#F7F1E7]/60 gap-4 uppercase font-light">
          <span>© 2026 IZHIRA. ALL RIGHTS RESERVED.</span>
          <div className="flex space-x-6">
            <a href="#privacy" className="hover:text-[#F7F1E7] transition-colors">
              PRIVACY POLICY
            </a>
            <a href="#terms" className="hover:text-[#F7F1E7] transition-colors">
              TERMS OF SERVICE
            </a>
            <a href="#cookies" className="hover:text-[#F7F1E7] transition-colors">
              COOKIE PREFERENCES
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
