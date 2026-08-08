import React, { useState } from 'react';
import { ArrowRight, X, Check } from 'lucide-react';

interface ProductItem {
  id: string;
  name: string;
  category: string;
  image: string;
  price: string;
  description: string;
  status: string;
  details: string[];
}

export const Collection: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const products: ProductItem[] = [
    {
      id: 'product-1',
      name: 'BOTANICAL ELIXIR NO. 01',
      category: 'RESTORATIVE FACIAL CONCENTRATE',
      image: '/assets/product-1.png',
      price: '₹ —',
      description:
        'A concentrated bioactive facial elixir infused with cold-pressed rosehip, sea buckthorn, and wild herbal essence.',
      status: 'AVAILABLE NOW',
      details: ['50ml / 1.7 fl. oz.', '100% Organic Extracts', 'Artisanal Batching'],
    },
    {
      id: 'medic-shampoo',
      name: 'MEDIC SHAMPOO NO. 02',
      category: 'MEDICINAL SCALP & HAIR CLEANSER',
      image: '/assets/medic-shampoo.png',
      price: '₹ —',
      description:
        'A therapeutic herbal shampoo formulation enriched with rosemary essence and potent botanicals to soothe scalp and invigorate hair.',
      status: 'AVAILABLE NOW',
      details: ['250ml / 8.4 fl. oz.', 'Pure Herbal Cleanser', 'Sulfate-Free Formula'],
    },
    {
      id: 'product-2',
      name: 'BOTANICAL INFUSION NO. 03',
      category: 'NOURISHING HERBAL INFUSION',
      image: '/assets/product-2.png',
      price: '₹ —',
      description:
        'A soothing multi-purpose botanical balm designed to nourish stress-depleted complexions and restore natural skin barrier vitality.',
      status: 'COMING SOON',
      details: ['100ml / 3.4 fl. oz.', 'Wild-Harvested Botanicals', 'Handcrafted Vessel'],
    },
    {
      id: 'shampoo',
      name: 'BOTANICAL SHAMPOO NO. 04',
      category: 'ARTISANAL HAIR & SCALP CLEANSER',
      image: '/assets/shampoo.png',
      price: '₹ —',
      description:
        'An artisanal plant-based cleanser enriched with active botanicals to nourish roots and restore natural hair vitality.',
      status: 'AVAILABLE NOW',
      details: ['300ml / 10.1 fl. oz.', 'Cold-Pressed Botanicals', 'Color Safe'],
    },
  ];

  return (
    <section id="shop" className="bg-[#F7F1E7] py-24 lg:py-36 px-6 sm:px-10 border-b border-[#D8C9B5]">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D8C9B5] pb-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#667353]" />
              <span className="eyebrow-text">THE OFFICIAL EDITIONS</span>
            </div>
            <h2 className="section-heading text-[#283027] uppercase">
              THE IZHIRA <span className="italic font-light text-[#667353]">COLLECTION.</span>
            </h2>
          </div>
          <p className="text-sm font-sans-izhira font-light text-[#283027]/75 max-w-sm">
            Curated, small-batch botanical formulations. Only authentic assets represented.
          </p>
        </div>

        {/* Minimal Cards Grid (2 Columns on Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 max-w-6xl mx-auto">
          {products.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedProduct(item)}
              className="bg-[#EFE1CE] border border-[#D8C9B5] rounded-3xl p-6 sm:p-8 flex flex-col justify-between group hover:border-[#667353] transition-all duration-500 hover:-translate-y-1 shadow-md hover:shadow-xl cursor-pointer"
            >
              {/* Product Visual Container */}
              <div className="relative bg-[#F7F1E7] rounded-2xl mb-6 h-[260px] sm:h-[340px] lg:h-[400px] overflow-hidden border border-[#D8C9B5]/45">
                <span className="absolute top-4 left-4 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#667353] bg-[#EFE1CE]/90 backdrop-blur-md px-3 py-1 rounded-full border border-[#D8C9B5] z-10">
                  {item.status}
                </span>

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Product Metadata */}
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-semibold tracking-[0.2em] text-[#667353] uppercase block mb-1">
                      {item.category}
                    </span>
                    <h3 className="font-serif-izhira text-2xl font-normal text-[#283027] uppercase">
                      {item.name}
                    </h3>
                  </div>
                  <span className="font-serif-izhira text-xl text-[#243824] font-medium">
                    {item.price}
                  </span>
                </div>

                <p className="text-sm font-sans-izhira font-light text-[#283027]/80 line-clamp-2">
                  {item.description}
                </p>

                <div className="pt-4 flex justify-between items-center border-t border-[#D8C9B5]">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProduct(item);
                    }}
                    className="group/btn inline-flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-[#243824] uppercase hover:text-[#667353] transition-colors focus:outline-none z-10"
                  >
                    <span>VIEW PRODUCT</span>
                    <ArrowRight size={14} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </button>

                  <span className="text-[11px] font-medium tracking-widest text-[#667353] uppercase">
                    OFFICIAL EDITION
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#F7F1E7] border border-[#D8C9B5] rounded-3xl max-w-3xl w-full p-6 sm:p-10 relative overflow-y-auto max-h-[90vh] shadow-2xl space-y-8"
          >
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              className="absolute top-6 right-6 p-2 text-[#283027] hover:text-[#667353] focus:outline-none"
              aria-label="Close Product Details Modal"
            >
              <X size={24} strokeWidth={1.5} />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center">
              <div className="sm:col-span-5 bg-[#EFE1CE] p-6 rounded-2xl flex justify-center">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-auto object-contain max-h-[280px] drop-shadow-md"
                />
              </div>

              <div className="sm:col-span-7 space-y-4">
                <span className="text-[10px] font-semibold tracking-[0.2em] text-[#667353] uppercase block">
                  {selectedProduct.category}
                </span>

                <h3 className="font-serif-izhira text-3xl font-normal text-[#283027] uppercase">
                  {selectedProduct.name}
                </h3>

                <span className="font-serif-izhira text-2xl text-[#243824] block">
                  {selectedProduct.price}
                </span>

                <p className="text-sm font-sans-izhira font-light text-[#283027]/85 leading-relaxed">
                  {selectedProduct.description}
                </p>

                <div className="space-y-2 pt-2">
                  {selectedProduct.details.map((detail, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-[#667353]">
                      <Check size={14} className="text-[#243824]" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    className="flex-1 bg-[#243824] text-[#F7F1E7] py-3 text-xs font-semibold tracking-[0.2em] uppercase rounded-full hover:bg-[#283027] transition-colors"
                  >
                    ADD TO RITUAL BAG
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
