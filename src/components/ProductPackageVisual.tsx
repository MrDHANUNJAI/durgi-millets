import React from 'react';
import { Product } from '../types';

interface ProductPackageVisualProps {
  product: Product;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ProductPackageVisual: React.FC<ProductPackageVisualProps> = ({
  product,
  size = 'md',
  className = ''
}) => {
  // Use generated images for hero_malt, millet_bar, and gift_box if available
  if (product.imageType === 'hero_malt') {
    return (
      <div className={`relative overflow-hidden rounded-xl bg-gradient-to-b from-amber-100/90 to-amber-200/90 border border-amber-300 shadow-sm flex items-center justify-center ${className}`}>
        <img
          src="/src/assets/images/durgi_hero_malt_1787418360944.jpg"
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover rounded-xl transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute top-2 left-2 bg-amber-900/85 text-amber-100 text-[10px] font-bold px-2 py-0.5 rounded backdrop-blur-xs">
          100% Sprouted Health Mix
        </div>
        <div className="absolute bottom-2 right-2 bg-emerald-700 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
          Moringa + Ashwagandha
        </div>
      </div>
    );
  }

  if (product.imageType === 'millet_bar') {
    return (
      <div className={`relative overflow-hidden rounded-xl bg-gradient-to-b from-blue-900 to-indigo-950 border border-blue-800 shadow-sm flex items-center justify-center ${className}`}>
        <img
          src="/src/assets/images/durgi_millet_bar_1787418405203.jpg"
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover rounded-xl transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute top-2 left-2 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
          Nutri Millet Bar
        </div>
        <div className="absolute bottom-2 right-2 bg-amber-500 text-amber-950 text-[10px] font-bold px-2 py-0.5 rounded shadow">
          No Maida • No Preservatives
        </div>
      </div>
    );
  }

  if (product.imageType === 'gift_box') {
    const isRakhi = product.id === 'raksha-bandhan-gift-box' || product.festivalCode === 'RAKHI10';
    const imageSrc = isRakhi 
      ? '/src/assets/images/durgi_rakhi_gift_box_1787420378486.jpg'
      : '/src/assets/images/durgi_gift_box_1787418383248.jpg';

    return (
      <div className={`relative overflow-hidden rounded-xl bg-gradient-to-b from-amber-50 to-orange-100 border ${isRakhi ? 'border-pink-400 ring-2 ring-pink-300/40' : 'border-amber-300'} shadow-sm flex items-center justify-center ${className}`}>
        <img
          src={imageSrc}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover rounded-xl transition-transform duration-500 hover:scale-105"
        />
        {isRakhi ? (
          <div className="absolute top-2 right-2 bg-gradient-to-r from-pink-700 to-rose-700 text-white text-[11px] font-extrabold px-2.5 py-0.5 rounded-full shadow-lg border border-pink-200">
            Raksha Bandhan Special
          </div>
        ) : product.festivalCode ? (
          <div className="absolute top-2 right-2 bg-rose-600 text-white text-[11px] font-extrabold px-2 py-0.5 rounded-full shadow animate-pulse">
            Code: {product.festivalCode}
          </div>
        ) : null}
        <div className={`absolute bottom-2 left-2 ${isRakhi ? 'bg-pink-950/85 text-pink-100' : 'bg-amber-950/80 text-amber-100'} text-[10px] font-bold px-2.5 py-1 rounded backdrop-blur-xs shadow`}>
          {isRakhi ? 'Rakhi Hampers + 10 Bars' : '5 Millets + Nutri Bar Box'}
        </div>
      </div>
    );
  }

  // Exact Pouch Simulation for Grains (Foxtail, Barnyard, Browntop, Finger, Little, Kodo, Pearl, Jowar)
  const isBarnyard = product.imageType === 'pouch_barnyard';
  const isFoxtail = product.imageType === 'pouch_foxtail';
  const isFinger = product.imageType === 'pouch_finger';
  const isBrowntop = product.imageType === 'pouch_browntop';
  const isPearl = product.imageType === 'pouch_pearl';
  const isJowar = product.imageType === 'pouch_jowar';
  const isKodo = product.imageType === 'pouch_kodo';
  const isLittle = product.imageType === 'pouch_little';

  const grainColorMap: Record<string, { bg: string; dot: string; title: string; telugu: string }> = {
    pouch_barnyard: { bg: '#faf5e4', dot: '#d6c7a1', title: 'BARNYARD MILLET', telugu: '(UDALU)' },
    pouch_foxtail: { bg: '#fef08a', dot: '#eab308', title: 'FOXTAIL MILLET', telugu: '(KORRALU)' },
    pouch_finger: { bg: '#7f1d1d', dot: '#450a0a', title: 'FINGER MILLET', telugu: '(RAGULU)' },
    pouch_browntop: { bg: '#d4b996', dot: '#854d0e', title: 'BROWNTOP MILLET', telugu: '(ANDU KORRALU)' },
    pouch_pearl: { bg: '#e2e8f0', dot: '#64748b', title: 'PEARL MILLET', telugu: '(SAJJALU)' },
    pouch_jowar: { bg: '#f8fafc', dot: '#cbd5e1', title: 'WHITE JOWAR', telugu: '(JONNALU)' },
    pouch_kodo: { bg: '#fed7aa', dot: '#c2410c', title: 'KODO MILLET', telugu: '(ARIKELU)' },
    pouch_little: { bg: '#fef9c3', dot: '#ca8a04', title: 'LITTLE MILLET', telugu: '(SAMULU)' }
  };

  const currentGrain = grainColorMap[product.imageType] || grainColorMap.pouch_foxtail;

  return (
    <div
      className={`relative w-full h-full min-h-[260px] rounded-2xl flex flex-col items-center justify-between p-3 select-none overflow-hidden transition-all duration-300 shadow-md ${className}`}
      style={{
        background: 'linear-gradient(145deg, #e7b36f 0%, #caa05d 40%, #b88a44 100%)',
        border: '3px solid #9c7332'
      }}
    >
      {/* Top Kraft Pouch Heat-Seal Notch */}
      <div className="w-full flex items-center justify-between px-3 -mt-1 opacity-60">
        <div className="w-2 h-1 bg-[#6a4c21] rounded-r"></div>
        <div className="flex-1 border-t-2 border-dashed border-[#845e2a] mx-2"></div>
        <div className="w-2 h-1 bg-[#6a4c21] rounded-l"></div>
      </div>

      {/* Main Label Area */}
      <div className="w-full bg-[#fbf7ee] rounded-xl p-2.5 shadow-inner border border-[#d3bf9c] flex flex-col items-center relative my-1">
        {/* Veg Dot Icon */}
        <div className="absolute top-2 left-2 w-4 h-4 border border-green-700 bg-white flex items-center justify-center p-0.5 rounded-[2px]">
          <div className="w-2 h-2 rounded-full bg-green-700"></div>
        </div>

        {/* 100% Natural Badge */}
        <div className="absolute top-1.5 right-2 text-center leading-tight scale-90">
          <span className="text-[6px] font-bold text-amber-900 block tracking-tight">★ 100% NATURAL ★</span>
          <span className="text-[5px] text-amber-800 block">NO PRESERVATIVES</span>
        </div>

        {/* Circular Logo */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 to-orange-500 p-[1.5px] shadow-sm flex items-center justify-center my-0.5">
          <div className="w-full h-full rounded-full bg-[#fbf7ee] flex flex-col items-center justify-center">
            <span className="text-[5px] font-extrabold text-amber-950 leading-none">Durgi Foods</span>
            <span className="w-2 h-1 bg-emerald-600 rounded-full my-0.5"></span>
          </div>
        </div>

        {/* Product Title */}
        <div className="text-center mt-1">
          <h4 className="text-[13px] font-black tracking-tight text-amber-950 uppercase leading-none font-serif">
            {currentGrain.title}
          </h4>
          <span className="text-[11px] font-bold text-amber-800 tracking-wide font-sans block mt-0.5">
            {currentGrain.telugu}
          </span>
        </div>

        {/* Price & Weight Badge in Pouch */}
        <div className="flex items-center gap-1.5 mt-1.5 shadow-sm">
          <span className="bg-red-800 text-white text-[11px] font-black px-2 py-0.5 rounded-l-md">
            Rs {product.price}
          </span>
          <span className="bg-emerald-800 text-white text-[10px] font-bold px-2 py-0.5 rounded-r-md">
            {product.weight}
          </span>
        </div>

        {/* Feature Icons Row */}
        <div className="grid grid-cols-4 gap-1 w-full mt-2 pt-1 border-t border-amber-200/80 text-center">
          <div className="flex flex-col items-center">
            <span className="text-[7px] text-emerald-800 font-bold leading-tight">Rich Fiber</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[7px] text-red-800 font-bold leading-tight">High Protein</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[7px] text-amber-900 font-bold leading-tight">Unpolished</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[7px] text-emerald-900 font-bold leading-tight">Gluten Free</span>
          </div>
        </div>
      </div>

      {/* Transparent Window showing Real Grain Seeds */}
      <div className="w-11/12 h-14 rounded-lg bg-[#271d14]/20 border-2 border-[#825c27] shadow-inner relative overflow-hidden flex items-center justify-center p-1">
        <div
          className="w-full h-full rounded opacity-95"
          style={{
            backgroundColor: currentGrain.bg,
            backgroundImage: `radial-gradient(${currentGrain.dot} 15%, transparent 20%), radial-gradient(${currentGrain.dot} 15%, transparent 20%)`,
            backgroundPosition: '0 0, 5px 5px',
            backgroundSize: '10px 10px'
          }}
        ></div>
        <span className="absolute text-[9px] font-extrabold text-amber-950 bg-amber-100/90 px-2 py-0.5 rounded shadow backdrop-blur-xs">
          100% Unpolished Grain
        </span>
      </div>

      {/* Bottom Pouch Stand Base */}
      <div className="w-full flex justify-center text-[8px] font-bold text-amber-950/70 tracking-widest uppercase mt-1">
        • Traditional Goodness •
      </div>
    </div>
  );
};
