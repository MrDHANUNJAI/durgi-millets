import React from 'react';
import { MessageCircle, Phone, ShoppingBag, Sparkles } from 'lucide-react';
import { OFFICIAL_PHONE, OFFICIAL_PHONE_RAW } from '../data/products';

interface QuickOrderBarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOrderNow: () => void;
}

export const QuickOrderBar: React.FC<QuickOrderBarProps> = ({
  cartCount,
  onOpenCart,
  onOrderNow
}) => {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 bg-amber-950/95 backdrop-blur-md text-white border-t border-amber-800 p-2.5 sm:hidden shadow-2xl">
      <div className="flex items-center justify-between gap-2">
        
        {/* Call Helpline */}
        <a
          href={`tel:${OFFICIAL_PHONE}`}
          className="flex-1 py-2 bg-amber-900/80 hover:bg-amber-800 text-amber-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border border-amber-700"
        >
          <Phone className="w-3.5 h-3.5 text-amber-400" />
          <span>Call</span>
        </a>

        {/* WhatsApp Direct */}
        <a
          href={`https://wa.me/${OFFICIAL_PHONE_RAW}?text=Hi%20Durgi%20Millets,%20I%20want%20to%20order%20products!`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-[2] py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm"
        >
          <MessageCircle className="w-4 h-4 text-emerald-200" />
          <span>WhatsApp Order</span>
        </a>

        {/* Cart Trigger */}
        <button
          onClick={onOpenCart}
          className="relative py-2 px-3 bg-amber-600 text-amber-950 rounded-xl text-xs font-bold flex items-center justify-center gap-1"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Cart</span>
          {cartCount > 0 && (
            <span className="bg-red-600 text-white font-extrabold text-[10px] w-4 h-4 rounded-full flex items-center justify-center ml-0.5">
              {cartCount}
            </span>
          )}
        </button>

      </div>
    </div>
  );
};
