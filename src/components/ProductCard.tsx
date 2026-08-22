import React from 'react';
import { Product } from '../types';
import { ProductPackageVisual } from './ProductPackageVisual';
import { buildProductWhatsAppLink } from '../utils/whatsapp';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onSelectProduct
}) => {
  const discountAmount = product.originalPrice - product.price;
  const discountPercentage = Math.round((discountAmount / product.originalPrice) * 100);
  const isRakhiSpecial = product.id === 'raksha-bandhan-gift-box' || product.festivalCode === 'RAKHI10';

  const handleWhatsAppOrder = (e: React.MouseEvent) => {
    e.stopPropagation();
    const link = buildProductWhatsAppLink(product, 1);
    window.open(link, '_blank');
  };

  return (
    <div
      onClick={() => onSelectProduct(product)}
      className={`group relative bg-white rounded-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer ${
        isRakhiSpecial
          ? 'border-2 border-pink-500 shadow-lg ring-2 ring-pink-400/30 hover:border-pink-600 hover:shadow-2xl'
          : 'border border-amber-200/90 shadow-sm hover:shadow-xl hover:border-amber-400'
      }`}
    >
      {/* Top Highlighting Gradient Accent Bar */}
      <div
        className={`h-1.5 w-full ${
          isRakhiSpecial
            ? 'bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500'
            : 'bg-gradient-to-r from-amber-600 via-orange-500 to-amber-700'
        }`}
      ></div>

      {isRakhiSpecial && (
        <div className="bg-gradient-to-r from-pink-700 via-rose-600 to-amber-700 text-white text-[11px] font-extrabold px-3 py-1 text-center tracking-wider uppercase">
          Raksha Bandhan Special Health Hamper • Use Code: RAKHI10
        </div>
      )}

      <div className="p-4 sm:p-5 flex flex-col flex-1">
        {/* Product Visual Container */}
        <div
          className={`relative aspect-4/3 w-full mb-4 rounded-xl overflow-hidden flex items-center justify-center p-1 ${
            isRakhiSpecial ? 'bg-pink-50/70 border border-pink-200' : 'bg-amber-50/50'
          }`}
        >
          <ProductPackageVisual product={product} className="w-full h-full" />
          
          {/* Discount Badge */}
          {discountPercentage > 0 && (
            <span
              className={`absolute top-2 left-2 text-white text-[11px] font-extrabold px-2.5 py-0.5 rounded-full shadow-md ${
                isRakhiSpecial
                  ? 'bg-gradient-to-r from-pink-600 to-rose-700'
                  : 'bg-gradient-to-r from-rose-600 to-rose-700'
              }`}
            >
              {discountPercentage}% OFF
            </span>
          )}

          {/* Badge */}
          {product.badge && (
            <span
              className={`absolute top-2 right-2 text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow backdrop-blur-xs ${
                isRakhiSpecial
                  ? 'bg-pink-950/90 text-pink-100'
                  : 'bg-amber-950/90 text-amber-100'
              }`}
            >
              {product.badge}
            </span>
          )}
        </div>

        {/* Title & Names */}
        <div className="mb-2">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`text-[11px] font-bold uppercase tracking-wider ${
                isRakhiSpecial ? 'text-pink-800' : 'text-amber-800'
              }`}
            >
              {product.weight}
            </span>
            <span className="text-[11px] text-zinc-500 font-semibold">
              {product.reviewsCount} reviews
            </span>
          </div>
          <h3 className="font-serif font-bold text-base sm:text-lg text-amber-950 leading-snug group-hover:text-amber-700 transition-colors mt-0.5">
            {product.name}
          </h3>
          {product.teluguName && (
            <p className="text-xs font-medium text-amber-800/90 mt-0.5">
              {product.teluguName}
            </p>
          )}
        </div>

        {/* Short Description */}
        <p className="text-xs text-zinc-600 line-clamp-2 mb-3 leading-relaxed">
          {product.shortDesc}
        </p>

        {/* MANDATORY NUTRITION INFORMATION SECTION DIRECTLY BELOW PRODUCT */}
        <div className="mt-auto mb-4 bg-gradient-to-br from-amber-50/80 via-orange-50/50 to-stone-50 rounded-xl p-2.5 border border-amber-200/70 text-xs">
          <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-amber-200/60">
            <span className="font-bold text-amber-950 text-[11px] uppercase tracking-wide">
              Nutrition per 100g
            </span>
            {product.glycemicIndex && (
              <span className="bg-emerald-700 text-white font-bold text-[9px] px-1.5 py-0.5 rounded">
                GI: {product.glycemicIndex}
              </span>
            )}
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-center text-[11px]">
            <div className="bg-white/80 rounded py-1 px-1 border border-amber-100 shadow-xs">
              <span className="text-zinc-500 text-[10px] block">Protein</span>
              <strong className="text-amber-950 font-bold">{product.nutritionPer100g.protein}</strong>
            </div>
            <div className="bg-white/80 rounded py-1 px-1 border border-amber-100 shadow-xs">
              <span className="text-zinc-500 text-[10px] block">Fiber</span>
              <strong className="text-emerald-900 font-bold">{product.nutritionPer100g.fiber}</strong>
            </div>
            <div className="bg-white/80 rounded py-1 px-1 border border-amber-100 shadow-xs">
              <span className="text-zinc-500 text-[10px] block">
                {product.nutritionPer100g.iron ? 'Iron' : product.nutritionPer100g.calcium ? 'Calcium' : 'Energy'}
              </span>
              <strong className="text-amber-900 font-bold">
                {product.nutritionPer100g.iron || product.nutritionPer100g.calcium || product.nutritionPer100g.energy || 'Rich'}
              </strong>
            </div>
          </div>
        </div>

        {/* Pricing Block */}
        <div className="flex items-baseline justify-between pt-2 border-t border-zinc-100 mb-3">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl sm:text-2xl font-black text-amber-950 font-serif">
                ₹{product.price}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-zinc-400 line-through font-medium">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>
            {discountAmount > 0 && (
              <span className="text-[10px] font-bold text-emerald-700">
                You save ₹{discountAmount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            In Stock
          </span>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2" onClick={e => e.stopPropagation()}>
          <button
            onClick={() => onAddToCart(product)}
            className={`w-full text-white font-bold py-2.5 px-3 rounded-xl text-xs shadow-md transition-all active:scale-95 text-center ${
              isRakhiSpecial
                ? 'bg-gradient-to-r from-pink-600 via-rose-600 to-pink-700 hover:from-pink-500 hover:to-rose-600'
                : 'bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 hover:from-amber-600 hover:to-amber-800'
            }`}
          >
            Add to Cart
          </button>
          <button
            onClick={handleWhatsAppOrder}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-bold py-2.5 px-2 rounded-xl text-xs shadow-md transition-all active:scale-95 text-center"
          >
            WhatsApp Order
          </button>
        </div>
      </div>
    </div>
  );
};
