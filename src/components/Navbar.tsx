import React, { useState } from 'react';
import { ShoppingBag, QrCode } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { OFFICIAL_PHONE } from '../data/products';

export type PageId = 'home' | 'products' | 'health-benefits' | 'how-to-cook' | 'faq' | 'about' | 'contact';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  cartItemsCount: number;
  onOpenCart: () => void;
  onOpenScanner?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  cartItemsCount,
  onOpenCart,
  onOpenScanner
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'health-benefits', label: 'Health Benefits' },
    { id: 'how-to-cook', label: 'How to Cook' },
    { id: 'faq', label: 'FAQ' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (id: PageId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-amber-200/80 shadow-xs">
      {/* Top Notification Strip with Highlighting Gradient */}
      <div className="bg-gradient-to-r from-amber-900 via-amber-800 to-stone-900 text-amber-100 text-[11px] font-medium py-1.5 px-4 text-center">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className="hidden sm:inline">100% Unpolished Siridhanya • Free Shipping on orders Rs. 499+</span>
          <span className="mx-auto sm:mx-0 font-semibold text-amber-200">
            Helpline: {OFFICIAL_PHONE} (Mon-Sat 9AM-7PM)
          </span>
          <span className="hidden md:inline text-amber-300 font-bold">Doorstep Delivery Across India</span>
        </div>
      </div>

      {/* Main Clean Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo */}
          <div
            onClick={() => handleNavClick('home')}
            className="cursor-pointer transition-transform hover:scale-[1.02] flex-shrink-0"
          >
            <BrandLogo size="md" />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map(link => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-700 to-amber-900 text-white shadow-sm'
                      : 'text-stone-700 hover:text-amber-900 hover:bg-amber-50'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action: Scanner & Cart Button */}
          <div className="flex items-center gap-2 sm:gap-3">
            {onOpenScanner && (
              <button
                onClick={onOpenScanner}
                aria-label="Scan Barcode / Order Scanner"
                className="flex items-center gap-1.5 bg-stone-900 hover:bg-stone-800 text-amber-300 border border-amber-500/40 px-3 py-2 rounded-xl font-bold text-xs sm:text-sm shadow-xs transition-all active:scale-95 cursor-pointer"
                title="Scan Product Barcode or UPI QR"
              >
                <QrCode className="w-4 h-4 text-amber-400" />
                <span className="hidden md:inline">Scan to Order</span>
              </button>
            )}

            <button
              onClick={onOpenCart}
              aria-label="View Shopping Cart"
              className="relative flex items-center gap-2 bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 hover:from-amber-600 hover:to-amber-800 text-white px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              {cartItemsCount > 0 && (
                <span className="bg-emerald-500 text-white text-[11px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-stone-700 hover:bg-stone-100 font-bold text-lg"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer / Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-amber-200 px-4 pt-2 pb-6 space-y-1 shadow-xl">
          {onOpenScanner && (
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenScanner();
              }}
              className="w-full text-left px-4 py-3 mb-2 rounded-xl text-sm font-bold bg-stone-900 text-amber-300 border border-amber-500/40 flex items-center gap-2"
            >
              <QrCode className="w-4 h-4" />
              <span>Scan Barcode / Order Scanner</span>
            </button>
          )}

          {navLinks.map(link => {
            const isActive = currentPage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-700 to-amber-900 text-white'
                    : 'text-stone-800 hover:bg-amber-50'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
