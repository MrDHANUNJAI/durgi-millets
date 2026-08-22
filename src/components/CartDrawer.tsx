import React from 'react';
import { CartItem } from '../types';
import { ProductPackageVisual } from './ProductPackageVisual';
import { buildCartWhatsAppLink } from '../utils/whatsapp';
import { ShoppingBag } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, newQuantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}) => {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const originalSubtotal = items.reduce((sum, item) => sum + item.product.originalPrice * item.quantity, 0);
  const totalSavings = Math.max(0, originalSubtotal - subtotal);

  const freeShippingThreshold = 499;
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const shippingFee = items.length === 0 ? 0 : isFreeShipping ? 0 : 50;
  const finalTotal = Math.max(0, subtotal + shippingFee);

  const handleWhatsAppCheckout = () => {
    const link = buildCartWhatsAppLink(items, subtotal, 0, finalTotal);
    window.open(link, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-md bg-stone-50 h-full shadow-2xl flex flex-col justify-between border-l border-amber-300 relative">
        {/* Drawer Header */}
        <div className="p-4 bg-gradient-to-r from-amber-950 via-stone-900 to-amber-950 text-amber-50 flex items-center justify-between border-b border-amber-900">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <h3 className="font-extrabold text-base font-serif text-amber-100">
              Shopping Cart ({items.reduce((c, i) => c + i.quantity, 0)})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-amber-800 text-amber-200 font-bold text-lg leading-none"
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="bg-amber-100/90 px-4 py-2.5 border-b border-amber-200 text-xs font-semibold text-amber-950">
          {isFreeShipping ? (
            <div className="flex items-center justify-between text-emerald-800 font-bold">
              <span>Free Doorstep Delivery Unlocked</span>
              <span>₹0 Shipping</span>
            </div>
          ) : (
            <div>
              <div className="flex justify-between mb-1">
                <span>Add ₹{freeShippingThreshold - subtotal} more for <strong>FREE Delivery</strong></span>
                <span className="font-bold">{Math.round((subtotal / freeShippingThreshold) * 100)}%</span>
              </div>
              <div className="w-full h-1.5 bg-amber-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-700 to-amber-900 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 divide-y divide-amber-200/60">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-stone-500 space-y-3">
              <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center text-amber-800">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-amber-950 text-base">Your Cart is Empty</h4>
              <p className="text-xs text-stone-600 max-w-xs">
                Explore our sprouted health mixes, nutritious millet bars, and unpolished grains to start your wellness journey!
              </p>
              <button
                onClick={onClose}
                className="px-5 py-2.5 bg-gradient-to-r from-amber-700 to-amber-900 text-white rounded-xl text-xs font-bold shadow hover:from-amber-600 hover:to-amber-800 transition-colors"
              >
                Browse Products
              </button>
            </div>
          ) : (
            items.map(item => (
              <div key={item.product.id} className="pt-3 first:pt-0 flex gap-3 items-center">
                {/* Item Thumbnail */}
                <div className="w-16 h-16 rounded-xl overflow-hidden border border-amber-200 flex-shrink-0 bg-white">
                  <ProductPackageVisual product={item.product} className="w-full h-full" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-extrabold text-amber-950 truncate">
                    {item.product.name}
                  </h4>
                  <span className="text-[11px] text-stone-500 font-medium">
                    {item.product.weight} • ₹{item.product.price} each
                  </span>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="flex items-center border border-amber-300 rounded-lg bg-white">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                        className="px-2 py-0.5 text-amber-950 hover:bg-amber-100 rounded-l font-bold text-xs"
                      >
                        −
                      </button>
                      <span className="px-2.5 text-xs font-bold text-amber-950">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                        className="px-2 py-0.5 text-amber-950 hover:bg-amber-100 rounded-r font-bold text-xs"
                      >
                        +
                      </button>
                    </div>

                    <span className="text-xs font-black text-amber-950 ml-auto">
                      ₹{item.product.price * item.quantity}
                    </span>
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => onRemoveItem(item.product.id)}
                  className="p-1.5 text-stone-400 hover:text-red-600 font-bold text-sm"
                  title="Remove item"
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout Actions */}
        {items.length > 0 && (
          <div className="p-4 bg-white border-t border-amber-200 shadow-lg space-y-3">
            {/* Bill Breakdown */}
            <div className="space-y-1.5 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-semibold text-stone-800">₹{subtotal}</span>
              </div>
              {totalSavings > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Direct Savings from MRP:</span>
                  <span>-₹{totalSavings}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Doorstep Delivery:</span>
                <span>
                  {isFreeShipping ? (
                    <span className="text-emerald-700 font-bold">FREE (Orders ₹499+)</span>
                  ) : (
                    '₹50'
                  )}
                </span>
              </div>
              <div className="flex justify-between text-sm font-black text-amber-950 pt-2 border-t border-amber-100">
                <span>Total Amount:</span>
                <span>₹{finalTotal}</span>
              </div>
            </div>

            {/* Checkout Action Buttons */}
            <div className="space-y-2 pt-1">
              <button
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
                className="w-full py-3 bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 hover:from-amber-600 hover:to-amber-800 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 text-center"
              >
                Proceed to Checkout &rarr;
              </button>

              <button
                onClick={handleWhatsAppCheckout}
                className="w-full py-2.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-xs text-center"
              >
                Instant Order via WhatsApp (+91 7207012233)
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
