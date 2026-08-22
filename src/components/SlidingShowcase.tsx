import React, { useState, useEffect, useRef } from 'react';
import { Product } from '../types';
import { ProductPackageVisual } from './ProductPackageVisual';
import { buildProductWhatsAppLink } from '../utils/whatsapp';

interface SlidingShowcaseProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onViewAllProducts: () => void;
}

export const SlidingShowcase: React.FC<SlidingShowcaseProps> = ({
  products,
  onAddToCart,
  onSelectProduct,
  onViewAllProducts
}) => {
  // Focus on Festive Gift Packs + Hero Products
  const slideItems = products.filter(
    p => p.category === 'festive-gifts' || p.badge === 'Bestseller' || p.category === 'bars' || p.category === 'health-mix'
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    setCurrentIndex(prev => (prev + 1) % slideItems.length);
  };

  const prevSlide = () => {
    setCurrentIndex(prev => (prev - 1 + slideItems.length) % slideItems.length);
  };

  useEffect(() => {
    if (!isPaused) {
      timerRef.current = setInterval(nextSlide, 4500);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, slideItems.length]);

  const currentProduct = slideItems[currentIndex] || slideItems[0];
  const discountAmount = currentProduct.originalPrice - currentProduct.price;

  const handleWhatsAppOrder = (product: Product) => {
    const link = buildProductWhatsAppLink(product, 1);
    window.open(link, '_blank');
  };

  return (
    <section className="py-14 sm:py-20 relative overflow-hidden bg-gradient-to-b from-stone-900 via-amber-950 to-stone-900 text-amber-50">
      {/* Background Highlighting Radiant Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <span className="inline-block bg-gradient-to-r from-amber-400 to-orange-400 text-stone-950 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider shadow-md mb-2">
              Featured Festive Hampers & Bestsellers
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-black text-white tracking-tight">
              Festive Orders & Special Selections
            </h2>
            <p className="text-sm sm:text-base text-amber-200/80 mt-1 max-w-xl">
              Handcrafted millet gift hampers, organic sprouted health mixes, and crunchy nutri energy snacks.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Slider Controls */}
            <button
              onClick={prevSlide}
              aria-label="Previous Slide"
              className="w-11 h-11 rounded-full bg-stone-800/90 hover:bg-amber-600 text-white border border-amber-500/30 flex items-center justify-center font-bold text-lg transition-all shadow-md active:scale-95"
            >
              &larr;
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next Slide"
              className="w-11 h-11 rounded-full bg-stone-800/90 hover:bg-amber-600 text-white border border-amber-500/30 flex items-center justify-center font-bold text-lg transition-all shadow-md active:scale-95"
            >
              &rarr;
            </button>
            <button
              onClick={onViewAllProducts}
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-bold px-4 py-2.5 rounded-xl text-xs shadow-lg transition-all"
            >
              View Full Catalog
            </button>
          </div>
        </div>

        {/* Sliding Carousel Display Card */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative bg-stone-900/90 border border-amber-500/30 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-xl transition-all duration-500"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Product Packaging Visual */}
            <div className="lg:col-span-5 flex justify-center">
              <div
                onClick={() => onSelectProduct(currentProduct)}
                className="w-full max-w-md aspect-square rounded-2xl overflow-hidden cursor-pointer bg-stone-950/60 p-3 border border-amber-500/20 shadow-inner group relative flex items-center justify-center"
              >
                <ProductPackageVisual product={currentProduct} className="w-full h-full" />
                <span className="absolute bottom-4 bg-stone-900/90 text-amber-200 text-xs font-semibold px-3 py-1 rounded-full border border-amber-400/30 opacity-0 group-hover:opacity-100 transition-opacity">
                  Click to View Full Details
                </span>
              </div>
            </div>

            {/* Right: Product Story & Specifications */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-bold px-3 py-1 rounded-full">
                    {currentProduct.weight}
                  </span>
                  {currentProduct.badge && (
                    <span className="bg-gradient-to-r from-rose-600 to-rose-700 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                      {currentProduct.badge}
                    </span>
                  )}
                  <span className="text-xs text-amber-300/70 font-medium">
                    Slide {currentIndex + 1} of {slideItems.length}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif font-black text-amber-50 leading-tight">
                  {currentProduct.name}
                </h3>
                {currentProduct.teluguName && (
                  <p className="text-sm font-semibold text-amber-300 mt-1">
                    {currentProduct.teluguName}
                  </p>
                )}

                <p className="text-sm text-stone-300 mt-3 leading-relaxed">
                  {currentProduct.description}
                </p>

                {/* Nutrition Highlights Table */}
                <div className="mt-5 bg-stone-950/60 rounded-2xl p-4 border border-amber-500/20">
                  <p className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
                    Nutrition Breakdown (per 100g)
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                    <div className="bg-stone-900/90 rounded-xl p-2 border border-stone-800">
                      <span className="text-stone-400 text-[10px] block">Protein</span>
                      <strong className="text-amber-200 text-sm font-bold">{currentProduct.nutritionPer100g.protein}</strong>
                    </div>
                    <div className="bg-stone-900/90 rounded-xl p-2 border border-stone-800">
                      <span className="text-stone-400 text-[10px] block">Fiber</span>
                      <strong className="text-emerald-400 text-sm font-bold">{currentProduct.nutritionPer100g.fiber}</strong>
                    </div>
                    <div className="bg-stone-900/90 rounded-xl p-2 border border-stone-800">
                      <span className="text-stone-400 text-[10px] block">Iron / Minerals</span>
                      <strong className="text-amber-200 text-sm font-bold">{currentProduct.nutritionPer100g.iron || currentProduct.nutritionPer100g.calcium || 'Rich'}</strong>
                    </div>
                    <div className="bg-stone-900/90 rounded-xl p-2 border border-stone-800">
                      <span className="text-stone-400 text-[10px] block">Glycemic Index</span>
                      <strong className="text-emerald-400 text-sm font-bold">{currentProduct.glycemicIndex || 'Low'}</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Price and CTA Buttons */}
              <div className="mt-6 pt-5 border-t border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-serif font-black text-amber-400">
                      ₹{currentProduct.price}
                    </span>
                    {currentProduct.originalPrice > currentProduct.price && (
                      <span className="text-sm text-stone-400 line-through">
                        ₹{currentProduct.originalPrice}
                      </span>
                    )}
                  </div>
                  {discountAmount > 0 && (
                    <span className="text-xs font-bold text-emerald-400">
                      Instant savings: ₹{discountAmount}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => onAddToCart(currentProduct)}
                    className="flex-1 sm:flex-none bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-500 text-stone-950 font-black py-3 px-6 rounded-xl text-sm shadow-xl transition-all active:scale-95 text-center"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => handleWhatsAppOrder(currentProduct)}
                    className="flex-1 sm:flex-none bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-3 px-5 rounded-xl text-sm shadow-xl transition-all active:scale-95 text-center"
                  >
                    Order via WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Slider Dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {slideItems.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentIndex === idx
                    ? 'w-8 bg-gradient-to-r from-amber-400 to-orange-400'
                    : 'w-2.5 bg-stone-700 hover:bg-stone-500'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
