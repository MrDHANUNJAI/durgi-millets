import React, { useState } from 'react';
import { HeroSection } from './HeroSection';
import { SlidingShowcase } from './SlidingShowcase';
import { ProductCard } from './ProductCard';
import { RecipesSection } from './RecipesSection';
import { Product } from '../types';
import { OFFICIAL_PHONE, OFFICIAL_PHONE_RAW } from '../data/products';
import { SOCIAL_PROOF_METRICS, TESTIMONIALS } from '../data/testimonials';
import { PageId } from './Navbar';

interface HomePageProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, quantity?: number) => void;
  onBuyNow: (product: Product, quantity?: number) => void;
  onNavigate: (page: PageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  onBuyNow,
  onNavigate
}) => {
  // Top featured products for home view
  const topMillets = products.filter(p => p.category === 'grains' || p.category === 'millet').slice(0, 4);
  const topHealthMixes = products.filter(p => p.category === 'health-mix');
  const topBars = products.filter(p => p.category === 'bars');
  const [selectedReviewTag, setSelectedReviewTag] = useState<string>('All');

  const filteredTestimonials = selectedReviewTag === 'All'
    ? TESTIMONIALS
    : TESTIMONIALS.filter(t => t.highlightTag === selectedReviewTag);

  return (
    <div>
      {/* 1. Hero Section with Background Image & Highlight Gradients */}
      <HeroSection
        onShopNow={() => onNavigate('products')}
        onExploreHealth={() => onNavigate('health-benefits')}
      />

      {/* 2. Live Social Proof & Trust Metrics Bar (10,000+ Happy Customers, 1,000+ Orders, 10+ Products, 4.9 Star Rating) */}
      <section className="bg-gradient-to-r from-amber-950 via-stone-900 to-amber-950 text-white py-8 border-y border-amber-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {SOCIAL_PROOF_METRICS.map((metric, idx) => (
              <div key={idx} className="p-3 bg-stone-900/60 rounded-2xl border border-amber-500/20">
                <span className="text-2xl sm:text-4xl font-serif font-black text-amber-300 block tracking-tight">
                  {metric.number}
                </span>
                <strong className="text-xs sm:text-sm font-bold text-white block mt-1">
                  {metric.label}
                </strong>
                <span className="text-[11px] text-stone-400 block mt-0.5 font-light">
                  {metric.subtext}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Sliding Showcase (Festive Orders & Products Sliding) */}
      <SlidingShowcase
        products={products}
        onSelectProduct={onSelectProduct}
        onAddToCart={onAddToCart}
        onBuyNow={onBuyNow}
      />

      {/* 4. Featured Siridhanya Millets with Direct Nutrition */}
      <section className="py-12 sm:py-16 bg-stone-50 border-t border-amber-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
            <div>
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block mb-1">
                Farm Fresh & Unpolished
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-black text-amber-950">
                Featured Unpolished Millets
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                Retaining the natural bran layer, high dietary fiber, and essential minerals.
              </p>
            </div>
            <button
              onClick={() => onNavigate('products')}
              className="mt-4 md:mt-0 text-xs sm:text-sm font-bold text-amber-800 hover:text-amber-950 hover:underline"
            >
              View All Products &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topMillets.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Sprouted Health Mix & Natural Snacks */}
      <section className="py-12 sm:py-16 bg-white border-t border-amber-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
            <div>
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block mb-1">
                Daily Vitality & Nutrition
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-black text-amber-950">
                Sprouted Health Malt & Energy Bars
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                Zero refined sugar, zero maida, natural energy for toddlers to elders.
              </p>
            </div>
            <button
              onClick={() => onNavigate('products')}
              className="mt-4 md:mt-0 text-xs sm:text-sm font-bold text-amber-800 hover:text-amber-950 hover:underline"
            >
              Explore All Snacks &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...topHealthMixes, ...topBars].slice(0, 4).map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Real Customer Testimonials & Verified Reviews Section */}
      <section className="py-14 sm:py-20 bg-stone-100/70 border-t border-amber-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Trusted by 10,000+ Happy Families
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-black text-amber-950 mt-3">
              Real Reviews from Real Millet Eaters
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-2">
              Discover how switching to 100% unpolished Durgi Millets helped our customers regulate blood sugar, boost immunity, and enjoy traditional authentic taste.
            </p>
          </div>

          {/* Testimonial Filter Tags */}
          <div className="flex items-center justify-center gap-2 mb-8 flex-wrap">
            {['All', 'Diabetes & Energy', 'Festive Gifting', 'Doctor Verified', 'Kids Favorite', 'Weight Loss', 'Post-Workout Shake'].map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedReviewTag(tag)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  selectedReviewTag === tag
                    ? 'bg-gradient-to-r from-amber-700 to-amber-900 text-white shadow-xs'
                    : 'bg-white text-stone-700 hover:bg-amber-100/70 border border-stone-200'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {filteredTestimonials.map(item => (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-6 border border-amber-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Rating Stars & Tag */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex text-amber-500 text-sm">
                      {'★'.repeat(item.rating)}
                    </div>
                    <span className="bg-amber-100 text-amber-900 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                      {item.highlightTag}
                    </span>
                  </div>

                  {/* Comment */}
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed italic">
                    "{item.comment}"
                  </p>

                  {/* Health Outcome Badge */}
                  <div className="mt-4 bg-emerald-50 text-emerald-950 p-2.5 rounded-xl border border-emerald-200 text-[11px] font-semibold flex items-center gap-2">
                    <span className="text-emerald-700 font-bold">✓ Outcome:</span>
                    <span>{item.healthOutcome}</span>
                  </div>
                </div>

                {/* Customer Details */}
                <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <strong className="text-xs font-bold text-amber-950 block">
                      {item.customerName}
                    </strong>
                    <span className="text-[11px] text-stone-500 block">
                      📍 {item.location}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                    Verified Buyer
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Social Proof CTA */}
          <div className="bg-gradient-to-r from-amber-900 to-amber-950 text-white rounded-2xl p-6 text-center max-w-2xl mx-auto shadow-md">
            <h4 className="font-serif font-bold text-base sm:text-lg text-amber-200">
              Have you tried Durgi Millets yet?
            </h4>
            <p className="text-xs text-amber-100/90 mt-1">
              Share your health story or experience directly with our founders on WhatsApp!
            </p>
            <a
              href={`https://wa.me/${OFFICIAL_PHONE_RAW}?text=Hi%20Durgi%20Millets,%20I%20would%20like%20to%20share%20my%20feedback%20on%20your%20products`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs font-bold px-5 py-2 rounded-xl shadow-xs hover:from-emerald-400 hover:to-teal-500 transition-all"
            >
              Share Your Feedback on WhatsApp ({OFFICIAL_PHONE})
            </a>
          </div>
        </div>
      </section>

      {/* 6.5 Cooking Masterclass Preview Section */}
      <RecipesSection onNavigateToHowToCook={() => onNavigate('how-to-cook')} />

      {/* 7. Health & Cooking CTA Banner */}
      <section className="py-12 bg-gradient-to-r from-amber-950 via-stone-900 to-amber-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-amber-300 font-bold text-xs uppercase tracking-wider block mb-2">
                Knowledge & Wellness
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold leading-tight">
                Wondering How to Switch from White Rice to Millets?
              </h2>
              <p className="text-xs sm:text-sm text-amber-200/90 mt-2 leading-relaxed">
                Explore our comprehensive cooking guides, water-to-grain soaking ratios, and delicious traditional South Indian recipes for Dosa, Milkshake, Ragi Java, and Khichdi.
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                <button
                  onClick={() => onNavigate('how-to-cook')}
                  className="bg-gradient-to-r from-amber-400 to-orange-400 text-stone-950 font-black px-6 py-2.5 rounded-xl text-xs sm:text-sm shadow-md hover:from-amber-300 hover:to-orange-300 transition-all"
                >
                  Step-by-Step Cooking Recipes
                </button>
                <button
                  onClick={() => onNavigate('health-benefits')}
                  className="bg-amber-900/60 border border-amber-400/40 text-amber-100 font-bold px-6 py-2.5 rounded-xl text-xs sm:text-sm hover:bg-amber-800 transition-all"
                >
                  Scientific Health Benefits
                </button>
              </div>
            </div>

            <div className="bg-stone-900/60 border border-amber-500/30 rounded-3xl p-6 sm:p-8">
              <h3 className="text-lg font-serif font-bold text-amber-200 mb-2">
                Need Help Choosing the Right Millet?
              </h3>
              <p className="text-xs text-stone-300 mb-4">
                Chat directly with our millet health advisors for personalized diet suggestions for diabetes, digestion, and weight management.
              </p>
              <a
                href={`https://wa.me/${OFFICIAL_PHONE_RAW}?text=Hello%20Durgi%20Foods,%20I%20would%20like%20guidance%20on%20choosing%20millets`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow-md transition-all"
              >
                Chat on WhatsApp ({OFFICIAL_PHONE})
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
