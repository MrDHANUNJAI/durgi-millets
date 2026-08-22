import React, { useState } from 'react';
import { Product } from '../types';
import { ProductPackageVisual } from './ProductPackageVisual';
import { buildProductWhatsAppLink } from '../utils/whatsapp';
import { OFFICIAL_PHONE_RAW } from '../data/products';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onBuyNow: (product: Product, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onBuyNow
}) => {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'nutrition' | 'benefits' | 'how-to-use' | 'ingredients'>('nutrition');
  const [added, setAdded] = useState(false);

  const savings = (product.originalPrice - product.price) * quantity;

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleDirectWhatsApp = () => {
    const link = buildProductWhatsAppLink(product, quantity);
    window.open(link, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto border border-amber-200 shadow-2xl relative flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-amber-100/90 hover:bg-amber-200 text-amber-950 font-bold rounded-full transition-colors leading-none"
          aria-label="Close modal"
        >
          ✕
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 sm:p-8">
          {/* Left Column: Packaging Visual */}
          <div className="md:col-span-5 flex flex-col items-center justify-center">
            <div className="w-full max-w-sm rounded-2xl overflow-hidden border border-amber-200 shadow-md">
              <ProductPackageVisual product={product} className="w-full min-h-[300px]" />
            </div>

            {/* Highlights below image */}
            <div className="w-full grid grid-cols-3 gap-2 mt-4 text-center text-xs">
              <div className="p-2 bg-amber-50 rounded-xl border border-amber-200/60">
                <span className="font-bold text-amber-950 block text-[11px]">Fast Dispatch</span>
                <span className="text-[10px] text-stone-500">24-48 Hours</span>
              </div>
              <div className="p-2 bg-emerald-50 rounded-xl border border-emerald-200/60">
                <span className="font-bold text-emerald-950 block text-[11px]">100% Pure</span>
                <span className="text-[10px] text-stone-500">Unpolished</span>
              </div>
              <div className="p-2 bg-amber-50 rounded-xl border border-amber-200/60">
                <span className="font-bold text-amber-950 block text-[11px]">Telangana & AP</span>
                <span className="text-[10px] text-stone-500">Direct Delivery</span>
              </div>
            </div>
          </div>

          {/* Right Column: Product Info & Actions */}
          <div className="md:col-span-7 flex flex-col justify-between space-y-4">
            <div>
              {/* Header Badges */}
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-amber-800 text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                  {product.category === 'health-mix' ? 'Sprouted Health Malt' : product.category === 'bars' ? 'Energy Snack Bar' : product.category === 'festive-gifts' ? 'Festive Gift Hamper' : 'Unpolished Millet Grain'}
                </span>
                {product.badge && (
                  <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full border border-emerald-300">
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Title & Regional Name */}
              <h2 className="text-2xl sm:text-3xl font-black font-serif text-amber-950 leading-tight">
                {product.name}
              </h2>

              {product.teluguName && (
                <p className="text-sm sm:text-base font-bold text-amber-800 mt-1">
                  {product.teluguName}
                </p>
              )}

              {/* Rating and Weight */}
              <div className="flex items-center gap-4 mt-2 text-xs font-semibold text-stone-600">
                <span>Rating: <strong className="text-amber-900">{product.rating} / 5.0</strong> ({product.reviewsCount} customer reviews)</span>
                <span>•</span>
                <span className="text-amber-900 font-bold">Pack: {product.weight}</span>
              </div>

              {/* Price Block with Highlighting Gradient */}
              <div className="my-4 p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/80 flex items-baseline justify-between">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-amber-950 font-serif">
                      ₹{product.price * quantity}
                    </span>
                    {product.originalPrice > product.price && (
                      <span className="text-sm text-stone-400 line-through">
                        ₹{product.originalPrice * quantity}
                      </span>
                    )}
                  </div>
                  {savings > 0 && (
                    <span className="text-xs font-bold text-emerald-700">
                      Total savings: ₹{savings}
                    </span>
                  )}
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center border border-amber-300 rounded-xl bg-white shadow-xs">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1.5 text-amber-950 hover:bg-amber-100 rounded-l font-bold text-sm"
                  >
                    −
                  </button>
                  <span className="px-3 text-sm font-black text-amber-950">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1.5 text-amber-950 hover:bg-amber-100 rounded-r font-bold text-sm"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Tabs for Nutrition, Benefits, Ingredients, How to Use */}
              <div className="border-b border-amber-200">
                <div className="flex gap-2 text-xs font-bold">
                  {[
                    { id: 'nutrition', label: 'Nutrition Facts' },
                    { id: 'benefits', label: 'Key Health Benefits' },
                    { id: 'ingredients', label: 'Ingredients' },
                    { id: 'how-to-use', label: 'How to Prepare' }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`pb-2 px-2 transition-colors ${
                        activeTab === tab.id
                          ? 'border-b-2 border-amber-800 text-amber-950'
                          : 'text-stone-500 hover:text-stone-800'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab Content Display */}
              <div className="py-3 text-xs leading-relaxed text-stone-700 min-h-[120px]">
                {activeTab === 'nutrition' && (
                  <div className="bg-stone-50 rounded-xl p-3 border border-amber-100">
                    <p className="text-[11px] font-bold text-amber-950 uppercase mb-2">
                      Nutritional Values (per 100g serving):
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {product.nutritionPer100g.energy && (
                        <div className="bg-white p-2 rounded border border-stone-200">
                          <span className="text-[10px] text-stone-500 block">Energy</span>
                          <strong>{product.nutritionPer100g.energy}</strong>
                        </div>
                      )}
                      <div className="bg-white p-2 rounded border border-stone-200">
                        <span className="text-[10px] text-stone-500 block">Plant Protein</span>
                        <strong className="text-amber-950">{product.nutritionPer100g.protein}</strong>
                      </div>
                      <div className="bg-white p-2 rounded border border-stone-200">
                        <span className="text-[10px] text-stone-500 block">Dietary Fiber</span>
                        <strong className="text-emerald-800">{product.nutritionPer100g.fiber}</strong>
                      </div>
                      {product.nutritionPer100g.carbs && (
                        <div className="bg-white p-2 rounded border border-stone-200">
                          <span className="text-[10px] text-stone-500 block">Carbohydrates</span>
                          <strong>{product.nutritionPer100g.carbs}</strong>
                        </div>
                      )}
                      {product.nutritionPer100g.iron && (
                        <div className="bg-white p-2 rounded border border-stone-200">
                          <span className="text-[10px] text-stone-500 block">Iron</span>
                          <strong className="text-amber-900">{product.nutritionPer100g.iron}</strong>
                        </div>
                      )}
                      {product.nutritionPer100g.calcium && (
                        <div className="bg-white p-2 rounded border border-stone-200">
                          <span className="text-[10px] text-stone-500 block">Calcium</span>
                          <strong className="text-amber-900">{product.nutritionPer100g.calcium}</strong>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {activeTab === 'benefits' && (
                  <ul className="space-y-1.5">
                    {product.benefits.map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-emerald-700 font-bold">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {activeTab === 'ingredients' && (
                  <ul className="space-y-1">
                    {product.ingredients.map((ing, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-amber-800 font-bold">•</span>
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {activeTab === 'how-to-use' && (
                  <div className="bg-amber-50/60 p-3 rounded-xl border border-amber-200">
                    <p>{product.howToUse || 'Soak unpolished grains for 1-3 hours before cooking. Cook with 1:2.5 water ratio on low flame.'}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-2 border-t border-amber-100">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleAdd}
                  className="w-full py-3 bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 hover:from-amber-600 hover:to-amber-800 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all active:scale-95 text-center"
                >
                  {added ? 'Added to Cart ✓' : 'Add to Cart'}
                </button>

                <button
                  onClick={() => {
                    onAddToCart(product, quantity);
                    onClose();
                    onBuyNow(product, quantity);
                  }}
                  className="w-full py-3 bg-amber-950 hover:bg-black text-white font-black rounded-xl text-xs sm:text-sm shadow-md transition-all active:scale-95 text-center"
                >
                  Buy Now &rarr;
                </button>
              </div>

              <button
                onClick={handleDirectWhatsApp}
                className="w-full py-2.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-bold rounded-xl text-xs shadow-xs transition-all active:scale-95 text-center"
              >
                Instant Order on WhatsApp (+91 7207012233)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
