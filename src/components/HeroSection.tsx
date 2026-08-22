import React from 'react';
import { LiveWatchingTicker } from './LiveWatchingTicker';
import { OFFICIAL_PHONE_RAW } from '../data/products';

interface HeroSectionProps {
  onExploreProducts: () => void;
  onViewHealthBenefits: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProducts,
  onViewHealthBenefits
}) => {
  const handleWhatsAppInquiry = () => {
    const msg = encodeURIComponent(
      'Hello Durgi Foods, I am visiting your website and would like to order fresh unpolished millets and sprouted health mix.'
    );
    window.open(`https://wa.me/${OFFICIAL_PHONE_RAW}?text=${msg}`, '_blank');
  };

  return (
    <section className="relative min-h-[580px] lg:min-h-[640px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Highlighting Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=2000&q=80"
          alt="Golden Millet Harvest Field"
          className="w-full h-full object-cover object-center scale-105"
        />
        {/* Highlighting Gradients & Depth Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/95 via-amber-950/90 to-stone-950/85"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950/60"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(245,158,11,0.25),transparent_60%)]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        {/* Live Watching Ticker */}
        <div className="flex justify-center mb-6">
          <LiveWatchingTicker />
        </div>

        {/* Brand Tagline */}
        <div className="inline-block bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-yellow-500/20 border border-amber-400/40 px-4 py-1.5 rounded-full text-xs font-bold text-amber-300 tracking-wider uppercase mb-5 backdrop-blur-md">
          A Good Food Makes You Healthy • 100% Unpolished Siridhanya
        </div>

        {/* Main Heading with Highlighting Gradient Styling */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black text-white tracking-tight max-w-4xl mx-auto leading-tight sm:leading-none">
          Pure Traditional Goodness from{' '}
          <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-yellow-200 bg-clip-text text-transparent underline decoration-amber-500/50 decoration-wavy">
            Durgi Millets
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-5 text-base sm:text-xl text-amber-100/90 max-w-2xl mx-auto font-light leading-relaxed">
          Farm-fresh unpolished millets, sprouted multi-millet health malt with Moringa & Ashwagandha, and guilt-free energy bars. Zero chemicals, zero white sugar, zero preservatives.
        </p>

        {/* Key Feature Badges Row */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 max-w-3xl mx-auto text-xs font-bold text-amber-200">
          <span className="bg-stone-900/80 border border-amber-500/30 px-3 py-1.5 rounded-xl backdrop-blur-md">
            100% Unpolished Bran Intact
          </span>
          <span className="bg-stone-900/80 border border-amber-500/30 px-3 py-1.5 rounded-xl backdrop-blur-md">
            Sprouted for 3x Bioavailability
          </span>
          <span className="bg-stone-900/80 border border-amber-500/30 px-3 py-1.5 rounded-xl backdrop-blur-md">
            Low Glycemic & Diabetic Friendly
          </span>
          <span className="bg-stone-900/80 border border-amber-500/30 px-3 py-1.5 rounded-xl backdrop-blur-md">
            Free Shipping Above ₹499
          </span>
        </div>

        {/* Call to Action Buttons */}
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <button
            onClick={onExploreProducts}
            className="w-full sm:w-auto bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-500 text-stone-950 font-black px-8 py-3.5 rounded-2xl text-sm sm:text-base shadow-2xl transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95"
          >
            Explore Product Catalog
          </button>
          <button
            onClick={handleWhatsAppInquiry}
            className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-bold px-7 py-3.5 rounded-2xl text-sm sm:text-base shadow-2xl transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95"
          >
            Direct WhatsApp Order
          </button>
        </div>

        {/* Additional Navigation Link */}
        <div className="mt-6">
          <button
            onClick={onViewHealthBenefits}
            className="text-xs sm:text-sm font-semibold text-amber-300 hover:text-amber-100 underline decoration-amber-400/60 underline-offset-4 transition-colors"
          >
            Read Siridhanya Millets Health & Nutritional Guide &rarr;
          </button>
        </div>
      </div>
    </section>
  );
};
