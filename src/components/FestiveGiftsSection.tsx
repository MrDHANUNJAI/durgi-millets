import React, { useState } from 'react';
import { Product } from '../types';
import { FESTIVE_COUPONS, OFFICIAL_PHONE_RAW } from '../data/products';
import { ProductPackageVisual } from './ProductPackageVisual';
import { Gift, Copy, Check, MessageCircle, ArrowRight, Zap, Sparkles } from 'lucide-react';
import { buildProductWhatsAppLink } from '../utils/whatsapp';

interface FestiveGiftsSectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export const FestiveGiftsSection: React.FC<FestiveGiftsSectionProps> = ({
  products,
  onSelectProduct,
  onBuyNow
}) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const festiveProducts = products.filter(p => p.category === 'festive-gifts');

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <section id="festive-gifts-section" className="py-12 lg:py-16 bg-gradient-to-b from-[#faf6ee] via-amber-100/50 to-[#faf6ee] relative overflow-hidden border-t border-b border-amber-200">
      
      {/* Background festive glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose-200/30 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-200/40 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 bg-rose-100 text-rose-900 border border-rose-300 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
            <Gift className="w-4 h-4 text-rose-700" />
            <span>Nourishing Bonds Naturally</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-amber-950 tracking-tight">
            Festive Gift Boxes & Special Hampers
          </h2>
          <p className="text-base text-amber-900/80 mt-2 font-medium">
            This festive season, replace unhealthy sugary sweets with the timeless gift of good health, vitality, and traditional millets.
          </p>
        </div>

        {/* Festive Coupons Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {FESTIVE_COUPONS.slice(0, 3).map(coupon => (
            <div
              key={coupon.code}
              className="bg-white rounded-2xl p-4 border border-amber-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${coupon.badgeColor}`}>
                    {coupon.festivalName}
                  </span>
                  <span className="text-[10px] text-zinc-500 font-semibold">{coupon.validity}</span>
                </div>
                <h4 className="font-bold text-amber-950 text-sm">
                  {coupon.description}
                </h4>
              </div>

              <div className="mt-3 pt-3 border-t border-amber-100 flex items-center justify-between">
                <span className="font-mono text-sm font-black text-amber-900 bg-amber-50 px-2 py-1 rounded border border-dashed border-amber-300">
                  {coupon.code}
                </span>
                <button
                  onClick={() => handleCopy(coupon.code)}
                  className="px-3 py-1 bg-amber-800 hover:bg-amber-900 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  {copiedCode === coupon.code ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Gift Packs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {festiveProducts.map(pack => (
            <div
              key={pack.id}
              onClick={() => onSelectProduct(pack)}
              className="bg-white rounded-2xl border-2 border-amber-300/80 hover:border-amber-500 p-5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer group"
            >
              <div>
                {/* Visual Header */}
                <div className="w-full mb-4 relative rounded-xl overflow-hidden">
                  <ProductPackageVisual product={pack} className="w-full min-h-[220px]" />
                </div>

                {/* Badge */}
                {pack.festivalCode && (
                  <div className="inline-block bg-rose-100 text-rose-900 border border-rose-300 text-xs font-extrabold px-2.5 py-0.5 rounded-full mb-2">
                    Code: {pack.festivalCode} (15% OFF)
                  </div>
                )}

                {/* Title */}
                <h3 className="text-lg font-extrabold font-serif text-amber-950 group-hover:text-amber-700 transition-colors">
                  {pack.name}
                </h3>
                {pack.teluguName && (
                  <p className="text-xs font-semibold text-amber-800 mt-0.5">
                    {pack.teluguName}
                  </p>
                )}

                <p className="text-xs text-zinc-600 mt-2 line-clamp-2 leading-relaxed">
                  {pack.shortDesc}
                </p>

                {/* What's Inside Pill Box */}
                <div className="mt-3 bg-amber-50/80 p-2.5 rounded-xl border border-amber-200/70 text-xs">
                  <span className="font-bold text-amber-950 block mb-1">🎁 Box Contents:</span>
                  <div className="text-[11px] text-zinc-700 space-y-0.5">
                    <div>• 5 Assorted 500g Unpolished Millet Packs (2.5 KG)</div>
                    <div>• 1 Durgi Nutri Millet Energy Bar (25g)</div>
                    <div>• Custom Festive Greeting Envelope & Recipes</div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-amber-200/80">
                <div className="flex items-baseline justify-between mb-3">
                  <div>
                    <span className="text-2xl font-black text-amber-950">
                      ₹{pack.price}
                    </span>
                    <span className="text-xs text-zinc-400 line-through ml-2">
                      ₹{pack.originalPrice}
                    </span>
                  </div>
                  <span className="text-xs font-extrabold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Save ₹{pack.originalPrice - pack.price}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      const link = buildProductWhatsAppLink(pack, 1);
                      window.open(link, '_blank');
                    }}
                    className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Order</span>
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onBuyNow(pack);
                    }}
                    className="py-2.5 px-3 bg-amber-800 hover:bg-amber-900 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                  >
                    <Zap className="w-4 h-4 text-amber-300" />
                    <span>Order Now</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bulk Corporate / Festive Inquiries */}
        <div className="mt-10 bg-amber-950 text-amber-100 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-amber-800">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-extrabold font-serif text-amber-200">
              Bulk Festive & Corporate Gifting Orders
            </h3>
            <p className="text-xs sm:text-sm text-amber-300/80 max-w-xl">
              Customized millet gift boxes with your family or company branding. Special tiered wholesale pricing for orders above 25 boxes.
            </p>
          </div>

          <a
            href={`https://wa.me/${OFFICIAL_PHONE_RAW}?text=Hi%20Durgi%20Millets,%20I%20am%20interested%20in%20Bulk%20Festive%20Gift%20Boxes!`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-amber-950 font-black rounded-xl text-sm shadow-md transition-all active:scale-95 flex items-center gap-2 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Inquire Bulk Gifting on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
