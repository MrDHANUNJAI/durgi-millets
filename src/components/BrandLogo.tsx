import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showText = true,
  className = ''
}) => {
  const sizeMap = {
    sm: { circle: 'w-9 h-9', icon: 'w-5 h-5', title: 'text-lg', sub: 'text-[10px]' },
    md: { circle: 'w-12 h-12', icon: 'w-7 h-7', title: 'text-xl', sub: 'text-xs' },
    lg: { circle: 'w-16 h-16', icon: 'w-9 h-9', title: 'text-2xl', sub: 'text-sm' },
    xl: { circle: 'w-24 h-24', icon: 'w-14 h-14', title: 'text-3xl', sub: 'text-base' }
  };

  const { circle, title, sub } = sizeMap[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Exact Circular Durgi Emblem */}
      <div
        className={`${circle} rounded-full bg-gradient-to-tr from-amber-500 via-orange-500 to-amber-400 p-[2.5px] shadow-md flex items-center justify-center flex-shrink-0 relative overflow-hidden`}
      >
        <div className="w-full h-full rounded-full bg-amber-50 border-[2px] border-amber-600 flex flex-col items-center justify-center relative p-1 shadow-inner">
          {/* Circular text simulation: DURGI MILLETS */}
          <span className="text-[7px] font-black text-amber-900 tracking-wider uppercase scale-90 leading-none">
            DURGI
          </span>
          {/* Millet grain bundle SVG */}
          <svg
            viewBox="0 0 40 40"
            className="w-5 h-5 text-amber-800"
            fill="currentColor"
          >
            <path d="M20 5C17 12 15 18 15 25C15 28 17 31 20 34C23 31 25 28 25 25C25 18 23 12 20 5Z" opacity="0.9" />
            <circle cx="16" cy="14" r="2.2" fill="#78350f" />
            <circle cx="24" cy="14" r="2.2" fill="#78350f" />
            <circle cx="14" cy="20" r="2.2" fill="#78350f" />
            <circle cx="26" cy="20" r="2.2" fill="#78350f" />
            <circle cx="17" cy="26" r="2.2" fill="#78350f" />
            <circle cx="23" cy="26" r="2.2" fill="#78350f" />
            <circle cx="20" cy="21" r="2.5" fill="#451a03" />
          </svg>
          {/* Twin Green Leaves at bottom */}
          <div className="flex gap-0.5 -mt-0.5">
            <span className="w-2 h-1.5 bg-emerald-600 rounded-bl-full rounded-tr-full transform -rotate-12 inline-block"></span>
            <span className="w-2 h-1.5 bg-emerald-600 rounded-br-full rounded-tl-full transform rotate-12 inline-block"></span>
          </div>
          <span className="text-[6px] font-bold text-amber-900 tracking-tight scale-75 leading-none">
            MILLETS
          </span>
        </div>
      </div>

      {showText && (
        <div className="flex flex-col leading-tight">
          <div className="flex items-center gap-1.5">
            <span className={`${title} font-extrabold tracking-tight text-amber-950 font-serif`}>
              Durgi<span className="text-amber-600">Millets</span>
            </span>
            <span className="text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300 px-1.5 py-0.5 rounded">
              TM
            </span>
          </div>
          <span className={`${sub} font-medium text-emerald-800 tracking-wide font-sans`}>
            Nourishing Bonds Naturally
          </span>
        </div>
      )}
    </div>
  );
};
