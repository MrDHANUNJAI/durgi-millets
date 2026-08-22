import React from 'react';
import { BrandLogo } from './BrandLogo';
import { OFFICIAL_ADDRESS, OFFICIAL_PHONE, OFFICIAL_PHONE_RAW, OFFICIAL_EMAIL } from '../data/products';
import { PageId } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-amber-900/60 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Col 1 & 2: Brand Information */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo size="md" className="brightness-110" />
            <p className="text-xs text-stone-400 max-w-sm leading-relaxed">
              Durgi Foods is dedicated to reviving ancient unpolished Siridhanya millets and traditional sprouted superfoods. 100% natural, chemical-free, and ethically sourced from rain-fed farms.
            </p>
            <div className="pt-2 text-xs text-amber-300/80 font-medium">
              FSSAI Standard Hygiene • Telangana & Andhra Pradesh Direct Dispatch
            </div>
          </div>

          {/* Col 3: Navigation Pages */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => handleNav('home')}
                  className="hover:text-amber-200 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('products')}
                  className="hover:text-amber-200 transition-colors"
                >
                  Products Catalog
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('health-benefits')}
                  className="hover:text-amber-200 transition-colors"
                >
                  Health Benefits
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('how-to-cook')}
                  className="hover:text-amber-200 transition-colors"
                >
                  How to Cook & Recipes
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('faq')}
                  className="hover:text-amber-200 transition-colors"
                >
                  Frequently Asked Questions
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Company & Trust */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              About Durgi
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className="hover:text-amber-200 transition-colors"
                >
                  About Us & Mission
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('contact')}
                  className="hover:text-amber-200 transition-colors"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <span className="text-stone-500">100% Unpolished Bran Retained</span>
              </li>
              <li>
                <span className="text-stone-500">Zero Added Preservatives</span>
              </li>
            </ul>
          </div>

          {/* Col 5: Contact & Ordering */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Support & Orders
            </h4>
            <div className="text-xs space-y-2 text-stone-400">
              <p>
                <strong className="text-stone-200 block">Customer Helpline:</strong>
                <a href={`tel:${OFFICIAL_PHONE_RAW}`} className="text-amber-300 hover:underline">
                  {OFFICIAL_PHONE}
                </a>
              </p>
              <p>
                <strong className="text-stone-200 block">WhatsApp Support:</strong>
                <a
                  href={`https://wa.me/${OFFICIAL_PHONE_RAW}?text=Hello%20Durgi%20Foods`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:underline"
                >
                  Chat with Support
                </a>
              </p>
              <p>
                <strong className="text-stone-200 block">Email:</strong>
                <a href={`mailto:${OFFICIAL_EMAIL}`} className="hover:text-amber-200">
                  {OFFICIAL_EMAIL}
                </a>
              </p>
              <p className="text-[11px] text-stone-500 pt-1">
                {OFFICIAL_ADDRESS}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Highlight Accent */}
        <div className="pt-6 border-t border-stone-800 text-center text-xs text-stone-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Durgi Foods. All rights reserved.</p>
          <div className="flex items-center gap-4 text-stone-400 text-xs">
            <span>Natural • Wholesome • Unpolished</span>
            <span>•</span>
            <button onClick={() => handleNav('contact')} className="hover:text-amber-300">
              Helpline: {OFFICIAL_PHONE}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
